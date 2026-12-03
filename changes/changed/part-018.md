# Changed — Bundle Modifications Report (Part 018 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `18 / 87` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 43. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L961-L964` → after: `L7080-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7080-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7080-L7095) · [Before (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L961-L964)

```diff
-           this.nodePrimitives.set(oU.index, VU);
-           for (const oU of yU.primitives) RU.push(this.loadPrimitive(`${UU}/primitives/${oU.index}`, `${DU}_primitive${oU.index}`, oU, (UU => {
-             UU.parent = qU, VU.push(UU)
-           })))
+           for (const tU of UU) FU.set(tU.data, aU), gU.push(aU), aU += tU.data.byteLength;
+           return new VideoFrame(FU, {
+             format: this.format,
+             layout: UU.map(((UU, uU) => ({
+               offset: gU[uU],
+               stride: UU.stride
+             }))),
+             codedWidth: this.codedWidth,
+             codedHeight: this.codedHeight,
+             timestamp: this.microsecondTimestamp,
+             duration: this.microsecondDuration,
+             colorSpace: this.colorSpace,
+             visibleRect: this.visibleRect,
+             displayWidth: this.squarePixelWidth,
+             displayHeight: this.squarePixelHeight
+           })
```

#### 44. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L966-L967` → after: `L7097-L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7097-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7097-L7114) · [Before (L966-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L966-L967)

```diff
-         const VU = this.nodeObjects.get(oU.index);
-         return qU(VU), Promise.all(RU).then((() => VU))
+         return CU(this._data) ? new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0
+         }) : this._data instanceof Uint8Array ? ((0, tU.P)(this._layout), new VideoFrame(this._data, {
+           format: this.format,
+           codedWidth: this.codedWidth,
+           codedHeight: this.codedHeight,
+           layout: this._layout,
+           timestamp: this.microsecondTimestamp,
+           duration: this.microsecondDuration || void 0,
+           colorSpace: this.colorSpace,
+           visibleRect: this.visibleRect,
+           displayWidth: this.squarePixelWidth,
+           displayHeight: this.squarePixelHeight
+         })) : new VideoFrame(this._data, {
+           timestamp: this.microsecondTimestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L969-L991` → after: `L7116-L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7116-L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7116-L7187) · [Before (L969-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L969-L991)

```diff
-       loadPrimitive(UU, oU, yU, qU) {
-         const RU = [],
-           DU = this.node(oU, !0);
-         if (DU.sideOrientation = this.kC.useRightHandedSystem ? mo.c.CounterClockWiseSideOrientation : mo.c.ClockWiseSideOrientation, RU.push(this.geometryData.load(UU, yU, DU).then((UU => {
-             if ((0, Vo.d)(DU)) {
-               var oU, yU;
-               const qU = UU;
-               DU.replaceModel(qU, Int32Array.of(0, null !== (oU = null === (yU = qU.indexData) || void 0 === yU ? void 0 : yU.length) && void 0 !== oU ? oU : qU.vertexCount, 0, qU.vertexCount))
-             } else this.create((() => (UU.applyToMesh(DU), UU)))
-           }))), this.materials) {
-           const UU = 0 === yU.mode ? mo.c.PointListDrawMode : mo.c.TriangleFillMode,
-             oU = null === yU.material ? null : this.asset.model.materials[yU.material];
-           RU.push(this.loadMaterial(oU, UU, (UU => {
-             DU.material = UU
-           })))
-         }
- ... (7 more removed lines; see GitHub link above)
+       draw(UU, uU, FU, tU, aU, gU, pU, nU, NU) {
+         let dU = 0,
+           AU = 0,
+           oU = this.displayWidth,
+           WU = this.displayHeight,
+           KU = 0,
+           xU = 0,
+           LU = this.displayWidth,
+           eU = this.displayHeight;
+         if (void 0 !== gU ? (dU = uU, AU = FU, oU = tU, WU = aU, KU = gU, xU = pU, void 0 !== nU ? (LU = nU, eU = NU) : (LU = oU, eU = WU)) : (KU = uU, xU = FU, void 0 !== tU && (LU = tU, eU = aU)), !("undefined" !== typeof CanvasRenderingContext2D && UU instanceof CanvasRenderin … [truncated]
+         if (!Number.isFinite(dU)) throw new TypeError("sx must be a number.");
+         if (!Number.isFinite(AU)) throw new TypeError("sy must be a number.");
+         if (!Number.isFinite(oU) || oU < 0) throw new TypeError("sWidth must be a non-negative number.");
+         if (!Number.isFinite(WU) || WU < 0) throw new TypeError("sHeight must be a non-negative number.");
+         if (!Number.isFinite(KU)) throw new TypeError("dx must be a number.");
+         if (!Number.isFinite(xU)) throw new TypeError("dy must be a number.");
+ ... (56 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L993-L994` → after: `L7189-L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7189-L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7189-L7198) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L993-L994)

```diff
-       createMaterial(UU, oU) {
-         const yU = UU ? UU.name || `material${UU.index}` : "__GLTFLoader._default",
+       _drawWithFitAndMipmapping(UU, uU, FU) {
+         const tU = UU.width,
+           aU = UU.height,
+           [gU, pU] = FU.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
+           nU = FU.crop ? FU.crop.width : gU,
+           NU = FU.crop ? FU.crop.height : pU;
+         let dU = 0;
+         2 * tU < nU && 2 * aU < NU && (dU = Math.floor(Math.log2(Math.min(nU / tU, NU / aU))));
+         const AU = tU * 2 ** dU,
+           oU = aU * 2 ** dU,
```

#### 47. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L996-L998` → after: `L7200-L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7200-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7200-L7504) · [Before (L996-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L996-L998)

```diff
-             style: qU,
-             unlit: RU
-           } = this.materials;
+             canvas: WU,
+             context: KU,
+             isNew: xU
+           } = dU > 0 ? bU(AU, oU) : {
+             canvas: UU,
+             context: uU,
+             isNew: FU.targetIsFresh
+           };
+         KU.imageSmoothingQuality = "high", FU.fillBlack ? (KU.fillStyle = "black", KU.fillRect(0, 0, AU, oU)) : xU || KU.clearRect(0, 0, AU, oU), this.drawWithFit(KU, {
+           fit: FU.fit,
+           rotation: FU.rotation,
+           flip: FU.flip,
+           crop: FU.crop
+         }), KU.globalCompositeOperation = "copy";
+         for (let LU = dU; LU > 1; LU--) {
+           const UU = tU * 2 ** LU,
+ ... (289 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1000-L1019` → after: `L7506-L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7506-L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7506-L7567) · [Before (L1000-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1000-L1019)

```diff
-         const VU = this.create((() => {
-           const VU = (0, Ko.b)({
-             name: yU,
-             kC: this.kC,
-             sets: {
-               ...(0, ko.c)(this.asset, UU, qU, RU),
-               fillMode: oU
-             },
-             unrendered: !0
-           });
-           return DU = VU.model, VU.mirror
-         }));
-         let kU = Promise.resolve();
-         if (UU) {
-           const oU = `/materials/${UU.index}`,
-             qU = DU.diffuseTexture;
- ... (4 more removed lines; see GitHub link above)
+         if (uU.format && uU.format !== UU.format) {
+           if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(uU.format)) throw new Error("NotSupportedError: Invalid destination format.");
+           pU = uU.format
+         } else pU = UU.format;
+         return cU(aU, pU, gU)
+       },
+       EU = (UU, uU, FU, tU, aU) => {
+         const gU = {
+           ...UU
+         };
+         if (void 0 !== uU) {
+           if (0 === uU.width || 0 === uU.height) throw new TypeError("visibleRect dimensions cannot be zero.");
+           if ((uU.x || 0) + (uU.width || 0) > FU) throw new TypeError("visibleRect exceeds codedWidth.");
+           if ((uU.y || 0) + (uU.height || 0) > tU) throw new TypeError("visibleRect exceeds codedHeight.");
+           gU.x = uU.x || 0, gU.y = uU.y || 0, gU.width = uU.width || 0, gU.height = uU.height || 0
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1021` → after: `L7569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7569) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1021)

```diff
-           eo(VU, UU.extras), Fo(VU, oU)
+           pU.push(oU)
```

#### 50. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1023-L1025` → after: `L7571-L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7571-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7571-L7573) · [Before (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1023-L1025)

```diff
-         return this.tree.materials.push(VU), {
-           material: VU,
-           promise: kU
+         return {
+           allocationSize: gU,
+           computedLayouts: pU
```

#### 51. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1029-L1036` → after: `L7582-L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7582-L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7582-L7607) · [Before (L1029-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1029-L1036)

```diff
- 
-     function Oo() {
-       ho.e.dracoDecodes = sU.decodes, ho.e.dracoWorkersStarted = sU.workersStarted, ho.e.dracoMostWorkers = sU.mostWorkers
-     }
-     async function Jo(UU, oU, yU, RU, DU) {
-       try {
-         return await async function(UU, oU, yU, RU, DU, VU) {
-           var kU;
+     class SU {
+       get microsecondTimestamp() {
+         return Math.trunc(tU.v * this.timestamp)
+       }
+       get microsecondDuration() {
+         return Math.trunc(tU.v * this.duration)
+       }
+       constructor(UU) {
+         if (this._closed = !1, IU(UU)) {
+           if (null === UU.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = UU, this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = UU.numberOfFrames, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp / 1e6, this.duration = UU.numberOfFrames / UU.sampleRate
+         } else if (UU instanceof JU) {
+           if (this._data = UU, UU._referenceCount++, this.format = UU.getFormat(), !zU.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = UU.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = UU.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = UU.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+ ... (10 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1038-L1044` → after: `L7609-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7609-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7609-L7912) · [Before (L1038-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1038-L1044)

```diff
-           const ZU = null === (kU = (0, wo.g)()) || void 0 === kU ? void 0 : kU.bT,
-             nU = null !== ZU && void 0 !== ZU && ZU.wm && oU === ZU.iW() ? ZU : null,
-             TU = DU && !nU;
-           return await Ro(UU, oU, yU, RU, qU.c, (UU => (MU = new ro(oU, TU), new ao(UU, oU, MU, TU, new no(oU, RU), VU, nU).load())), !DU), MU
-         }(UU, oU, yU, YU, RU, DU)
-       } finally {
-         Oo()
+           if (this.format = UU.format, this.sampleRate = UU.sampleRate, this.numberOfFrames = uU, this.numberOfChannels = UU.numberOfChannels, this.timestamp = UU.timestamp, this.duration = uU / UU.sampleRate, UU.data instanceof ArrayBuffer) FU = new Uint8Array(UU.data);
+           else {
+             if (!ArrayBuffer.isView(UU.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
+             FU = new Uint8Array(UU.data.buffer, UU.data.byteOffset, UU.data.byteLength)
+           }
+           const tU = this.numberOfFrames * this.numberOfChannels * ZU(this.format);
+           if (FU.byteLength < tU) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
+           this._data = FU
+         }
+         dU?.register(this, {
+           type: "audio",
+           data: this._data
+         }, this)
+       }
+       allocationSize(UU) {
+         if (!UU || "object" !== typeof UU) throw new TypeError("options must be an object.");
+ ... (288 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1047-L1051` → after: `L7915-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7915-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7915-L8117) · [Before (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1047-L1051)

```diff
-     async function Go(UU, oU, yU, RU) {
-       try {
-         return await Ro(UU, oU, yU, YU, qU.c, (UU => RU(UU, new no(oU, YU))))
-       } finally {
-         Oo()
+     const ZU = UU => {
+         switch (UU) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+         }
+ ... (187 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1054-L1057` → after: `L8120-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8120-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L8120-L8132) · [Before (L1054-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1054-L1057)

```diff
-     To = kU, wU || (wU = {
-       scriptUrl: new URL(To.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(To.wasmBinaryUrl, location.href).href
-     })
+     const nU = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       NU = UU => {
+         const uU = nU.exec(UU);
+         if (!uU) throw new Error("Expected match.");
+         return 36e5 * Number(uU[1] || "0") + 6e4 * Number(uU[2]) + 1e3 * Number(uU[3]) + Number(uU[4])
+       },
+       dU = UU => {
+         const uU = Math.floor(UU / 36e5),
+           FU = Math.floor(UU % 36e5 / 6e4),
+           tU = Math.floor(UU % 6e4 / 1e3),
+           aU = UU % 1e3;
+         return uU.toString().padStart(2, "0") + ":" + FU.toString().padStart(2, "0") + ":" + tU.toString().padStart(2, "0") + "." + aU.toString().padStart(3, "0")
+       }
```

#### 55. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1059-L1068` → after: `L8134-L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8134-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L8134-L8188) · [Before (L1059-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1059-L1068)

```diff
-   38577: UU => {
-     UU.exports = function(UU, oU, yU, qU) {
-       var RU = self || window;
-       try {
-         try {
-           var DU;
-           try {
-             DU = new RU.Blob([UU])
-           } catch (ZU) {
-             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+   43414: (UU, uU, FU) => {
+     var tU;
+     FU.d(uU, {
+       c: () => dU,
+       e: () => AU,
+       f: () => WU,
+       g: () => pU
+     });
+     var aU = FU(43422),
+       gU = FU(43354);
+     "undefined" !== typeof(tU || (tU = FU.t(aU, 2))) && (tU || (tU = FU.t(aU, 2)));
+     class pU extends gU.m {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
+       }
+       _setMonotonicity(UU) {
+ ... (39 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1077-L1079` → after: `L8191-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8191-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L8191-L8238) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1077-L1079)

```diff
-       } catch (ZU) {
-         if (!qU) throw Error("Inline worker is not supported");
-         return new RU[oU](qU, yU)
+       }
+       _start() {}
+       _write(UU, uU) {
+         this._ensureSize(uU + UU.byteLength), this._bytes.set(UU, uU), this._maxPos = Math.max(this._maxPos, uU + UU.byteLength), this._dispatchWrite(uU, uU + UU.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
+       }
+       async _close() {}
+       _getSlice(UU, uU) {
+         return this._bytes.slice(UU, uU)
+       }
+     }
+     class AU extends pU {
+       _start() {}
+ ... (32 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1083-L1084` → after: `L8242-L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8242-L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L8242-L8246) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1083-L1084)

```diff
-   55966: (UU, oU, yU) => {
-     UU.exports = yU.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+   43394: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     const tU = "Mediabunny v1.61.3"
```

#### 58. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1086-L1087` → after: `L8248-L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L8248-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L8248-L8304) · [Before (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L1086-L1087)

```diff
-   55961: (UU, oU, yU) => {
-     UU.exports = yU.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+   43406: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => aU
+     });
+     var tU = FU(43354);
+     class aU {
+       constructor(UU, uU) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, UU._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = UU, UU._setMonotonicity(uU), UU._writerAcquired = !0
+       }
+       start() {
+         (0, tU.P)(!this.started), this.target._start(), this.started = !0
+       }
+       write(UU) {
+         (0, tU.P)(this.started && !this.finalized), this.maybeTrackWrites(UU), this.target._write(UU, this.pos), this.pos += UU.byteLength
+       }
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   55975: (UU, oU, yU) => {
+   44941: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/262.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/262.js#L8)

```diff
-     var qU = yU(38577),
+     var tU = FU(39003),
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/262.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/262.js#L12)

```diff
-       return RU()('/*! For license information please see rnibpp.procGen.worker.1084d772.worker.js.LICENSE.txt */\n(()=>{var UU={62:UU=>{const oU="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,yU=()=>oU.now(),qU=UU=>UU===1/0||(UU= … [truncated]
+       return aU()('/*! For license information please see replayMoments.worker.8942d4c0.worker.js.LICENSE.txt */\n(()=>{var UU={3:(UU,uU,FU)=>{var tU=FU(9),aU=FU(24);UU.exports={Protocol:tU.Service,assemble:tU.assembleProtocol},aU.copyOwnProperties(tU,UU.exports)},9:(UU,uU,FU)=>{ … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/262.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/262.js#L15)

```diff
-   38577: UU => {
+   39003: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   55984: (UU, oU, yU) => {
+   56602: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/263.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/263.js#L6)

```diff
-       default: () => DU
+       loadGlbAsset: () => Eu,
+       loadGlbTree: () => hu
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/263.js#L9-L21) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/263.js#L8)

```diff
-     var qU = yU(38577),
+     var tU = FU(41232),
+       aU = FU(147),
+       gU = FU(1444);
+ 
+     function pU(UU) {
+       return (0, aU.isDiscordClient)() ? `https://${gU.c.discordDomain}/${UU.href}` : UU.href
+     }
+     const nU = {
+       scriptUrl: pU(new FU.U(FU(56609))),
+       wasmBinaryUrl: pU(new FU.U(FU(56616)))
+     };
+     var NU = FU(2869),
+       dU = FU(39003),
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L12` → after: `L25-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L25-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/263.js#L25-L1031) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/263.js#L12)

```diff
-       return RU()('(()=>{var UU={12:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/bloxd_wasm_bg.3267ee614e06ae0f5025.wasm"},16:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/bloxd_wasm_textures_bg.906ea12cde56c6a40882.wasm"},8:(UU,oU,yU)=>{UU.exports=yU.p+"static/media/zstdDecodeWorker. … [truncated]
+       return AU()('(()=>{class UU extends Error{}function uU(uU,FU){const tU=uU._malloc(FU);if(0===tU)throw new UU(`Draco: the decoder\'s heap refused ${FU} bytes`);return tU}function FU(FU,tU,aU,gU){let pU=null,nU=null,NU=null;try{pU=new FU.Decoder,nU=new FU.DecoderBuffer,nU.Ini … [truncated]
+     }
+     var WU = FU(101),
+       KU = FU(5891),
+       xU = FU(349);
+     const LU = 2;
+     const eU = 1e3;
+     let bU = null,
+       qU = null;
+     const CU = [],
+       vU = [];
+     let iU = 0;
+     const sU = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+ ... (991 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/263.js#L1059) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/263.js#L15)

```diff
-   38577: UU => {
+   39003: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L21` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L4-L6) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L4-L21)

```diff
-   38678: (UU, oU, yU) => {
-     function qU(UU, oU, yU) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, oU).getContext("2d", yU);
-       const qU = document.createElement("canvas");
-       return qU.width = UU, qU.height = oU, qU.getContext("2d", yU)
-     }
- 
-     function RU(UU, oU) {
-       return UU.getContext("2d", oU)
-     }
-     yU.d(oU, {
-       d: () => RU,
-       f: () => qU
-     })
-   },
-   38932: (UU, oU, yU) => {
- ... (2 more removed lines; see GitHub link above)
+   56623: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => gU
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L23-L26` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L8-L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L23-L26)

```diff
-     const qU = 1 << 20,
-       RU = 1 << 21,
-       DU = 1024,
-       VU = 2048;
+     var tU = FU(39003),
+       aU = FU.n(tU);
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L28-L32` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L11-L12) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L28-L32)

```diff
-     function kU(UU, oU, yU) {
-       const kU = UU + qU,
-         MU = oU + DU,
-         ZU = yU + qU;
-       return kU < 0 || kU >= RU || ZU < 0 || ZU >= RU || MU < 0 || MU >= VU ? -1 : (kU * RU + ZU) * VU + MU
+     function gU() {
+       return aU()('/*! For license information please see gn1nl.procGen.worker.9372a32b.worker.js.LICENSE.txt */\n(()=>{var UU={61:UU=>{const uU="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,FU=()=>uU.now(),tU=UU=>UU===1/0||(UU=> … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L35-L363` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L15-L18) · [Before (L35-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L35-L363)

```diff
-   38924: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => qU,
-       g: () => VU,
-       i: () => RU,
-       l: () => DU,
-       n: () => nU,
-       q: () => ZU,
-       s: () => MU,
-       u: () => kU
-     });
-     yU(4454);
-     yU(38932);
- 
-     function qU(UU) {}
- 
- ... (313 more removed lines; see GitHub link above)
+   39003: UU => {
+     UU.exports = function(UU, uU, FU, tU) {
+       var aU = self || window;
+       try {
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L365-L440` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L20) · [Before (L365-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L365-L440)

```diff
-           const oU = (TU ? qU.hb.Draws : 0) | (DU ? qU.hb.NetAll : 0) | (rU ? qU.hb.StopForSends : 0);
-           hU = (0, pU.d)((() => {
-             let yU = this.core.frame(UU, mU, kU.cursor, KU, oU, FU);
-             for (; yU === qU.td && rU;) {
-               var RU;
-               if (lU ??= null === (RU = this.gameHost) || void 0 === RU ? void 0 : RU.takeFault(), void 0 === lU && !this.takeSends(rU)) return qU.O.Fatal;
-               yU = this.core.ww()
-             }
-             return yU
-           }))
-         } catch (jU) {
-           sU = {
-             error: jU
-           }
-         }
-         lU ??= null === (yU = this.gameHost) || void 0 === yU ? void 0 : yU.takeFault();
- ... (60 more removed lines; see GitHub link above)
+           var gU;
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L442-L443` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L22) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L442-L443)

```diff
-             var yU, qU;
-             null === (yU = (qU = this.handlers).onEnvEvent) || void 0 === yU || yU.call(qU, DU)
+             gU = new aU.Blob([UU])
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L445-L718` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L24) · [Before (L445-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L445-L718)

```diff
-             return this.crashOn(GU, RU), !1
-           }
-         }
-         return !this.stopped
-       }
-       setEventWalker(UU) {
-         this.eventWalker = UU
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: UU
-         } = this.rings;
-         try {
-           const oU = this.unsentUiPrefs;
-           oU && UU.writeRecord(qU.wb.UiPrefs, 0, oU.nametagCutDistance, 0, (0, qU.Ce)(oU)) && (this.unsentUiPrefs = null);
- ... (258 more removed lines; see GitHub link above)
+             (gU = new(aU.BlobBuilder || aU.WebKitBlobBuilder || aU.MozBlobBuilder || aU.MSBlobBuilder)).append(UU), gU = gU.getBlob()
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L720-L727` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L26-L29) · [Before (L720-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L720-L727)

```diff
-           nU = UU + (0, qU.we)(MU)
-         }
-         return DU
-       }
-       takeSends(UU) {
-         this.atSendsStop = !0;
-         try {
-           UU()
+           var pU = aU.URL || aU.webkitURL,
+             nU = pU.createObjectURL(gU),
+             NU = new aU[uU](nU, FU);
+           return pU.revokeObjectURL(nU), NU
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L729-L731` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L31) · [Before (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L729-L731)

```diff
-           this.crashOn(AU, oU)
-         } finally {
-           this.atSendsStop = !1
+           return new aU[uU]("data:application/javascript,".concat(encodeURIComponent(UU)), FU)
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L733-L815` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/264.js#L33-L35) · [Before (L733-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/264.js#L733-L815)

```diff
-         return !this.stopped
-       }
-       forEachNetOut(UU) {
-         this.forEachOut(sU, "net-out", qU.ob.NetOutPtr, qU.ob.NetOutLen, qU.bc, 0, ((oU, yU, RU, DU) => {
-           const VU = (0, qU.qe)(yU);
-           VU === qU.dc.Frame ? UU((0, qU.oe)(yU), RU) : this.crash(sU, `net-out record at ${DU} is kind ${VU}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(UU) {
-         this.forEachOut(rU, "worker-out", qU.ob.WorkerOutPtr, qU.ob.WorkerOutLen, qU.Pd, 4, ((oU, yU, RU, DU) => {
-           const VU = 255 & oU,
-             kU = VU === qU.be.Init ? this.initOf(RU, DU) : RU;
-           null !== kU && UU(VU, oU >>> 8 & 16777215, kU)
-         }))
-       }
-       initOf(UU, oU) {
- ... (67 more removed lines; see GitHub link above)
+       } catch (dU) {
+         if (!tU) throw Error("Inline worker is not supported");
+         return new aU[uU](tU, FU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   38649: (UU, oU, yU) => {
+   56634: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/265.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/265.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => kU,
-       ITEM_SPRITES: () => DU,
-       ITEM_SPRITES_WITHOUT_FILE: () => VU,
-       ITEM_SPRITE_RUNS: () => RU,
-       MAX_SPRITE_ITEM_ID: () => qU
+       default: () => gU
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L12-L16` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/265.js#L8-L37) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/265.js#L12-L16)

```diff
-     const qU = 10200,
-       RU = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       DU = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       VU = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       kU = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var tU = FU(39003),
+       aU = FU.n(tU);
+ 
+     function gU() {
+       return aU()('(()=>{var UU={16:(UU,uU,FU)=>{UU.exports=FU.p+"static/media/bloxd_wasm_bg.55006735ff757b4e7e83.wasm"},19:(UU,uU,FU)=>{UU.exports=FU.p+"static/media/bloxd_wasm_textures_bg.6a578ca724610693557d.wasm"},12:(UU,uU,FU)=>{UU.exports=FU.p+"static/media/zstdDecodeWorker … [truncated]
+     }
+   },
+   39003: UU => {
+     UU.exports = function(UU, uU, FU, tU) {
+       var aU = self || window;
+       try {
+         try {
+           var gU;
+           try {
+             gU = new aU.Blob([UU])
+           } catch (dU) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L4-L8) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L4-L13)

```diff
-   44170: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU,
-       f: () => DU
-     });
-     var qU = yU(2720),
-       RU = yU(1320);
- 
-     function DU(UU, oU) {
-       return null !== UU.gameSource && (0, qU.n)(oU, UU.gameSource)
+   39118: (UU, uU, FU) => {
+     function tU(UU, uU, FU) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, uU).getContext("2d", FU);
+       const tU = document.createElement("canvas");
+       return tU.width = UU, tU.height = uU, tU.getContext("2d", FU)
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L17-L19` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L12) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L17-L19)

```diff
-       if (null === UU.gameSource || "" === UU.gameSource || null === oU) return !0;
-       const yU = (0, RU.m)(oU) ? (0, RU.q)(oU) : null;
-       return null !== yU && DU(UU, yU)
+       return UU.getContext("2d", uU)
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L22` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L19) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L22)

```diff
-   44153: (UU, oU, yU) => {
+   39359: (UU, uU, FU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L26-L41` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L23-L32) · [Before (L26-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L26-L41)

```diff
-     var qU = yU(727),
-       RU = yU(44155),
-       DU = yU(39012);
-     async function VU(UU) {
-       const oU = await (0, RU.i)({
-         Helmet: yU(40897),
-         Chestplate: yU(40903),
-         Gauntlets: yU(40921),
-         Leggings: yU(40907),
-         Boots: yU(40914)
-       } [qU.c[UU]]);
-       try {
-         return (0, DU.r)(oU)
-       } finally {
-         oU.close()
-       }
+     const tU = 1 << 20,
+       aU = 1 << 21,
+       gU = 1024,
+       pU = 2048;
+ 
+     function nU(UU, uU, FU) {
+       const nU = UU + tU,
+         NU = uU + gU,
+         dU = FU + tU;
+       return nU < 0 || nU >= aU || dU < 0 || dU >= aU || NU < 0 || NU >= pU ? -1 : (nU * aU + dU) * pU + NU
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L43-L52` → after: `L34-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L34-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L34-L209) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L43-L52)

```diff
-     const kU = new class {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU.m;
-         this.decode = UU, this.register = oU, this.decoded = new Map
-       }
-       warm() {
-         for (let UU = 0; UU < qU.c.length; UU++) this.part(UU).catch((oU => {
-           console.warn(`The grayscale armour ${qU.c[UU]} image didn't decode ahead of use`, oU)
-         }))
+   },
+   39350: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU,
+       d: () => pU,
+       h: () => aU,
+       i: () => gU,
+       l: () => AU,
+       o: () => dU,
+       q: () => NU,
+       t: () => nU
+     });
+     FU(4587);
+     FU(39359);
+ 
+     function tU(UU) {}
+ ... (160 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L54-L71` → after: `L211-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L211-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L211-L244) · [Before (L54-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L54-L71)

```diff
-       async load(UU, oU) {
-         const {
-           width: yU,
-           height: DU,
-           pixels: VU
-         } = await this.part(UU), kU = new ImageData(function(UU, oU) {
-           const yU = new Uint8ClampedArray(UU.length);
-           for (let qU = 0; qU < UU.length; qU += 4) yU[qU] = Math.round(UU[qU] * oU[0] / 255), yU[qU + 1] = Math.round(UU[qU + 1] * oU[1] / 255), yU[qU + 2] = Math.round(UU[qU + 2] * oU[2] / 255), yU[qU + 3] = UU[qU + 3];
-           return yU
-         }(VU, function(UU) {
-           return [UU >>> 16 & 255, UU >>> 8 & 255, 255 & UU]
-         }(oU)), yU, DU);
-         let MU;
-         try {
-           MU = await createImageBitmap(kU, {
-             premultiplyAlpha: "none",
- ... (2 more removed lines; see GitHub link above)
+       reset(UU, uU, FU) {
+         this.input.consume(UU), this.worker.consume(uU), this.cmd.consume(FU)
+       }
+     }
+     var AU = FU(4791),
+       oU = FU(39028),
+       WU = FU(3855),
+       KU = FU(6425),
+       xU = FU(39362);
+     const LU = 1 << 24,
+       eU = "coreFrame",
+       bU = "fatalStatus",
+       qU = "otherCall",
+       CU = "coreRings",
+       vU = "netIn",
+       iU = "abi",
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L73-L80` → after: `L246-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L246-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L246-L251) · [Before (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L73-L80)

```diff
-           throw new RU.c("decode", `grayscale armour ${qU.c[UU]}`, {
-             cause: ZU
-           })
-         }
-         return {
-           id: this.register(MU),
-           width: yU,
-           height: DU
+           UU.crash(PU, NU)
+         } else try {
+           var nU;
+           null === (nU = uU.mesh) || void 0 === nU || nU.take(FU, aU, gU)
+         } catch (NU) {
+           UU.crash(jU, NU)
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L82-L91` → after: `L253-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L253-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L253-L263) · [Before (L82-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L82-L91)

```diff
-       }
-       part(UU) {
-         const oU = this.decoded.get(UU);
-         if (void 0 !== oU) return oU;
-         const yU = this.decode(UU).catch((oU => {
-           throw this.decoded.delete(UU), oU instanceof RU.c ? oU : new RU.c("decode", `grayscale armour ${qU.c[UU]}`, {
-             cause: oU
-           })
-         }));
-         return this.decoded.set(UU, yU), yU
+       }))
+     }
+     const rU = 1048576;
+ 
+     function IU(UU, uU) {
+       let FU = !1;
+       const tU = () => {
+         FU = !1, uU()
+       };
+       return () => {
+         !FU && UU.cursor >= rU && (FU = !0, queueMicrotask(tU))
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L94-L120` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L266-L276) · [Before (L94-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L94-L120)

```diff
-   },
-   44150: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU,
-       g: () => CU,
-       j: () => nU,
-       m: () => TU,
-       n: () => mU
-     });
-     var qU = yU(39001),
-       RU = yU(44153),
-       DU = yU(44155);
-     const VU = 396,
-       kU = 1,
-       MU = 2,
-       ZU = 3,
- ... (11 more removed lines; see GitHub link above)
+     const kU = new Set([bU, qU, PU, jU]);
+ 
+     function BU(UU) {
+       return SU.has(UU.site) ? UU.error instanceof WebAssembly.RuntimeError || (0, aU.l)(UU.error) : !kU.has(UU.site) && UU.error instanceof Error
+     }
+     const MU = "events",
+       XU = [],
+       RU = "debugLog",
+       fU = "terrainTextures",
+       lU = "sunShadowTextures",
+       OU = "joinWarm",
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L122-L123` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L278-L280) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L122-L123)

```diff
-         File: 0,
-         Item: 1
+         Home: 0,
+         Play: 1,
+         Joined: 2
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L125-L127` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L282) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L125-L127)

```diff
-       hU = 0,
-       PU = 1,
-       pU = 2;
+       HU = new TextDecoder;
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L129-L144` → after: `L284-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L284-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L284-L297) · [Before (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L129-L144)

```diff
-     function mU(UU) {
-       const oU = (0, qU.k)();
-       oU.catch((() => {}));
-       let RU = null;
-       return {
-         glbUrl: UU,
-         lifeformAtlasUrl: async UU => (await oU).lifeformAtlasUrl(UU),
-         armourAtlasUrl: async () => (await yU.e(257).then((() => yU(36643)))).armourAtlasUrl,
-         capeUrl: async UU => (await oU).capeUrl(UU),
-         attachmentImageUrl: async UU => (await oU).attachmentImageUrl(UU),
-         blockImageUrl: async UU => (await oU).blockImageUrl(UU),
-         groupAtlasUrl: async UU => (await oU).groupAtlasUrl(UU),
-         particleTextureUrl: async UU => (await oU).particleTextureUrl(UU),
-         particleItemUrl: async UU => (RU ??= yU.e(49).then((() => yU(57093))).catch((UU => {
-           throw RU = null, UU
-         })), (await RU).particleItemUrl(UU))
+     function mU(UU, uU) {
+       const {
+         site: FU,
+         error: aU,
+         header: gU
+       } = UU, pU = gU ? (0, tU.fe)(gU.lastError) : "noFrame", nU = `CORE-${FU===bU?pU:FU}`, NU = null === aU || void 0 === aU ? "" : ` ${(0,oU.m)(aU)}`, dU = {
+         site: FU,
+         wasmBuild: uU.wasm,
+         clientVersion: uU.client
+       };
+       return gU && (dU.status = String(gU.status), dU.lastError = pU, dU.lastErrorCode = String(gU.lastError), dU.lastErrorDetail = String(gU.lastErrorDetail), dU.errorCount = String(gU.errorCount), dU.frameIndex = String(gU.frameIndex), dU.tickIndex = String(gU.tickIndex)), {
+         code: nU,
+         message: `core ${FU}, last error ${pU};${NU}`,
+         details: dU
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L148-L154` → after: `L301-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L301-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L301-L326) · [Before (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L148-L154)

```diff
-       constructor(UU, oU) {
-         var yU, VU, kU, MU;
-         let ZU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = UU, this.onFailure = oU, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-       }
-       get waiting() {
-         return this.ready.length
+       constructor(UU, uU, FU) {
+         let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = UU, this.memory = uU, this.handlers = FU, this.webGpu = tU, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
+           ptr: 0,
+           len: 0,
+           net: XU,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new dU(UU, uU)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L156-L157` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L328-L334) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L156-L157)

```diff
-       get inFlight() {
-         return this.loading.size
+       renderMid(UU) {
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return tU.Rb.Refused;
+         try {
+           return this.core.xb(UU, this.rings.input.cursor)
+         } catch (uU) {
+           return this.crash(eU, uU), tU.Rb.Refused
+         }
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L159-L160` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L336-L342) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L159-L160)

```diff
-       glbWritten(UU, oU) {
-         this.glbWrittenImages.set(UU, rU(oU))
+       midRefusal(UU) {
+         if (this.stopped || this.drawsHeld || void 0 === this.core.gnU) return LU;
+         try {
+           return this.core.gnU(UU)
+         } catch (uU) {
+           return this.crash(eU, uU), LU
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L162-L164` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L344-L345) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L162-L164)

```diff
-       glbTaken(UU, oU) {
-         const yU = this.glbWrittenImages.get(UU);
-         this.glbWrittenImages.delete(UU), oU && this.setGlbImages(UU, void 0 !== yU && yU.length > 0 ? yU : void 0)
+       get isStopped() {
+         return this.stopped
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L166` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L347) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L166)

```diff
-       setGlbImages(UU, oU) {
+       frame(UU, uU) {
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L168-L171` → after: `L349-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L349-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L349-L414) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L168-L171)

```diff
-         this.glbTakenCount.set(UU, (null !== (yU = this.glbTakenCount.get(UU)) && void 0 !== yU ? yU : 0) + 1), void 0 === oU ? this.glbImages.delete(UU) : this.glbImages.set(UU, oU);
-         const qU = [];
-         for (const {
-             key: RU
+         let gU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
+         const {
+           input: pU,
+           net: nU,
+           worker: NU,
+           cmd: dU
+         } = this.rings, AU = nU.cursor, oU = uU && !this.drawsHeld;
+         let WU = tU.M.Fatal;
+         const LU = pU.cursor,
+           qU = NU.cursor,
+           CU = dU.cursor;
+         let iU, sU = null;
+         const GU = this.handlers.onSends;
+         try {
+ ... (50 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L173-L179` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L416) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L173-L179)

```diff
-           of this.loading.values()) RU.kind === nU.Glb && RU.word === UU && qU.push(RU);
-         for (let RU = this.ready.length - 1; RU >= 0; RU--) {
-           const {
-             key: oU,
-             id: yU
-           } = this.ready[RU];
-           oU.kind === nU.Glb && oU.word === UU && (this.ready.splice(RU, 1), null !== yU && (this.answered.delete(yU), this.release(yU)), qU.push(oU))
+           return this.handEnvEvents()
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L181-L191` → after: `L418-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L418-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L418-L424) · [Before (L181-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L181-L191)

```diff
-         this.loadAgain(qU)
-       }
-       onEvent(UU) {
-         if (this.Np) return;
-         const oU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
-         for (let yU = 0; yU + 8 <= UU.byteLength; yU += 8) {
-           const UU = oU.getUint8(yU),
-             qU = oU.getUint32(yU + 4, !0);
-           if (UU === ZU) {
-             this.answered.delete(qU), this.release(qU);
-             continue
+         for (const tU of kU) {
+           if (this.stopped) return !1;
+           try {
+             var MU, RU;
+             null === (MU = (RU = this.handlers).onNetEvent) || void 0 === MU || MU.call(RU, tU)
+           } catch (fU) {
+             return this.crashOn(EU, fU), !1
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L201-L217` → after: `L429-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L429-L436) · [Before (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L201-L217)

```diff
-       reload(UU, oU) {
-         const yU = yU => UU.includes(yU.kind) && (void 0 === oU || oU(yU)),
-           qU = new Map;
-         for (const RU of this.answered.values()) yU(RU) && qU.set(wU(RU), RU);
-         for (const [RU, {
-             key: DU
-           }] of this.loading) yU(DU) && qU.set(RU, DU);
-         this.loadAgain(qU.values())
-       }
-       loadAgain(UU) {
-         for (const oU of UU) this.loading.delete(wU(oU)), this.want(oU)
-       }
-       drain(UU) {
-         if (null !== UU)
-           for (; this.ready.length > 0;) {
-             if (!UU(VU, 0, this.ready[0].record)) return;
- ... (1 more removed lines; see GitHub link above)
+       handEnvEvents() {
+         for (const gU of this.graceEvents) {
+           if (this.stopped) return !1;
+           try {
+             var UU, uU;
+             null === (UU = (uU = this.handlers).onReconnectGrace) || void 0 === UU || UU.call(uU, gU)
+           } catch (aU) {
+             return this.crashOn(EU, aU), !1
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L220-L249` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L450-L451) · [Before (L220-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L220-L249)

```diff
-       dispose() {
-         this.Np = !0, this.loading.clear(), this.ready.length = 0;
-         for (const UU of this.answered.keys()) this.release(UU);
-         this.answered.clear()
-       }
-       want(UU) {
-         const oU = wU(UU);
-         if (this.loading.has(oU)) return;
-         const yU = {
-           key: UU
-         };
-         this.loading.set(oU, yU), this.loadKey(UU).then((qU => {
-           this.Np || this.loading.get(oU) !== yU ? this.release(qU.id) : (this.loading.delete(oU), this.answered.set(qU.id, UU), this.ready.push({
-             record: FU(UU, hU, qU),
-             key: UU,
-             id: qU.id
- ... (14 more removed lines; see GitHub link above)
+       setEventWalker(UU) {
+         this.eventWalker = UU
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L251-L269` → after: `L453-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L453-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L453-L475) · [Before (L251-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L251-L269)

```diff
-       async loadKey(UU) {
-         switch (UU.kind) {
-           case nU.Glb:
-             return this.load(await this.glbImage(UU), "none");
-           case nU.LifeformAtlas:
-             return this.load(KU(await this.sources.lifeformAtlasUrl(UU.word), UU), "none", !0);
-           case nU.ArmourAtlas:
-             return this.load(KU(await this.sources.armourAtlasUrl(), UU), "none");
-           case nU.Cape:
-             return this.load(KU(await this.sources.capeUrl(UU.word), UU), "none");
-           case nU.AttachmentImage:
-             return this.load(KU(await this.sources.attachmentImageUrl(UU.word), UU), "none");
-           case nU.GroupAtlas:
-             return this.load(KU(await this.sources.groupAtlasUrl(UU.word), UU), "none");
-           case nU.BlockImage:
-             return this.load(KU(await this.sources.blockImageUrl(UU.word), UU), "none");
- ... (3 more removed lines; see GitHub link above)
+       writePendingInput() {
+         if (this.stopped) return !1;
+         const {
+           input: UU
+         } = this.rings;
+         try {
+           const uU = this.unsentUiPrefs;
+           uU && UU.writeRecord(tU.wb.UiPrefs, 0, uU.nametagCutDistance, 0, (0, tU.Ee)(uU)) && (this.unsentUiPrefs = null);
+           const FU = this.unsentEnvPrefs;
+           FU && UU.writeRecord(tU.wb.EnvPrefs, (0, tU.je)(FU), FU.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
+           const aU = this.unsentLookPrefs;
+           aU && UU.writeRecord(tU.wb.Sensitivity, 0, aU.mouse, aU.touch, (0, WU.l)(aU.fovPercent)) && (this.unsentLookPrefs = null);
+           let gU = 0;
+           for (const {
+               aux: tU,
+               payload: pU
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L271-L276` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L477-L479) · [Before (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L271-L276)

```diff
-           case nU.GreyscaleArmour:
-             return this.greyscaleArmour.load(UU.index, UU.word);
-           default:
-             throw new DU.c("fetch", `image kind ${UU.kind}`, {
-               cause: null
-             })
+           gU > 0 && this.unsentOptions.splice(0, gU)
+         } catch (uU) {
+           return this.crash(CU, uU), !1
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L279-L289` → after: `L483-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L483-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L483-L717) · [Before (L279-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L279-L289)

```diff
-       async glbImage(UU) {
-         var oU;
-         let yU = this.glbImages.get(UU.word);
-         if (void 0 === yU) {
-           const oU = this.glbTakenCount.get(UU.word),
-             qU = KU(await this.sources.glbUrl(UU.word), UU);
-           try {
-             yU = rU(await this.fetchFile(qU))
-           } catch (RU) {
-             throw new DU.c("fetch", qU, {
-               cause: RU
+       setHoldDraws(UU) {
+         this.drawsHeld = UU
+       }
+       setUiPrefs(UU) {
+         this.unsentUiPrefs = {
+           ...UU
+         }
+       }
+       setEnvPrefs(UU) {
+         this.unsentEnvPrefs = {
+           ...UU
+         }
+       }
+       setLookPrefs(UU) {
+         this.unsentLookPrefs = {
+           ...UU
+ ... (219 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L292` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L720) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L292)

```diff
-           this.glbTakenCount.get(UU.word) === oU && this.glbImages.set(UU.word, yU)
+           AU = UU + (0, tU.we)(NU)
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L300-L370` → after: `L724-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L724-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L724-L738) · [Before (L300-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L300-L370)

```diff
-     }
- 
-     function wU(UU) {
-       let {
-         kind: oU,
-         index: yU,
-         word: qU
-       } = UU;
-       return `${oU}:${yU}:${qU}`
-     }
- 
-     function KU(UU, oU) {
-       if (null === UU) throw new DU.c("fetch", `no URL for image ${wU(oU)}`, {
-         cause: null
-       });
-       return UU
- ... (55 more removed lines; see GitHub link above)
+       takeSends(UU) {
+         this.atSendsStop = !0;
+         try {
+           UU()
+         } catch (uU) {
+           this.crashOn(JU, uU)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(UU) {
+         this.forEachOut(sU, "net-out", tU.kb.NetOutPtr, tU.kb.NetOutLen, tU.Zb, 0, ((uU, FU, aU, gU) => {
+           const pU = (0, tU.oe)(FU);
+           pU === tU.bc.Frame ? UU((0, tU.me)(FU), aU) : this.crash(sU, `net-out record at ${gU} is kind ${pU}, not a frame`)
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L373-L378` → after: `L741-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L741-L746) · [Before (L373-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L373-L378)

```diff
-       setSessionFiles(UU) {
-         const oU = void 0 !== this.session && void 0 === UU;
-         if (this.change((() => {
-             this.session = UU
-           })), oU)
-           for (const yU of [...this.pageListeners]) yU()
+       forEachWorkerOut(UU) {
+         this.forEachOut(GU, "worker-out", tU.kb.WorkerOutPtr, tU.kb.WorkerOutLen, tU.Id, 4, ((uU, FU, aU, gU) => {
+           const pU = 255 & uU,
+             nU = pU === tU.Zd.Init ? this.initOf(aU, gU) : aU;
+           null !== nU && UU(pU, uU >>> 8 & 16777215, nU)
+         }))
```

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L380-L381` → after: `L748-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L748-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L748-L772) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L380-L381)

```diff
-       showsPage() {
-         return void 0 === this.session
+       initOf(UU, uU) {
+         const FU = this.memory().buffer;
+         if (UU.byteLength !== tU.ob) return this.crash(GU, `worker-out Init record at ${uU} is ${UU.byteLength} bytes, not a view`), null;
+         const aU = new DataView(UU.buffer, UU.byteOffset, tU.ob),
+           gU = aU.getUint32(0, !0),
+           pU = aU.getUint32(4, !0);
+         return gU + pU > FU.byteLength ? (this.crash(GU, `worker-out Init record at ${uU} names ${pU} bytes at ${gU} outside ${FU.byteLength} bytes of memory`), null) : new Uint8Array(FU, gU, pU)
+       }
+       forEachOut(UU, uU, FU, aU, gU, pU, nU) {
+         if (!this.headerReadable()) return;
+         const NU = this.headerView(),
+           dU = NU[FU],
+           AU = NU[aU];
+         if (0 === AU) return;
+         const oU = this.memory().buffer;
+         if (dU % 4 !== 0 || dU + AU > oU.byteLength) return void this.crash(UU, `${uU} of ${AU} bytes at ${dU} outside ${oU.byteLength} bytes of memory`);
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L383-L385` → after: `L774-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L774-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L774-L789) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L383-L385)

```diff
-       onPageShown(UU) {
-         return this.pageListeners.add(UU), () => {
-           this.pageListeners.delete(UU)
+       forEachEvent(UU) {
+         if (this.stopped || null === this.lastHeader) return;
+         const uU = this.headerView(),
+           FU = uU[tU.kb.EventsPtr],
+           aU = uU[tU.kb.EventsLen];
+         if (0 === aU) return;
+         const gU = this.memory().buffer;
+         if (FU % 4 !== 0 || FU + aU > gU.byteLength) return void this.crash(MU, `events of ${aU} bytes at ${FU} outside ${gU.byteLength} bytes of memory`);
+         const pU = new DataView(gU, FU, aU);
+         let nU = 0;
+         for (; nU < aU;) {
+           const uU = nU + tU.W,
+             FU = uU <= aU ? pU.getUint32(nU, !0) : -1,
+             gU = FU >>> 16;
+           if (FU < 0 || gU > aU - uU) return void this.crash(MU, `event record at ${nU} overruns its ${aU} bytes`);
+           UU(65535 & FU, pU, uU, gU), nU = uU + (0, tU.we)(gU)
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L388-L389` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L792-L793) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L388-L389)

```diff
-       setFollower(UU) {
-         this.follower = UU, this.startFollower()
+       crashOn(UU, uU) {
+         uU instanceof aU.b ? this.crash(MU, uU.message) : this.crash(UU, uU)
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L391-L394` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L795-L800) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L391-L394)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const UU of [...this.wantedListeners]) UU();
-         this.startFollower()
+       crash(UU, uU) {
+         this.stopped || (this.stopped = !0, this.handlers.onCrash({
+           site: UU,
+           error: uU,
+           header: this.lastHeader
+         }))
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L396-L399` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L802-L803) · [Before (L396-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L396-L399)

```diff
-       onWanted(UU) {
-         return this.wantedListeners.add(UU), () => {
-           this.wantedListeners.delete(UU)
-         }
+       headerWord(UU) {
+         return this.headerReadable() ? this.headerView()[UU] : 0
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L401-L404` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L805-L806) · [Before (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L401-L404)

```diff
-       onChange(UU) {
-         return this.listeners.add(UU), () => {
-           this.listeners.delete(UU)
-         }
+       headerReadable() {
+         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L406-L410` → after: `L808-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L808-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L808-L810) · [Before (L406-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L406-L410)

```diff
-       startFollower() {
-         const UU = this.follower;
-         this.isWanted && null !== UU && (this.follower = null, UU((() => {
-           this.follower = UU
-         })))
+       readLoadCounts(UU) {
+         const uU = this.loadCountWords();
+         return null !== uU && (UU.chunksReceived = uU[tU.Pb.ChunksReceived], UU.chunksCancelled = this.headerView()[tU.kb.ChunksCancelled], UU.chunksStored = uU[tU.Pb.ChunksStored], UU.jobsSent = uU[tU.Pb.JobsSent], UU.jobsDone = uU[tU.Pb.JobsDone], UU.jobsInFlight = uU[tU.Pb.Job … [truncated]
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L412-L415` → after: `L812-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L812-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L812-L815) · [Before (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L412-L415)

```diff
-       change(UU) {
-         const oU = this.current;
-         if (UU(), this.current !== oU)
-           for (const yU of this.listeners) yU()
+       readViewQueuedPrograms() {
+         var UU, uU;
+         const FU = null !== (UU = null === (uU = this.loadCountWords()) || void 0 === uU ? void 0 : uU[tU.Pb.ViewQueuedPrograms]) && void 0 !== UU ? UU : 0;
+         return 0 === FU ? null : FU - 1
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L417-L435` → after: `L817-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L817-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L817-L819) · [Before (L417-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L417-L435)

```diff
-     };
- 
-     function VU(UU, oU) {
-       return {
-         ...UU,
-         armourAtlasUrl: () => {
-           var yU, qU;
-           return null !== (yU = null === (qU = oU()) || void 0 === qU ? void 0 : qU.armourAtlasUrl()) && void 0 !== yU ? yU : UU.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: yU => MU(oU(), (UU => UU.LIFEFORM_ATLAS_PATHS[yU]), (() => UU.lifeformAtlasUrl(yU))),
-         groupAtlasUrl: yU => MU(oU(), (UU => UU.GROUP_ATLAS_PATHS[yU]), (() => UU.groupAtlasUrl(yU))),
-         particleItemUrl: qU => ZU(oU(), (async () => {
-           const UU = await yU.e(49).then((() => yU(57093))).catch((() => null));
-           return (null === UU || void 0 === UU ? void 0 : UU.particleItemSprite(qU)) || null
-         }), (() => UU.particleItemUrl(qU))),
-         blockImageUrl: yU => ZU(oU(), (async () => {
- ... (3 more removed lines; see GitHub link above)
+       readFirstViewWait(UU, uU) {
+         const FU = this.loadCountWords();
+         return null === FU ? null : [FU[tU.Pb.FirstViewLinkMs], FU[tU.Pb.FirstViewTerrainMs], FU[tU.Pb.FirstViewHeldMs], FU[tU.Pb.FirstViewOtherMs], FU[tU.Pb.FirstViewGaps], FU[tU.Pb.FirstViewGapMs], UU, uU]
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L437-L456` → after: `L821-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L821-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L821-L830) · [Before (L437-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L437-L456)

```diff
-     }
- 
-     function kU() {
-       return (0, RU.k)().catch((() => null))
-     }
- 
-     function MU(UU, oU, yU) {
-       return ZU(UU, (async () => {
-         var UU;
-         const yU = await kU(),
-           qU = null === yU ? null : oU(yU),
-           RU = null !== (UU = null === qU || void 0 === qU ? void 0 : qU.slice(qU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
-         return "Player_Atlas" === RU ? null : RU
-       }), yU)
-     }
-     async function ZU(UU, oU, yU) {
- ... (4 more removed lines; see GitHub link above)
+       loadCountWords() {
+         if (this.stopped || null === this.lastHeader) return null;
+         const UU = this.core.Lb();
+         if (0 === UU) return null;
+         const uU = this.memory().buffer;
+         return uU !== this.loadCountsBuffer && (this.loadCountsBuffer = uU, this.loadCounts = new Uint32Array(uU, UU, tU.Eb)), this.loadCounts
+       }
+       headerView() {
+         const UU = this.memory().buffer;
+         return UU !== this.headerBuffer && (this.headerBuffer = UU, this.header = new Uint32Array(UU, this.core.TK(), tU.gb)), this.header
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L476` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L834) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L476)

```diff
-   44085: (UU, oU, yU) => {
+   39362: (UU, uU, FU) => {
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L479-L481` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L837) · [Before (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L479-L481)

```diff
-       e: () => kU,
-       h: () => RU,
-       i: () => DU
+       e: () => gU
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L483-L499` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L839-L840) · [Before (L483-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L483-L499)

```diff
-     const qU = 1e3;
- 
-     function RU() {
-       MU((() => {
-         window.location.reload()
-       }))
-     }
- 
-     function DU() {
-       return new Promise((() => {}))
-     }
- 
-     function VU(UU) {
-       MU((() => {
-         window.location.replace(UU(window.location.href))
-       }))
- ... (1 more removed lines; see GitHub link above)
+     var tU = FU(6279);
+     let aU = null;
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L502-L509` → after: `L843-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L843-L850) · [Before (L502-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L502-L509)

```diff
-       Promise.resolve().then((() => yU(116))).then((oU => {
-         let {
-           currentUrl: yU
-         } = oU;
-         VU((() => yU.mergeSearchParamsInto(UU)))
-       }), (() => {
-         VU((() => UU))
-       }))
+       aU = {
+         scanned: !1
+       };
+       try {
+         return UU()
+       } finally {
+         aU = null
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L512-L525` → after: `L853-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L853-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L853-L857) · [Before (L512-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L512-L525)

```diff
-     function MU(UU) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => yU(2105))).then((oU => {
-         let {
-           prepareForUnloadWithoutConfirmation: yU
-         } = oU;
-         try {
-           yU()
-         } catch (qU) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", qU), window.onbeforeunload = null
-         }
-         UU()
-       }), (() => {
-         window.onbeforeunload = null, UU()
-       })) : UU()
+     function pU() {
+       const UU = aU;
+       if (null === UU) return (0, tU.f)();
+       const uU = (0, tU.f)(!UU.scanned);
+       return UU.scanned = !0, uU
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L528` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L860) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L528)

```diff
-   44057: (UU, oU, yU) => {
+   39453: (UU, uU, FU) => {
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L530-L531` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L862) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L530-L531)

```diff
-       d: () => MU,
-       g: () => ZU
+       c: () => tU
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L533-L545` → after: `L864-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L864-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L864-L867) · [Before (L533-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L533-L545)

```diff
-     var qU = yU(38636),
-       RU = yU(44046),
-       DU = yU(5744),
-       VU = yU(364),
-       kU = yU(38850);
-     async function MU(UU, oU) {
-       return await Promise.all([(0, DU.i)(void 0, !0), (0, VU.p)()]), (0, qU.k)(UU, RU.i, {
-         ...oU,
-         memoryMaximumBytes: (0, kU.m)()
-       })
-     }
-     async function ZU() {
-       return await (0, DU.i)(void 0, !0), (0, qU.n)((0, kU.m)())
+     const tU = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L548-L578` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L870) · [Before (L548-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L548-L578)

```diff
-   38659: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => CU,
-       g: () => nU,
-       i: () => PU,
-       j: () => TU,
-       m: () => wU,
-       q: () => pU,
-       s: () => mU,
-       v: () => hU
-     });
-     const qU = 30,
-       RU = 4;
-     let DU = 0,
-       VU = !1,
-       kU = !1,
- ... (15 more removed lines; see GitHub link above)
+   39217: (UU, uU, FU) => {
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L580-L584` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L872) · [Before (L580-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L580-L584)

```diff
-       return kU
-     }
- 
-     function PU(UU) {
-       VU = UU
+       return FU(39222)
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L588-L592` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L876) · [Before (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L588-L592)

```diff
-       return DU > 0
-     }
- 
-     function mU(UU) {
-       return !(DU > 0 && (VU || UU - MU < 1e3 / qU - RU)) && (MU = UU, !0)
+       return FU(39226)
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L596-L609` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L880) · [Before (L596-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L596-L609)

```diff
-       return ZU.push(UU), () => {
-         ZU = ZU.filter((oU => oU !== UU))
-       }
-     }
- 
-     function wU() {
-       if (0 === ZU.length) return;
-       const UU = ZU;
-       ZU = [];
-       for (const yU of UU) try {
-         yU()
-       } catch (oU) {
-         console.warn("[bloxd-previews] an after-draw callback threw", oU)
-       }
+       return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
```

#### 51. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L612` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L888) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L612)

```diff
-   44095: (UU, oU, yU) => {
+   39028: (UU, uU, FU) => {
```

#### 52. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L615` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L891) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L615)

```diff
-       f: () => hU,
+       g: () => dU,
```

#### 53. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L617-L619` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L893) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L617-L619)

```diff
-       k: () => lU,
-       o: () => eU,
-       r: () => rU
+       m: () => oU
```

#### 54. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L621-L658` → after: `L895-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L895-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L895-L897) · [Before (L621-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L621-L658)

```diff
-     var qU = yU(201),
-       RU = yU(21),
-       DU = yU(28),
-       VU = yU(4594),
-       kU = yU(1569),
-       MU = yU(36358),
-       ZU = yU(340),
-       nU = yU(99),
-       TU = yU(195);
- 
-     function hU() {
-       var UU;
-       const oU = (0, VU.A)(),
-         yU = function(UU, oU) {
-           return {
-             sampleCount: UU.antiAliasing ? 4 : 1,
- ... (22 more removed lines; see GitHub link above)
+     var tU = FU(39012),
+       aU = FU(10);
+     const gU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 55. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L661-L663` → after: `L900-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L900-L902) · [Before (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L661-L663)

```diff
-       const oU = (0, VU.l)(),
-         [yU, qU] = KU().size(oU);
-       return (0, VU.f)(yU, qU, oU, UU.n)
+       if (UU instanceof WebAssembly.RuntimeError) return !0;
+       const uU = UU instanceof Error ? UU.stack : void 0;
+       return "string" === typeof uU && gU.test(uU)
```

#### 56. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L666-L672` → after: `L905-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L905-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L905-L912) · [Before (L666-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L666-L672)

```diff
-     function eU(UU) {
-       var oU, yU, qU, RU;
-       const DU = (0, VU.l)(),
-         [MU, ZU] = KU().size(DU);
-       if (MU <= 0 || ZU <= 0) return null;
-       const nU = (0, VU.f)(MU, ZU, DU, hU().n);
-       return (0, VU.d)(UU, nU), UU.style.left = `${null!==(oU=null===(yU=CU)||void 0===yU?void 0:yU.rect.left)&&void 0!==oU?oU:0}px`, UU.style.top = `${null!==(qU=null===(RU=CU)||void 0===RU?void 0:RU.rect.top)&&void 0!==qU?qU:0}px`, (0, kU.gb)(UU.style, CU), nU
+     function nU(UU, uU, FU) {
+       var aU;
+       const pU = UU instanceof Error ? UU.name : "thrown",
+         nU = (UU instanceof Error && null !== (aU = UU.stack) && void 0 !== aU ? aU : "").split("\n").filter((UU => gU.test(UU))).slice(0, 8).map((UU => UU.trim())),
+         NU = null === uU ? "wasm memory unknown" : `wasm memory ${Math.round(uU/2**20)} MB`,
+         dU = null === FU.panic ? "" : `, panic: ${(0,tU.g)(FU.panic)}`,
+         AU = `${pU}: ${UU instanceof Error?UU.message:String(UU)}`;
+       return `${(0,tU.k)(FU.kind,FU.refusedBytes)} ${AU} (${NU})${dU}${nU.length>0?` | ${nU.join(" < ")}`:""}`
```

#### 57. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L676-L680` → after: `L917-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L917-L925) · [Before (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L676-L680)

```diff
-       CU = UU, KU(), (0, kU._)(pU.style, UU, ""), wU()
-     }
- 
-     function sU(UU, oU) {
-       UU.style.imageRendering = (0, VU.C)(oU.pixelated)
+       var uU;
+       let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(UU instanceof Error) || !NU.test(UU.message)) return {};
+       if (!("detached" in FU)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, aU.P)(null === (uU = (0, aU.L)(FU, "detached")) || void 0 === uU ? void 0 : uU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
```

#### 58. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L683-L690` → after: `L929-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L929-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L929-L939) · [Before (L683-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L683-L690)

```diff
-     function rU(UU, oU) {
-       const yU = (0, DU.o)("appManagerUpdated|clientEscMenuOptions", (() => {
-           sU(UU, hU()), oU()
-         })),
-         qU = (0, MU.B)(oU),
-         RU = (0, ZU.m)(oU);
-       return KU(), mU.add(oU), () => {
-         yU(), qU(), RU(), mU.delete(oU)
+     function oU(UU) {
+       let uU = "[object Object]";
+       try {
+         uU = String(UU)
+       } catch {}
+       if ("[object Object]" !== uU) return uU;
+       try {
+         var FU, tU;
+         return null !== (FU = null === (tU = JSON.stringify(UU)) || void 0 === tU ? void 0 : tU.slice(0, AU)) && void 0 !== FU ? FU : uU
+       } catch {
+         return uU
```

#### 59. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L694-L743` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L943-L944) · [Before (L694-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L694-L743)

```diff
-   44164: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => DU
-     });
-     var qU = yU(44170),
-       RU = yU(44161);
-     const DU = new class {
-       constructor(UU) {
-         this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(UU) {
-         if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const oU = this.inGame();
- ... (34 more removed lines; see GitHub link above)
+   39222: (UU, uU, FU) => {
+     UU.exports = FU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 60. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L745` → after: `L946-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L946-L949) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L745)

```diff
-   44155: (UU, oU, yU) => {
+   39226: (UU, uU, FU) => {
+     UU.exports = FU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   },
+   39012: (UU, uU, FU) => {
```

#### 61. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L747-L752` → after: `L951-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L951-L955) · [Before (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L747-L752)

```diff
-       c: () => kU,
-       f: () => mU,
-       i: () => MU,
-       l: () => eU,
-       m: () => FU,
-       q: () => lU
+       b: () => tU,
+       e: () => gU,
+       g: () => NU,
+       h: () => pU,
+       k: () => aU
```

#### 62. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L754-L810` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L957) · [Before (L754-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L754-L810)

```diff
-     var qU = yU(2817);
-     const RU = 8388608,
-       DU = 1e3,
-       VU = 3e4;
-     class kU extends Error {
-       constructor(UU, oU, yU) {
-         super(`${"fetch"===UU?"fetching":"decoding"} ${oU} failed`, yU), this.stage = UU, this.source = oU, this.name = "ShellImageError"
-       }
-     }
-     async function MU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU.P,
-         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return nU(await ZU(UU, oU), "string" === typeof UU ? UU : null, yU)
-     }
-     async function ZU(UU, oU) {
-       if ("string" !== typeof UU) return UU;
- ... (41 more removed lines; see GitHub link above)
+     const tU = /^alloc_failed (\d+) bytes$/;
```

#### 63. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L813` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L960) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L813)

```diff
-       TU ? CU(TU, UU, oU) : hU.set(UU, oU)
+       return gU(UU, uU) ? `trap=alloc_failed ${uU} bytes` : `trap=${UU}`
```

#### 64. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L816-L824` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L963-L964) · [Before (L816-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L816-L824)

```diff
-     function KU(UU) {
-       const oU = pU.get(UU);
-       void 0 === oU || oU.decoding || (oU.decoding = !0, nU(oU.bytes, oU.url, oU.orientation).then((yU => {
-         oU.decoding = !1, pU.get(UU) === oU ? (oU.failures = 0, wU(UU, yU)) : yU.close()
-       }), (yU => {
-         oU.decoding = !1, oU.failures++, 1 === oU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, yU), setTimeout((() => {
-           KU(UU)
-         }), Math.min(DU * 2 ** (oU.failures - 1), VU))
-       })))
+     function gU(UU, uU) {
+       return "unreachable" === UU && uU > 0
```

#### 65. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L827-L852` → after: `L967-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L967-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L967-L981) · [Before (L827-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L827-L852)

```diff
-     function FU(UU) {
-       const oU = PU++;
-       return wU(oU, UU), oU
-     }
-     async function eU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU.P,
-         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
-         DU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const VU = "string" === typeof UU ? UU : null,
-         kU = await ZU(UU, oU),
-         MU = await nU(kU, VU, yU),
-         {
-           width: TU,
-           height: hU
-         } = MU,
-         mU = PU++;
- ... (10 more removed lines; see GitHub link above)
+     function pU(UU, uU, FU) {
+       const tU = function(UU) {
+         return UU instanceof WebAssembly.RuntimeError ? /unreachable/i.test(UU.message) ? "unreachable" : /out of bounds/i.test(UU.message) ? "out_of_bounds" : "runtime_error" : (UU instanceof RangeError || UU instanceof Error && "InternalError" === UU.name) && /call stack|recurs … [truncated]
+       }(UU);
+       if ("unreachable" !== tU) return {
+         kind: tU,
+         panic: null,
+         refusedBytes: 0
+       };
+       const aU = uU(),
+         gU = FU();
+       return {
+         kind: tU,
+         panic: gU > 0 ? null : aU,
+         refusedBytes: gU
```

#### 66. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L857-L900` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/266.js#L987) · [Before (L857-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/266.js#L857-L900)

```diff
-       var oU;
-       pU.delete(UU);
-       const yU = hU.get(UU);
-       if (yU) return yU.close(), void hU.delete(UU);
-       null === (oU = TU) || void 0 === oU || oU.XVU(UU)
-     }
-   },
-   44055: (UU, oU, yU) => {
-     UU.exports = yU.p + "static/media/bloxd_wasm_models_bg.eac4ac6e45c06e6b18ec.wasm"
-   },
-   44052: (UU, oU, yU) => {
-     UU.exports = yU.p + "static/media/bloxd_wasm_workers_bg.4eab48bab264e693fdc2.wasm"
-   },
-   40914: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
- ... (28 more removed lines; see GitHub link above)
+       return UU.replace(/\s*\n\s*/g, " / ").slice(0, nU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L921` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/267.js#L4-L16) · [Before (L4-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/267.js#L4-L921)

```diff
-   38796: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => kU,
-       c: () => VU
-     });
-     var qU = yU(5134);
-     let RU = null,
-       DU = null;
- 
-     function VU() {
-       return DU ??= yU.e(265).then((() => yU(38649))).then((UU => {
-         let {
-           ITEM_SPRITES: oU,
-           ITEM_SPRITES_WITHOUT_FILE: yU,
-           ITEM_FILES_WITHOUT_SPRITE: DU
-         } = UU;
- ... (902 more removed lines; see GitHub link above)
+   39086: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       ITEM_FILES_WITHOUT_SPRITE: () => nU,
+       ITEM_SPRITES: () => gU,
+       ITEM_SPRITES_WITHOUT_FILE: () => pU,
+       ITEM_SPRITE_RUNS: () => aU,
+       MAX_SPRITE_ITEM_ID: () => tU
+     });
+     const tU = 10200,
+       aU = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       gU = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       pU = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       nU = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   42825: (UU, oU, yU) => {
+   44622: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L6-L7)

```diff
-       c: () => qU,
-       d: () => RU
+       e: () => pU,
+       g: () => gU
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L14` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L9-L19) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L9-L14)

```diff
-     const qU = "The world isn't loaded, so no blocks can be seen.",
-       RU = "The world isn't loaded, so nothing in it can be seen."
-   },
-   42080: (UU, oU, yU) => {
-     function qU(UU) {
-       return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
+     var tU = FU(2769),
+       aU = FU(1299);
+ 
+     function gU(UU, uU) {
+       return null !== UU.gameSource && (0, tU.n)(uU, UU.gameSource)
+     }
+ 
+     function pU(UU, uU) {
+       if (null === UU.gameSource || "" === UU.gameSource || null === uU) return !0;
+       const FU = (0, aU.g)(uU) ? (0, aU.o)(uU) : null;
+       return null !== FU && gU(UU, FU)
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L20)

```diff
-   39671: (UU, oU, yU) => {
+   44601: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L22-L23` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L24) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L22-L23)

```diff
-       e: () => RU,
-       h: () => qU
+       b: () => nU
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L25-L30` → after: `L26-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L26-L40) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L25-L30)

```diff
-     const qU = 3,
-       RU = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
+     var tU = FU(708),
+       aU = FU(44607),
+       gU = FU(39437);
+     async function pU(UU) {
+       const uU = await (0, aU.i)({
+         Helmet: FU(41291),
+         Chestplate: FU(41299),
+         Gauntlets: FU(41319),
+         Leggings: FU(41306),
+         Boots: FU(41312)
+       } [tU.c[UU]]);
+       try {
+         return (0, gU.o)(uU)
+       } finally {
+         uU.close()
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L43-L45` → after: `L43-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L43-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L43-L92) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L43-L45)

```diff
- 
-     function DU(UU, oU) {
-       return qU(UU, oU)
+     const nU = new class {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.q;
+         this.decode = UU, this.register = uU, this.decoded = new Map
+       }
+       warm() {
+         for (let UU = 0; UU < tU.c.length; UU++) this.part(UU).catch((uU => {
+           console.warn(`The grayscale armour ${tU.c[UU]} image didn't decode ahead of use`, uU)
+         }))
+       }
+       async load(UU, uU) {
+         const {
+           width: FU,
+           height: gU,
+           pixels: pU
+ ... (34 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L48` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L95) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L48)

```diff
-   43972: (UU, oU, yU) => {
+   44599: (UU, uU, FU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L52-L53` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L98-L101) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L52-L53)

```diff
-       f: () => KU,
-       j: () => CU
+       h: () => eU,
+       i: () => AU,
+       l: () => oU,
+       p: () => LU
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L55-L61` → after: `L103-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L103-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L103-L127) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L55-L61)

```diff
-     var qU = yU(28),
-       RU = yU(43976),
-       DU = yU(38958),
-       VU = yU(43980),
-       kU = yU(43968),
-       MU = yU(43989),
-       ZU = yU(44010);
+     var tU = FU(39425),
+       aU = FU(44601),
+       gU = FU(44607);
+     const pU = 396,
+       nU = 1,
+       NU = 2,
+       dU = 3,
+       AU = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+         BlockImage: 8,
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L64-L66` → after: `L130-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L130-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L130-L301) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L64-L66)

```diff
-       var oU, yU;
-       const qU = (0, DU.j)();
-       return qU ? null === (oU = (0, RU.e)(qU.api, UU[0], UU[1], UU[2])) || void 0 === oU || null === (yU = oU.persisted) || void 0 === yU ? void 0 : yU.shared : void 0
+       const uU = (0, tU.p)();
+       uU.catch((() => {}));
+       let aU = null;
+       return {
+         glbUrl: UU,
+         lifeformAtlasUrl: async UU => (await uU).lifeformAtlasUrl(UU),
+         armourAtlasUrl: async () => (await FU.e(259).then((() => FU(36979)))).armourAtlasUrl,
+         capeUrl: async UU => (await uU).capeUrl(UU),
+         attachmentImageUrl: async UU => (await uU).attachmentImageUrl(UU),
+         blockImageUrl: async UU => (await uU).blockImageUrl(UU),
+         groupAtlasUrl: async UU => (await uU).groupAtlasUrl(UU),
+         particleTextureUrl: async UU => (await uU).particleTextureUrl(UU),
+         particleItemUrl: async UU => (aU ??= FU.e(49).then((() => FU(57720))).catch((UU => {
+           throw aU = null, UU
+         })), (await aU).particleItemUrl(UU))
+       }
+ ... (156 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L70` → after: `L305-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L305-L310) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L70)

```diff
-       return `${UU[0]},${UU[1]},${UU[2]}`
+       let {
+         kind: uU,
+         index: FU,
+         word: tU
+       } = UU;
+       return `${uU}:${FU}:${tU}`
```

#### 13. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L76` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L313-L316) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L76)

```diff
-     function mU() {
+     function qU(UU, uU) {
+       if (null === UU) throw new gU.d("fetch", `no URL for image ${bU(uU)}`, {
+         cause: null
+       });
```

#### 14. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L80-L98` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L320-L324) · [Before (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L80-L98)

```diff
-     function CU(UU) {
-       const oU = null !== PU && PU.key === TU(UU.pos) ? PU.type : null;
-       if (null === oU) return UU;
-       let yU = null;
-       if ("Iron" === oU) {
-         const {
-           cachedPasskey: oU,
-           ...qU
-         } = wU(UU.pos);
-         yU = {
-           zV: null !== oU && void 0 !== oU ? oU : [0, 0, 0, 0],
-           ...qU
-         }
-       }
-       return {
-         ...UU,
- ... (3 more removed lines; see GitHub link above)
+     function CU(UU, uU, FU) {
+       var tU, aU, gU;
+       const pU = new Uint8Array(16),
+         nU = new DataView(pU.buffer);
+       return nU.setUint8(0, UU.kind), nU.setUint8(1, UU.index), nU.setUint8(2, uU), nU.setUint32(4, UU.word, !0), nU.setUint32(8, null !== (tU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== tU ? tU : 0, !0), nU.setUint16(12, Math.min(null !== (aU = null === FU ||  … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L102-L204` → after: `L331-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L331-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L331-L338) · [Before (L102-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L102-L204)

```diff
-       const oU = nU(UU),
-         yU = null === oU || void 0 === oU ? void 0 : oU.ownerDbId,
-         qU = function(UU) {
-           var oU;
-           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU(UU);
-           const qU = TU(UU),
-             RU = hU.get(qU);
-           return RU ? RU.lastOpened < (null !== (oU = null === yU || void 0 === yU ? void 0 : yU.passkeyLastUpdated) && void 0 !== oU ? oU : 0) ? (hU.delete(qU), null) : [...RU.zV] : null
-         }(UU, oU);
-       return void 0 === yU ? {
-         cachedPasskey: qU
-       } : {
-         ownerDbId: yU,
-         cachedPasskey: qU
-       }
-     }(0, ZU.n)(VU.d, (UU => {
- ... (87 more removed lines; see GitHub link above)
+       var uU;
+       const FU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       if (UU.byteLength < 20 || FU.getUint32(0, !0) !== vU || FU.getUint32(16, !0) !== iU) return [];
+       let tU, aU = 20 + FU.getUint32(12, !0);
+       try {
+         tU = JSON.parse((new TextDecoder).decode(UU.subarray(20, aU)))
+       } catch {
+         return []
```

#### 16. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L207` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L354) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L207)

```diff
-   44022: (UU, oU, yU) => {
+   44615: (UU, uU, FU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L209-L211` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L356-L359) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L209-L211)

```diff
-       b: () => MU,
-       f: () => VU,
-       j: () => kU
+       e: () => AU,
+       i: () => gU,
+       m: () => oU,
+       p: () => pU
```

#### 18. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L213-L215` → after: `L361-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L361-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L361-L439) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L213-L215)

```diff
-     var qU = yU(43959),
-       RU = yU(6282),
-       DU = yU(38958);
+     var tU = FU(44599),
+       aU = FU(39425);
+     const gU = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(UU) {
+         this.change((() => {
+           this.page = UU
+         }))
+       }
+       setSessionFiles(UU) {
+         const uU = void 0 !== this.session && void 0 === UU;
+ ... (63 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L218-L220` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L442) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L218-L220)

```diff
-       var UU;
-       const oU = null === (UU = (0, DU.j)()) || void 0 === UU ? void 0 : UU.api.localId;
-       return void 0 === oU || oU === qU.Qc ? null : String(oU)
+       return (0, aU.p)().catch((() => null))
```

#### 20. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L223-L231` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L445-L446) · [Before (L223-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L223-L231)

```diff
-     function kU(UU) {
-       const oU = (0, DU.j)();
-       if (null !== oU) return UU(oU);
-       let yU = null;
-       const qU = (0, RU.u)((() => {
-         const oU = (0, DU.j)();
-         null !== oU && null === yU && (qU(), yU = UU(oU))
-       }));
-       return () => {
+     function NU(UU, uU, FU) {
+       return dU(UU, (async () => {
```

#### 21. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L233` → after: `L448-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L448-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L448-L458) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L233)

```diff
-         qU(), null === (UU = yU) || void 0 === UU || UU()
+         const FU = await nU(),
+           tU = null === FU ? null : uU(FU),
+           aU = null !== (UU = null === tU || void 0 === tU ? void 0 : tU.slice(tU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
+         return "Player_Atlas" === aU ? null : aU
+       }), FU)
+     }
+     async function dU(UU, uU, FU) {
+       if (null !== UU) {
+         const FU = await uU(),
+           tU = null === FU ? null : UU.textureUrl(FU);
+         if (null !== tU) return tU
```

#### 22. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L237-L251` → after: `L464-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L464-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L464-L475) · [Before (L237-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L237-L251)

```diff
-     function MU(UU, oU, yU) {
-       return {
-         current: () => {
-           const yU = (0, DU.j)();
-           return null === yU ? oU : UU(yU)()
-         },
-         watch: oU => kU((qU => {
-           const RU = UU(qU);
-           let DU = RU();
-           return oU(DU), yU((() => {
-             const UU = RU();
-             UU !== DU && (DU = UU, oU(UU))
-           }))
-         }))
-       }
+     function oU(UU) {
+       const uU = [tU.i.ArmourAtlas, tU.i.LifeformAtlas, tU.i.GroupAtlas, tU.i.BlockImage, tU.i.Particle];
+       UU.reload(uU, (UU => {
+         switch (UU.kind) {
+           case tU.i.Particle:
+             return UU.index === tU.l.Item;
+           case tU.i.LifeformAtlas:
+             return UU.word !== AU;
+           default:
+             return !0
+         }
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L254` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L478) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L254)

```diff
-   44019: (UU, oU, yU) => {
+   44531: (UU, uU, FU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L256` → after: `L480-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L480-L483) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L256)

```diff
-       d: () => ZU
+       c: () => tU,
+       g: () => nU,
+       h: () => aU,
+       l: () => gU
```

#### 25. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L258-L260` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L485) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L258-L260)

```diff
-     var qU = yU(38958),
-       RU = yU(44022),
-       DU = yU(44028);
+     const tU = 1e3;
```

#### 26. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L263-L264` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L488-L490) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L263-L264)

```diff
-       var UU, oU;
-       return null !== (UU = null === (oU = (0, qU.j)()) || void 0 === oU ? void 0 : oU.itemBridgeSources) && void 0 !== UU ? UU : DU.e
+       NU((() => {
+         window.location.reload()
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L267-L274` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L493-L494) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L267-L274)

```diff
-     function kU(UU) {
-       return {
-         current: () => VU().states[UU].current(),
-         watch: oU => (0, RU.j)((yU => {
-           const qU = yU.itemBridgeSources.states[UU];
-           return oU(qU.current()), qU.watch(oU)
-         }))
-       }
+     function gU() {
+       return new Promise((() => {}))
```

#### 28. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L278-L280` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L498-L500) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L278-L280)

```diff
-       return {
-         watch: oU => (0, RU.j)((yU => yU.itemBridgeSources.events[UU].watch(oU)))
-       }
+       NU((() => {
+         window.location.replace(UU(window.location.href))
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L324-L327` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L504-L511) · [Before (L324-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L324-L327)

```diff
-       return {
-         current: () => UU,
-         watch: () => () => {}
-       }
+       Promise.resolve().then((() => FU(112))).then((uU => {
+         let {
+           currentUrl: FU
+         } = uU;
+         pU((() => FU.mergeSearchParamsInto(UU)))
+       }), (() => {
+         pU((() => UU))
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L330-L559` → after: `L514-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L514-L522) · [Before (L330-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L330-L559)

```diff
-     function VU() {}
-     const kU = Object.freeze([0, 0, 0]),
-       MU = {
-         states: {
-           health: DU({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: DU({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (214 more removed lines; see GitHub link above)
+     function NU(UU) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => FU(2155))).then((uU => {
+         let {
+           prepareForUnloadWithoutConfirmation: FU
+         } = uU;
+         try {
+           FU()
+         } catch (tU) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", tU), window.onbeforeunload = null
```

#### 31. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L561` → after: `L524-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L524-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L524-L528) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L561)

```diff
-       }
+         UU()
+       }), (() => {
+         window.onbeforeunload = null, UU()
+       })) : UU()
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L563` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L530) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L563)

```diff
-   43964: (UU, oU, yU) => {
+   44502: (UU, uU, FU) => {
```

#### 33. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L566` → after: `L533-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L533-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L533-L554) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L566)

```diff
-       e: () => aU,
+       c: () => dU
+     });
+     var tU = FU(39061),
+       aU = FU(44484),
+       gU = FU(5891),
+       pU = FU(349),
+       nU = FU(39287);
+     async function NU(UU, uU) {
+       return await Promise.all([(0, gU.h)(void 0, !0), (0, pU.n)()]), (0, tU.n)(UU, aU.h, {
+         ...uU,
+         memoryMaximumBytes: (0, nU.k)()
+       })
+     }
+     async function dU() {
+       return await (0, gU.h)(void 0, !0), (0, tU.r)((0, nU.k)())
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L569` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L558-L559) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L569)

```diff
-       o: () => lU
+       p: () => LU,
+       s: () => WU
```

#### 35. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L571-L584` → after: `L561-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L561-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L561-L567) · [Before (L571-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L571-L584)

```diff
-     var qU = yU(42224),
-       RU = yU(1477),
-       DU = yU(2367),
-       VU = yU(2381),
-       kU = yU(5132),
-       MU = yU(39675),
-       ZU = yU(1667),
-       nU = yU(38958),
-       TU = yU(6316),
-       hU = yU(3725),
-       PU = yU(43968),
-       pU = yU(43972),
-       mU = yU(44019);
-     let CU = null;
+     const tU = 30,
+       aU = 4;
+     let gU = 0,
+       pU = !1,
+       nU = !1,
+       NU = Number.NEGATIVE_INFINITY,
+       dU = [];
```

#### 36. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L586-L596` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L569-L574) · [Before (L586-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L586-L596)

```diff
-     function wU(UU) {
-       const oU = new Map,
-         yU = yU => {
-           if ("string" !== typeof yU) return;
-           let qU = oU.get(yU);
-           return void 0 === qU && (qU = UU(yU), void 0 !== qU && oU.set(yU, qU)), qU
-         };
-       return new Proxy({}, {
-         get: (UU, oU) => yU(oU),
-         has: (UU, oU) => void 0 !== yU(oU)
-       })
+     function AU() {
+       0 === gU && (pU = !1, nU = !1), gU++;
+       let UU = !1;
+       return () => {
+         UU || (UU = !0, gU--)
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L600-L601` → after: `L578-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L578-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L578-L582) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L600-L601)

```diff
-       const oU = (0, kU.e)(UU);
-       return void 0 !== oU && (0, kU.g)(oU) === UU
+       UU && (nU = !0)
+     }
+ 
+     function WU() {
+       return nU
```

#### 38. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L621-L622` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L587) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L621-L622)

```diff
-     }));
-     const eU = (0, VU.l)("DisplayName", "Description");
+     }
```

#### 39. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L625` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L590) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L625)

```diff
-       return Boolean(DU.d.get("useInventory") && DU.d.get("useFullInventory"))
+       return gU > 0
```

#### 40. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L627-L743` → after: `L592-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L592-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L592-L599) · [Before (L627-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L627-L743)

```diff
-     let sU = null;
-     const rU = {
-         inventory: function() {
-           const UU = mU.d.states.inventory;
-           let oU = null;
-           const yU = UU => {
-             var yU;
-             return null === UU.chest ? UU : ((null === (yU = oU) || void 0 === yU ? void 0 : yU.from) === UU && oU.chestVersion === (0, pU.b)() || (oU = {
-               from: UU,
-               chestVersion: (0, pU.b)(),
-               view: {
-                 ...UU,
-                 chest: (0, pU.j)(UU.chest)
-               }
-             }), oU.view)
-           };
- ... (101 more removed lines; see GitHub link above)
+ 
+     function LU(UU) {
+       return !(gU > 0 && (pU || UU - NU < 1e3 / tU - aU)) && (NU = UU, !0)
+     }
+ 
+     function eU(UU) {
+       return dU.push(UU), () => {
+         dU = dU.filter((uU => uU !== UU))
```

#### 41. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L746` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L614) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L746)

```diff
-   38915: (UU, oU, yU) => {
+   44545: (UU, uU, FU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L749-L750` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L617-L618) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L749-L750)

```diff
-       f: () => nU,
-       g: () => VU,
+       e: () => WU,
+       h: () => CU,
```

#### 43. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L752-L753` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L620-L621) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L752-L753)

```diff
-       l: () => kU,
-       m: () => ZU
+       n: () => vU,
+       r: () => GU
```

#### 44. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L755-L758` → after: `L623-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L623-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L623-L643) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L755-L758)

```diff
-     class qU extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var tU = FU(194),
+       aU = FU(22),
+       gU = FU(25),
+       pU = FU(4742),
+       nU = FU(1576),
+       NU = FU(36652),
+       dU = FU(326),
+       AU = FU(101),
+       oU = FU(192);
+ 
+     function WU() {
+       var UU;
+       const uU = (0, pU.K)(),
+         FU = function(UU, uU) {
+           return {
+             sampleCount: UU.antiAliasing ? 4 : 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L761-L762` → after: `L650-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L650-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L650-L659) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L761-L762)

```diff
-     function RU(UU) {
-       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
+     function bU() {
+       for (const UU of LU) UU()
+     }
+ 
+     function qU() {
+       if (null === KU) {
+         const UU = document.createElement("div");
+         UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), xU = UU, KU = new pU.e(UU, bU)
+       }
+       return KU
```

#### 46. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L767-L768` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L663-L665) · [Before (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L767-L768)

```diff
-       var oU;
-       return UU instanceof WebAssembly.RuntimeError || UU instanceof qU || RU(UU) && DU.test(null !== (oU = UU.stack) && void 0 !== oU ? oU : "")
+       const uU = (0, pU.r)(),
+         [FU, tU] = qU().size(uU);
+       return (0, pU.k)(FU, tU, uU, UU.n)
```

#### 47. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L771-L773` → after: `L668-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L668-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L668-L674) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L771-L773)

```diff
-     function kU(UU, oU) {
-       if (VU(UU)) throw UU;
-       console.error(oU, UU)
+     function vU(UU) {
+       var uU, FU, tU, aU;
+       const gU = (0, pU.r)(),
+         [NU, dU] = qU().size(gU);
+       if (NU <= 0 || dU <= 0) return null;
+       const AU = (0, pU.k)(NU, dU, gU, WU().n);
+       return (0, pU.h)(UU, AU), UU.style.left = `${null!==(uU=null===(FU=eU)||void 0===FU?void 0:FU.rect.left)&&void 0!==uU?uU:0}px`, UU.style.top = `${null!==(tU=null===(aU=eU)||void 0===aU?void 0:aU.rect.top)&&void 0!==tU?tU:0}px`, (0, nU.X)(UU.style, eU), AU
```

#### 48. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L776-L777` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L677-L678) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L776-L777)

```diff
-     function MU(UU, oU, yU, RU, DU) {
-       if (oU % RU !== 0 || oU + yU > UU.byteLength) throw new qU(`${DU}: ${yU} bytes at ${oU}, ${RU}-aligned, outside ${UU.byteLength} bytes of memory`)
+     function iU(UU) {
+       eU = UU, qU(), (0, nU.Q)(xU.style, UU, ""), bU()
```

#### 49. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L780-L781` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L681-L682) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L780-L781)

```diff
-     function ZU(UU, oU, yU, qU, RU) {
-       return 0 === yU ? null : (MU(oU, yU, qU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, RU), new UU(oU, yU, qU))
+     function sU(UU, uU) {
+       UU.style.imageRendering = (0, pU.O)(uU.pixelated)
```

#### 50. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L784-L785` → after: `L685-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L685-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L685-L693) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L784-L785)

```diff
-     function nU(UU, oU, yU, qU, RU) {
-       return 0 === oU ? null : (MU(UU, oU, yU, qU, RU), new DataView(UU, oU, yU))
+     function GU(UU, uU) {
+       const FU = (0, gU.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+           sU(UU, WU()), uU()
+         })),
+         tU = (0, NU.H)(uU),
+         aU = (0, dU.r)(uU);
+       return qU(), LU.add(uU), () => {
+         FU(), tU(), aU(), LU.delete(uU)
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L788` → after: `L696-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L696-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L696-L747) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L788)

```diff
-   38958: (UU, oU, yU) => {
+   44620: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU
+     });
+     var tU = FU(44622),
+       aU = FU(44615);
+     const gU = new class {
+       constructor(UU) {
+         this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(UU) {
+         if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const uU = this.inGame();
+ ... (36 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L796-L798` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L754-L755) · [Before (L796-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L796-L798)

```diff
-       u: () => nU,
-       w: () => TU,
-       z: () => pU
+       r: () => hU,
+       s: () => EU
```

#### 53. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L801-L802` → after: `L762-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L762-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L762-L776) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L801-L802)

```diff
-       constructor(UU) {
-         super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
+       constructor(UU, uU, FU) {
+         super(`${"fetch"===UU?"fetching":"decoding"} ${uU} failed`, FU), this.stage = UU, this.source = uU, this.name = "ShellImageError"
+       }
+     }
+     async function NU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.K,
+         FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return AU(await dU(UU, uU), "string" === typeof UU ? UU : null, FU)
+     }
+     async function dU(UU, uU) {
+       if ("string" !== typeof UU) return UU;
+       try {
+         return await uU(UU)
+       } catch (FU) {
+         throw new nU("fetch", UU, {
```

#### 54. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L804` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L778) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L804)

```diff
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
+         })
```

#### 55. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L807-L813` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L781) · [Before (L807-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L807-L813)

```diff
-     let RU = null,
-       DU = null,
-       VU = null;
-     const kU = [];
-     let MU = null;
- 
-     function ZU(UU, oU) {
+     async function AU(UU, uU, FU) {
```

#### 56. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L815` → after: `L783-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L783-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L783-L790) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L815)

```diff
-         UU(oU)
+         const uU = new Blob([UU.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(uU, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: FU
+         })
```

#### 57. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L817` → after: `L792-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L792-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L792-L794) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L817)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", yU)
+         throw new nU("decode", null !== uU && void 0 !== uU ? uU : `${UU.byteLength} bytes`, {
+           cause: tU
+         })
```

#### 58. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L821-L822` → after: `L805-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L805-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L805-L819) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L821-L822)

```diff
-     function nU() {
-       return MU
+     function qU(UU) {
+       var uU;
+       if (oU = UU, null !== UU) {
+         null === (uU = UU.xpU) || void 0 === uU || uU.call(UU, iU);
+         for (const [uU, FU] of WU) CU(UU, uU, FU);
+         WU.clear()
+       }
+     }
+ 
+     function CU(UU, uU, FU) {
+       xU.has(uU) && void 0 !== UU.bpU ? UU.bpU(uU, FU) : UU.LpU(uU, FU)
+     }
+ 
+     function vU(UU, uU) {
+       oU ? CU(oU, UU, uU) : WU.set(UU, uU)
```

#### 59. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L826` → after: `L823-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L823-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L823-L830) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L826)

```diff
-       kU.push(UU), null !== MU && ZU(UU, MU)
+       const uU = xU.get(UU);
+       void 0 === uU || uU.decoding || (uU.decoding = !0, AU(uU.bytes, uU.url, uU.orientation).then((FU => {
+         uU.decoding = !1, xU.get(UU) === uU ? (uU.failures = 0, vU(UU, FU)) : FU.close()
+       }), (FU => {
+         uU.decoding = !1, uU.failures++, 1 === uU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, FU), setTimeout((() => {
+           iU(UU)
+         }), Math.min(gU * 2 ** (uU.failures - 1), pU))
+       })))
```

#### 60. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L830-L836` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L834-L835) · [Before (L830-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L830-L836)

```diff
-       return RU ??= Promise.all([yU.e(90), yU.e(121), yU.e(93), yU.e(176), yU.e(97), yU.e(239), yU.e(280), yU.e(120), yU.e(264), yU.e(138), yU.e(267), yU.e(100), yU.e(332), yU.e(238), yU.e(99), yU.e(54), yU.e(189), yU.e(225), yU.e(227), yU.e(305), yU.e(139), yU.e(112), yU.e(74)]) … [truncated]
-         oU.loadAudio(UU), MU = oU;
-         for (const UU of kU) ZU(UU, oU);
-         return oU
-       })).catch((UU => {
-         throw RU = null, UU
-       })), RU
+       const uU = KU++;
+       return vU(uU, UU), uU
```

#### 61. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L839-L843` → after: `L838-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L838-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L838-L892) · [Before (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L839-L843)

```diff
-       try {
-         const yU = await hU(UU);
-         await yU.loadClientGame(oU)
-       } catch (yU) {
-         throw new qU(yU)
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tU.K,
+         aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         gU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (gU && "string" === typeof uU && function() {
+           if (null === bU) {
+             let uU = null;
+             try {
+               var UU;
+               uU = null !== (UU = new URLSearchParams(window.location.search).get("labAtlasReuse")) && void 0 !== UU ? UU : window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             bU = "on" === uU
+           }
+           return bU
+         }()) {
+         const tU = function(UU, uU, FU, tU) {
+           const aU = `${FU} ${UU}`,
+ ... (39 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L848-L851` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L897-L898) · [Before (L848-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L848-L851)

```diff
-       DU = {
-         running: UU,
-         shell: oU
-       }
+       const FU = eU.get(uU);
+       void 0 !== FU && (!FU.holders.delete(UU) || FU.holders.size > 0) || yU(uU)
```

#### 63. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L854-L866` → after: `L901-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L901-L903) · [Before (L854-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L854-L866)

```diff
-     function mU() {
-       return VU
-     }
-     async function CU(UU) {
-       const oU = DU;
-       if ((null === oU || void 0 === oU ? void 0 : oU.running) !== UU) throw new Error("the core's session has ended");
-       const yU = await hU(oU.shell.audio).catch((UU => {
-         throw new qU(UU)
-       }));
-       if (null !== VU) return VU;
-       if (DU !== oU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (VU = yU.startGameHost(UU, oU.shell), null === VU) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return VU
+     function EU(UU) {
+       const uU = eU.get(UU);
+       void 0 !== uU && uU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : yU(UU)
```

#### 64. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L869-L870` → after: `L906-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L906-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/268.js#L906-L951) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/268.js#L869-L870)

```diff
-     function wU() {
-       null !== VU && (null !== MU ? MU.endGameHost(VU) : VU.closeGame()), VU = null, DU = null
+     function yU(UU) {
+       var uU;
+       const FU = eU.get(UU);
+       void 0 !== FU && (eU.delete(UU), LU.get(FU.key) === FU && LU.delete(FU.key)), xU.delete(UU);
+       const tU = WU.get(UU);
+       if (tU) return tU.close(), void WU.delete(UU);
+       null === (uU = oU) || void 0 === uU || uU.qpU(UU)
+     }
+   },
+   44494: (UU, uU, FU) => {
+     UU.exports = FU.p + "static/media/bloxd_wasm_models_bg.d95f50f492cc9c753087.wasm"
+   },
+   44487: (UU, uU, FU) => {
+     UU.exports = FU.p + "static/media/bloxd_wasm_workers_bg.f09d5a15c676a44e9dc7.wasm"
+   },
+   41312: UU => {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L4-L39) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   56051: (UU, oU, yU) => {
+   39240: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => nU,
+       e: () => pU
+     });
+     var tU = FU(5300);
+     let aU = null,
+       gU = null;
+ 
+     function pU() {
+       return gU ??= FU.e(267).then((() => FU(39086))).then((UU => {
+         let {
+           ITEM_SPRITES: uU,
+           ITEM_SPRITES_WITHOUT_FILE: FU,
+           ITEM_FILES_WITHOUT_SPRITE: gU
+         } = UU;
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L7-L9` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L42-L44) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L7-L9)

```diff
-       f: () => kU,
-       g: () => VU,
-       i: () => ZU
+       h: () => yU,
+       l: () => cU,
+       p: () => zU
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L11-L13` → after: `L46-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L46-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L46-L83) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L11-L13)

```diff
-     var qU = yU(40080),
-       RU = yU(41710),
-       DU = yU(41707);
+     var tU = FU(39144),
+       aU = FU(8594),
+       gU = FU(8696),
+       pU = FU(39150),
+       nU = FU(39152),
+       NU = FU(39159),
+       dU = FU(9042),
+       AU = FU(9179),
+       oU = FU(39165),
+       WU = FU(9396),
+       KU = FU(8449),
+       xU = FU(9646),
+       LU = FU(39170),
+       eU = FU(39177),
+       bU = FU(9675),
+       qU = FU(39179),
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L15-L33` → after: `L85-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L85-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L85-L101) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L15-L33)

```diff
-     function VU(UU, oU, yU, qU) {
-       const RU = DU.t;
-       oU.fill(0), UU.gravity.toArray(oU, RU.gravity), UU.colorDead.toArray(oU, RU.colorDead), yU[RU.ramp] = UU.useRampGradients ? 1 : 0;
-       const VU = UU.getColorGradients(),
-         kU = hU(UU, VU, "colour", qU);
-       yU[RU.colorCount] = kU;
-       for (let DU = 0; DU < kU; DU++) {
-         var MU;
-         const UU = VU[PU(VU, DU)];
-         oU[RU.colorPositions + DU] = UU.gradient, UU.color1.toArray(oU, RU.color1 + 4 * DU), (null !== (MU = UU.color2) && void 0 !== MU ? MU : UU.color1).toArray(oU, RU.color2 + 4 * DU)
-       }
-       const ZU = UU.getVelocityGradients(),
-         nU = hU(UU, ZU, "HC", qU);
-       yU[RU.velocityCount] = nU;
-       for (let DU = 0; DU < nU; DU++) KU(oU, RU.HC + 4 * DU, ZU[PU(ZU, DU)]);
-       const TU = UU.useRampGradients ? UU.getColorRemapGradients() : null,
- ... (3 more removed lines; see GitHub link above)
+     function GU(UU) {
+       return `team-${UU.iconName}`
+     }
+     const PU = new Map;
+     for (const [JU, SU] of Object.entries(iU)) {
+       const UU = GU(SU),
+         uU = vU.I[JU];
+       uU && PU.set(uU.toLowerCase(), {
+         icon: UU,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L36-L39` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L106-L109) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L36-L39)

```diff
-     function kU() {
-       return {
-         key: [],
-         texels: new Uint8Array(4 * DU.l)
+     function yU(UU) {
+       if (UU !== hU) {
+         hU = UU;
+         for (const UU of EU) UU()
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L44-L49` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L113-L115) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L44-L49)

```diff
-     function ZU(UU, oU) {
-       return nU(UU, MU), !wU(MU, oU.key) && (oU.key.length = 0, oU.key.push(...MU), oU.key.length > 0 && function(UU, oU) {
-         for (let yU = 0; yU < DU.l; yU++) RU.i.GetCurrentGradient(yU / DU.l, UU, ((UU, oU, yU) => {
-           qU.Color3.LerpToRef(UU.color, oU.color, yU, TU)
-         })), oU[4 * yU] = 255 * TU.r, oU[4 * yU + 1] = 255 * TU.g, oU[4 * yU + 2] = 255 * TU.b, oU[4 * yU + 3] = 255
-       }(UU.getRampGradients(), oU.texels), !0)
+     function cU(UU) {
+       var uU;
+       return "string" === typeof UU && hU && null !== (uU = PU.get(UU.toLowerCase())) && void 0 !== uU ? uU : null
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L52-L57` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L118-L120) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L52-L57)

```diff
-     function nU(UU, oU) {
-       oU.length = 0;
-       const yU = UU.useRampGradients ? UU.getRampGradients() : null;
-       if (null !== yU && void 0 !== yU && yU.length) {
-         oU.push(yU.length);
-         for (const UU of yU) oU.push(UU.gradient, UU.color.r, UU.color.g, UU.color.b)
+     function zU(UU) {
+       return EU.add(UU), () => {
+         EU.delete(UU)
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L60` → after: `L123-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L123-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L123-L129) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L60)

```diff
-     const TU = new qU.Color3;
+   },
+   39134: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => aU,
+       f: () => pU
+     });
+     var tU = FU(9759);
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L62-L63` → after: `L131-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L131-L137) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L62-L63)

```diff
-     function hU(UU, oU, yU, qU) {
-       return oU ? oU.length > DU.c ? (qU(`particleStops:${yU}`, `GPU particles use the first 2 and last ${DU.c-2} of more than ${DU.c} ${yU} gradient stops (${UU.name})`), DU.c) : oU.length : 0
+     function aU(UU) {
+       const [uU, FU, , , tU] = UU.icon;
+       return {
+         width: uU,
+         height: FU,
+         path: "string" === typeof tU ? tU : tU.join(" ")
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L66-L67` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L143-L145) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L66-L67)

```diff
-     function PU(UU, oU) {
-       return oU < 2 || UU.length <= DU.c ? oU : UU.length - DU.c + oU
+     function pU(UU) {
+       var uU;
+       return null !== (uU = gU.get(UU)) && void 0 !== uU ? uU : null
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L69-L70` → after: `L147-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L147-L158) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L69-L70)

```diff
-     const pU = new Float32Array(DU.r),
-       mU = new Uint32Array(pU.buffer);
+   },
+   39209: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU,
+       e: () => NU,
+       i: () => nU,
+       l: () => dU
+     });
+     var tU = FU(2408);
+     let aU = null,
+       gU = 0;
+     const pU = new Set;
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L72-L73` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L160-L161) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L72-L73)

```diff
-     function CU(UU, oU, yU) {
-       return VU(UU, pU, mU, yU), oU && wU(mU, oU) ? null : mU.slice()
+     function nU() {
+       return aU
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L76-L80` → after: `L164-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L164-L165) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L76-L80)

```diff
-     function wU(UU, oU) {
-       if (UU.length !== oU.length) return !1;
-       for (let yU = 0; yU < UU.length; yU++)
-         if (UU[yU] !== oU[yU]) return !1;
-       return !0
+     function NU() {
+       return gU
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L83-L85` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L168-L170) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L83-L85)

```diff
-     function KU(UU, oU, yU) {
-       var qU;
-       UU[oU] = yU.gradient, UU[oU + 1] = yU.factor1, UU[oU + 2] = null !== (qU = yU.factor2) && void 0 !== qU ? qU : yU.factor1
+     function dU(UU) {
+       aU = UU, gU++, (0, tU.e)();
+       for (const uU of pU) uU()
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L87-L111` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L172-L174) · [Before (L87-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L87-L111)

```diff
-   },
-   44520: (UU, oU, yU) => {
-     function qU(UU, oU, yU) {
-       const qU = oU * oU * 4,
-         RU = UU[0].layers,
-         DU = RU * (UU.length - 1) + UU[UU.length - 1].layers,
-         VU = new Uint8Array(DU * qU);
-       UU.forEach(((oU, yU) => {
-         const DU = yU + 1 < UU.length ? Math.min(oU.layers, RU) : oU.layers;
-         VU.set(new Uint8Array(oU.pixels.buffer, oU.pixels.byteOffset, DU * qU), yU * RU * qU)
-       }));
-       const kU = Math.max(1, Math.min(DU, yU || DU));
-       if (kU === DU) return [{
-         pixels: VU,
-         layers: DU
-       }];
- ... (9 more removed lines; see GitHub link above)
+ 
+     function AU(UU) {
+       pU.add(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L114-L115` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L179-L180) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L114-L115)

```diff
-       c: () => qU,
-       g: () => DU
+       d: () => pU,
+       e: () => nU
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L117` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L182-L184) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L117)

```diff
-     const RU = new WeakMap;
+     var tU = FU(39240);
+     let aU = null,
+       gU = null;
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L119-L133` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L186-L189) · [Before (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L119-L133)

```diff
-     function DU(UU, oU, yU) {
-       var qU, DU;
-       const VU = null !== (qU = RU.get(UU)) && void 0 !== qU ? qU : new Map;
-       RU.set(UU, VU);
-       const kU = null !== (DU = VU.get(oU[0])) && void 0 !== DU ? DU : [];
-       VU.set(oU[0], kU);
-       const MU = kU.find((UU => UU.urls.length === oU.length && UU.urls.every(((UU, yU) => UU === oU[yU]))));
-       if (MU) return MU.built;
-       const ZU = {
-         urls: [...oU],
-         built: yU()
-       };
-       return kU.push(ZU), ZU.built.catch((() => {
-         kU.splice(kU.indexOf(ZU), 1)
-       })), ZU.built
+     function pU() {
+       return aU ??= FU.e(81).then((() => FU(44946))).catch((UU => {
+         throw aU = null, UU
+       })), aU
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L135-L136` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L191) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L135-L136)

```diff
-   },
-   56046: (UU, oU, yU) => {
+ 
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L138-L142` → after: `L193-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L193-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L193-L198) · [Before (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L138-L142)

```diff
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
-       const oU = new Set;
-       return (yU, qU) => {
-         oU.has(yU) || (oU.add(yU), console.warn(UU + qU))
-       }
+       return gU ??= Promise.all([pU(), (0, tU.e)()]).then((UU => {
+         let [uU] = UU;
+         return uU
+       }), (UU => {
+         throw gU = null, UU
+       })), gU
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L148` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L201) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L148)

```diff
-   56084: (UU, oU, yU) => {
+   39137: (UU, uU, FU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L150-L152` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L203) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L150-L152)

```diff
-       createLiteRendererAsync: () => Wn,
-       liteBabylonBackend: () => gU,
-       setPipelineFailureHook: () => ko
+       e: () => iU
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L154-L194` → after: `L205-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L205-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L205-L225) · [Before (L154-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L154-L194)

```diff
-     var qU = yU(40080),
-       RU = yU(40410),
-       DU = yU(40824),
-       VU = yU(40145),
-       kU = yU(40835);
-     class MU extends kU.c {
-       constructor() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         super(...oU), this.color = new qU.Color3(1, 1, 1), this.alpha = 1, this.material = {
-           name: "colorShader",
-           uniqueId: oU[0].iW().getUniqueId(),
-           shaderPath: "color",
-           fillMode: 4,
-           sideOrientation: null,
-           alphaMode: 2,
-           forceDepthWrite: !1,
- ... (25 more removed lines; see GitHub link above)
+     var tU = FU(5989),
+       aU = FU(1518),
+       gU = FU(703),
+       pU = FU(2467),
+       nU = FU(39141),
+       NU = FU(39129);
+     const dU = 10,
+       AU = 3,
+       oU = 3,
+       WU = [{
+         healthFraction: .25,
+         colour: "#ff0000"
+       }, {
+         healthFraction: .5,
+         colour: "#ffaa00"
+       }, {
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L196-L198` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L227-L228) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L196-L198)

```diff
-     function wU(UU, oU, yU, qU) {
-       let RU = 0;
-       return UU.isVerticesDataPresent("color") && (RU |= TU), "none" !== oU && (RU |= hU), "thin" === oU && (RU |= PU, UU.isVerticesDataPresent("instanceColor") && (RU |= pU)), qU.fogEnabled && UU.applyFog && 0 !== qU.fogMode && (RU |= mU), yU >= 1 && (RU |= CU), RU
+     function LU(UU) {
+       return "object" !== typeof UU || null === UU || Array.isArray(UU) ? void 0 : UU
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L202-L253` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L233) · [Before (L202-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L202-L253)

```diff
-       UU.updateColor4("color", oU.color, oU.alpha)
-     }
-     var FU = yU(40762),
-       eU = yU(40229);
-     var lU = yU(40157),
-       sU = yU(40100),
-       rU = yU(40745),
-       aU = yU(40755),
-       OU = yU(40134),
-       JU = yU(40141),
-       GU = yU(40151);
-     const YU = sU.c.GLSL;
-     class QU {
-       constructor(UU, oU) {
-         this.name = UU, this.kC = oU, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.fW = {
-           addOnce: UU => {
- ... (36 more removed lines; see GitHub link above)
+       return "string" === typeof UU ? (0, NU.t)(UU, uU) : uU
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L258` → after: `L237-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L237-L243) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L258)

```diff
-       return AU.has(UU)
+       return bU(UU.width, AU)
+     }
+ 
+     function CU(UU, uU) {
+       var FU;
+       const tU = null !== (FU = UU.applyTo) && void 0 !== FU ? FU : "both";
+       return "both" === tU || tU === uU
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L262` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L247-L248) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L262)

```diff
-       AU.add(UU)
+       const uU = qU(UU);
+       return "glow" === UU.style ? uU * oU : Math.ceil(uU / 2) + 1
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L264-L352` → after: `L250-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L250-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L250-L280) · [Before (L264-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L264-L352)

```diff
-     const xU = {
-       create: (UU, oU) => ((0, lU.r)(UU, new QU(UU.name, oU)), JU.e.defines()),
-       write: () => {},
-       addFeature: (UU, oU) => {
-         const yU = UU.mirror;
-         oU.feature === aU.h && oU.state.dirLightCount > 0 && (UU.disableLighting = !0, (0, OU.eb)(UU)), "BLOXD_LIGHTING" in oU.defines && (0, eU.i)(yU), oU.feature === rU.i && ((0, FU.m)(oU.state, YU), function(UU, oU) {
-           const yU = UU.iW().Ep();
-           setTimeout((() => {
-             yU.atlasArrays(oU.sources).then((yU => {
-               (0, FU.e)(UU, oU, yU.map((UU => ({
-                 atlas: UU,
-                 layers: UU.layers
-               }))), yU[0].layerWidth, YU)
-             })).catch((UU => {
-               console.error("Failed to build the atlas's texture arrays", UU)
-             }))
- ... (73 more removed lines; see GitHub link above)
+ 
+     function iU(UU, uU, FU) {
+       var tU, AU;
+       const iU = null !== (tU = LU(UU.info)) && void 0 !== tU ? tU : {},
+         sU = "string" === typeof UU.name ? UU.name : "",
+         GU = iU.subtitle;
+       if (Array.isArray(iU.content) && 0 === iU.content.length && !(Array.isArray(GU) && GU.length > 0)) return null;
+       const PU = "number" === typeof UU.hideNameSeed ? UU.hideNameSeed : null,
+         hU = "" === sU || !0 === UU.mesh ? sU : (0, aU.b)(sU, !FU.canSeeRealPlayerNames, PU);
+       if (!hU && !iU.content) return null;
+       const EU = "string" === typeof UU.colour ? UU.colour : "default",
+         yU = Object.hasOwn(gU.A, EU) ? gU.A[EU] : void 0,
+         cU = iU.content ? (0, NU.h)(iU.content, NU.b.DEFAULT_FONT_SIZE, FU, yU) : [{
+           kind: "text",
+           text: hU,
+           size: NU.b.DEFAULT_FONT_SIZE,
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L354-L355` → after: `L282-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L282-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L282-L392) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L354-L355)

```diff
-       render() {
-         this.frameId++, this.animationRatio = .06 * Math.max(1, Math.min(this.engine.getDeltaTime(), 1e3)), this.draw(), this.onAfterRenderObservable.notifyObservers(this)
+       zU.push(...cU);
+       const ZU = JU && "" !== sU ? FU.socialBadge(sU) : null;
+       null !== ZU && zU.push({
+         kind: "rank",
+         rank: pU.j[ZU]
+       }), "number" === typeof UU.Zp && zU.push({
+         kind: "text",
+         text: ` ${UU.Zp}m`,
+         size: NU.b.DEFAULT_FONT_SIZE,
+         colour: "#cef3ff"
+       });
+       const jU = GU ? (0, NU.h)(GU, NU.b.DEFAULT_SUBTITLE_FONT_SIZE, FU) : null,
+         QU = "string" === typeof iU.backgroundColor ? iU.backgroundColor : "#22283b",
+         rU = "string" === typeof iU.subtitleBackgroundColor ? iU.subtitleBackgroundColor : "#1a1e2d",
+         IU = LU(iU.healthbar),
+         kU = LU(iU.border),
+ ... (95 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L358-L361` → after: `L395-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L395-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L395-L410) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L358-L361)

```diff
- 
-     function tU() {
-       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
-     }
+   },
+   39129: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       e: () => vU,
+       h: () => LU,
+       j: () => GU,
+       l: () => sU,
+       p: () => iU,
+       t: () => oU,
+       u: () => KU
+     });
+     var tU = FU(703),
+       aU = FU(371),
+       gU = FU(2565),
+       pU = FU(39134);
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L363-L372` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L412-L418) · [Before (L363-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L363-L372)

```diff
-       dDU: tU,
-       cZU: (UU, oU) => {
-         const yU = new vU(UU.engine, qU.c.FromArray(oU.clearColor), qU.Color3.FromArray(oU.ambientColor));
-         (0, VU.e)(xU, yU), UU.kC = yU,
-           function(UU, oU) {
-             const yU = Object.assign((0, NU.f)(UU, "camera"), {
-               layerMask: 268435455
-             });
-             UU.model.nodes.setWorldSource(yU.row, UU.model.view.worldMatrix), UU.camera = oU.activeCamera = yU
-           }(UU, yU), (0, RU.i)(UU, ((UU, oU, yU) => (0, DU.h)(UU, oU, yU, kU.c)))
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L374-L413` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L420) · [Before (L374-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L374-L413)

```diff
-       uZU: () => {},
-       setBabylonFog: () => {},
-       fZU: tU,
-       qnU: () => {},
-       linesFromArrays: (UU, oU, yU) => (0, DU.h)(UU, oU, yU, MU),
-       MC: () => {},
-       ynU: tU
-     };
-     var LU = yU(56155),
-       IU = yU(56169),
-       BU = yU(56181);
-     class jU {
-       constructor(UU) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const oU = new Promise((UU => {
-           this.refused = UU
- ... (24 more removed lines; see GitHub link above)
+       NU = 41;
```

#### 33. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L416` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L423) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L416)

```diff
-       return Math.max(4, 4 * Math.ceil(UU / 4))
+       return `bolder ${UU}px 'Jetbrains Mono'`
```

#### 34. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L419-L426` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L426-L427) · [Before (L419-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L419-L426)

```diff
-     function XU(UU, oU, yU, qU) {
-       const RU = UU.createBuffer({
-         label: qU,
-         size: uU(oU.byteLength),
-         usage: yU,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(RU.getMappedRange(), 0, oU.byteLength).set(new Uint8Array(oU.buffer, oU.byteOffset, oU.byteLength)), RU.unmap(), RU
+     function AU(UU) {
+       return "object" === typeof UU && null !== UU
```

#### 35. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L430` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L431-L432) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L430)

```diff
-       return Math.floor(Math.log2(Math.max(UU, oU))) + 1
+       const FU = "number" === typeof UU ? UU : "string" === typeof UU ? Number(UU.replace("px", "")) : NaN;
+       return Number.isFinite(FU) && FU > 0 ? FU : uU
```

#### 36. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L433-L489` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L435-L436) · [Before (L433-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L433-L489)

```diff
-     function WU(UU, oU, yU, qU, RU, DU) {
-       const VU = UU.createTexture({
-           label: DU,
-           size: {
-             width: yU,
-             height: qU,
-             depthOrArrayLayers: RU
-           },
-           format: "rgba8unorm",
-           mipLevelCount: EU(yU, qU),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         kU = (oU, yU, qU, DU) => {
-           UU.queue.writeTexture({
-             texture: VU,
-             mipLevel: yU
- ... (41 more removed lines; see GitHub link above)
+     function WU(UU) {
+       return AU(UU) ? UU : void 0
```

#### 37. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L497-L523` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L440-L441) · [Before (L497-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L497-L523)

```diff
-       if (UU.startsWith("data:")) {
-         const oU = UU.search(/[;,]/);
-         return `data:${oU>5?UU.slice(5,oU):""} URL of ${UU.length} characters`
-       }
-       return UU.length > 80 ? `${UU.slice(0,80)}...` : UU
-     }
-     async function fU(UU) {
-       const oU = await fetch(UU);
-       if (!oU.ok) throw new Error(`${iU(UU)}: ${oU.status} ${oU.statusText}`);
-       return createImageBitmap(await oU.blob(), cU)
-     }
-     async function Uo(UU) {
-       const oU = await fU(UU),
-         yU = new OffscreenCanvas(oU.width, oU.height),
-         qU = yU.getContext("2d", {
-           willReadFrequently: !0
- ... (11 more removed lines; see GitHub link above)
+       const uU = "number" === typeof UU ? tU.E[UU] : UU;
+       return "string" === typeof uU && Object.hasOwn(tU.k, uU) ? tU.k[uU] : void 0
```

#### 38. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L527-L558` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L445) · [Before (L527-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L527-L558)

```diff
-       return (0, SU.g)(UU, oU.urls, (async () => {
-         const yU = await Promise.all(oU.urls.map((async (UU, yU) => {
-             var qU, RU, DU, VU, kU;
-             return null !== (VU = null !== (RU = null === (DU = oU.pixels) || void 0 === DU ? void 0 : DU[yU]) && void 0 !== RU ? RU : null, kU = oU.layerWidth, qU = null !== VU && void 0 !== VU && VU.byteLength && kU && VU.byteLength % (kU * kU * 4) === 0 ? {
-               pixels: VU,
-               layerWidth: kU,
-               layers: VU.byteLength / (kU * kU * 4)
-             } : null) && void 0 !== qU ? qU : await async function(UU) {
-               const {
-                 pixels: oU,
-                 width: yU
-               } = await Uo(UU);
-               return {
-                 pixels: oU,
-                 layerWidth: yU,
-                 layers: oU.byteLength / (yU * yU * 4)
- ... (16 more removed lines; see GitHub link above)
+       return "string" === typeof UU ? UU : AU(UU) ? "string" === typeof UU.translationKey ? uU.translate(UU.translationKey, UU.params).map((UU => "string" === typeof UU ? UU : UU.icon)).join("") : "string" === typeof UU.entityName ? uU.shownPlayerName(UU.entityName) : "" : void 0 … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L591-L594` → after: `L448-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L448-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L448-L506) · [Before (L591-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L591-L594)

```diff
-     function Ro(UU) {
-       for (const oU of (0, dU.j)(UU))
-         if (!qo.has((0, dU.i)(oU))) return !1;
-       return !0
+     function LU(UU, uU, FU, tU) {
+       if (!Array.isArray(UU)) return [];
+       const gU = [];
+       for (const dU of UU) {
+         var pU, NU;
+         if (AU(dU) && "chatTag" in dU) {
+           gU.push({
+             kind: "rank",
+             rank: dU
+           });
+           continue
+         }
+         if (AU(dU) && "icon" in dU && !("mainRGB" in dU)) {
+           const UU = WU(dU.style);
+           gU.push({
+             kind: "icon",
+ ... (43 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L598-L605` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L510) · [Before (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L598-L605)

```diff
-       const oU = qo.get(UU);
-       if (!oU) return null;
-       const [yU, qU, RU] = oU;
-       return {
-         srcFactor: yo.get(yU),
-         dstFactor: yo.get(qU),
-         operation: RU
-       }
+       return void 0 !== UU && "rank" !== UU.kind
```

#### 41. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L609-L610` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L513-L516) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L609-L610)

```diff
-     function ko(UU) {
-       Vo = UU
+     function bU(UU, uU) {
+       const FU = eU(UU),
+         tU = eU(uU);
+       return void 0 === UU && !tU || !FU && void 0 === uU ? 0 : FU !== tU ? .5 * nU.HORIZONTAL_PADDING : 0
```

#### 42. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L615` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L520) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L615)

```diff
-       return Mo.has(UU)
+       return "rank" === UU.kind ? nU.DEFAULT_FONT_SIZE : UU.size
```

#### 43. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L618-L621` → after: `L523-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L523-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L523-L527) · [Before (L618-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L618-L621)

```diff
-     function no(UU, oU, yU, qU) {
-       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var DU;
-       Zo(UU) || (null === (DU = Vo) || void 0 === DU || DU(oU, yU, qU, RU))
+     function CU(UU, uU, FU) {
+       return "icon" === UU.kind ? UU.size : "rank" === UU.kind ? UU.rank.icon === tU.r ? gU.c + nU.HORIZONTAL_PADDING : function(UU, uU) {
+         const FU = uU.rankIcon(UU.rank.icon);
+         return FU ? NU * (FU.width / FU.height) : NU
+       }(UU, FU) + nU.HORIZONTAL_PADDING : (FU.glyphsShown(UU.text), uU.font = dU(UU.size), uU.measureText(UU.text).width)
```

#### 44. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L623-L633` → after: `L529-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L529-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L529-L545) · [Before (L623-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L623-L633)

```diff
-     class To {
-       constructor(UU) {
-         this.resources = UU, this.matrixKey = {
-           capacity: 0
-         }, this.attributesKey = {
-           capacity: 0
-         }, this.inputs = Object.create(null);
-         for (let oU = 0; oU < 4; oU++) this.inputs[`world${oU}`] = new po(this.matrixKey, 16 * oU, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
+ 
+     function vU(UU, uU, FU) {
+       if (0 === UU.length) return {
+         width: 0,
+         height: 0,
+         sizes: []
+       };
+       let tU = 0;
+       for (const pU of UU) tU = Math.max(tU, qU(pU));
+       const aU = [];
+       let gU = bU(void 0, UU[0]);
+       for (let pU = 0; pU < UU.length; pU++) {
+         const tU = gU;
+         gU += CU(UU[pU], uU, FU), gU += bU(UU[pU], UU[pU + 1]), aU.push({
+           x: tU,
+           width: gU - tU
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L635-L636` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L547-L550) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L635-L636)

```diff
-       bind(UU, oU) {
-         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, UU, !0), oU && this.resources.vertexBufferCreated(this.attributesKey, oU, !0)
+       return {
+         width: gU,
+         height: tU + nU.VERTICAL_PADDING,
+         sizes: aU
```

#### 46. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L639-L682` → after: `L553-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L553-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L553-L558) · [Before (L639-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L639-L682)

```diff
-     class ho extends To {
-       constructor(UU, oU, yU) {
-         super(UU), this.mesh = oU, this.rowStride = void 0, this.matrices = null, this.attributes = null;
-         const qU = this.inputs;
-         let RU = 0;
-         for (const {
-             size: VU
-           }
-           of yU) RU += VU;
-         for (const {
-             name: VU,
-             offset: kU,
-             size: MU,
-             type: ZU
-           }
-           of yU) qU[VU] = new po(this.attributesKey, 4 * kU, 4 * RU, MU, !0, ZU);
- ... (28 more removed lines; see GitHub link above)
+ 
+     function iU(UU, uU, FU, tU, aU, gU, pU) {
+       uU += bU(void 0, UU[0]);
+       for (let nU = 0; nU < UU.length; nU++) {
+         const NU = sU(UU[nU], uU, FU, tU, aU, gU, pU);
+         uU += 0 === NU ? 0 : NU + bU(UU[nU], UU[nU + 1])
```

#### 47. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L762` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L562) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L762)

```diff
-     function Ko(UU, oU, yU) {
+     function sU(UU, uU, FU, aU, AU, oU, WU, KU) {
```

#### 48. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L764-L788` → after: `L564-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L564-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L564-L608) · [Before (L764-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L764-L788)

```diff
-       let RU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-         DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : wo;
-       const VU = null !== (qU = oU._colorFormat) && void 0 !== qU ? qU : "bgra8unorm",
-         kU = RU ? 15 : 0;
-       return yU ? {
-         ...UU,
-         targets: [{
-           format: VU,
-           blend: {
-             color: yU,
-             alpha: DU
-           },
-           writeMask: kU
-         }]
-       } : {
-         ...UU,
- ... (9 more removed lines; see GitHub link above)
+       if ("icon" === UU.kind) {
+         const tU = (0, pU.f)(UU.icon);
+         var LU;
+         if (tU) return function(UU, uU, FU, tU, aU, gU) {
+           const pU = tU / Math.max(UU.width, UU.height);
+           PU(gU, new Path2D(UU.path), uU + (tU - UU.width * pU) / 2, FU + (tU - UU.height * pU) / 2, pU, aU, "black")
+         }(tU, uU, FU + nU.VERTICAL_PADDING / 2, UU.size, null !== (LU = UU.colour) && void 0 !== LU ? LU : "white", AU), UU.size;
+         const aU = oU.iconImage(UU.icon);
+         return aU && WU.push({
+           image: aU,
+           x: uU,
+           y: FU + nU.VERTICAL_PADDING / 2,
+           size: UU.size
+         }), UU.size
+       }
+       if ("rank" === UU.kind) {
+ ... (29 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L792-L796` → after: `L612-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L612-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L612-L618) · [Before (L792-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L792-L796)

```diff
-       UU._renderables.push(oU)
-     }
- 
-     function eo(UU) {
-       return UU._device
+       for (const {
+           image: FU,
+           x: tU,
+           y: aU,
+           size: gU
+         }
+         of UU) uU.imageSmoothingEnabled = !1, uU.drawImage(FU, tU, aU, gU, gU)
```

#### 50. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L799-L801` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L621-L625) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L799-L801)

```diff
-     function so(UU) {
-       var oU, yU;
-       return null !== (oU = null === (yU = UU._frameGraph) || void 0 === yU ? void 0 : yU._tasks) && void 0 !== oU ? oU : []
+     function PU(UU, uU, FU, tU, aU, gU, pU) {
+       const NU = nU.TEXT_SHADOW_WIDTH;
+       for (const nU of [-1, 1])
+         for (const gU of [-1, 1]) hU(UU, uU, FU + NU * nU, tU + NU * gU, aU, pU);
+       hU(UU, uU, FU, tU, aU, gU)
```

#### 51. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L804-L805` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L628-L629) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L804-L805)

```diff
-     function ro(UU) {
-       return UU._currentEncoder
+     function hU(UU, uU, FU, tU, aU, gU) {
+       UU.save(), UU.translate(FU, tU), UU.scale(aU, aU), UU.fillStyle = gU, UU.fill(uU), UU.restore()
```

#### 52. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L809-L917` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L662-L665) · [Before (L809-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L809-L917)

```diff
-       return UU.createBindGroupLayout({
-         label: "lite-scene-equivalent",
-         entries: [{
-           binding: 0,
-           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }]
-       })
- ... (93 more removed lines; see GitHub link above)
+       return UU.split(",").map((UU => {
+         const [uU, FU = uU] = UU.slice(2).split("-");
+         return [parseInt(uU, 16), parseInt(FU, 16)]
+       }))
```

#### 53. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L920-L948` → after: `L668-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L668-L671) · [Before (L920-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L920-L948)

```diff
-       A: .15,
-       B: .5,
-       C: .1,
-       D: .2,
-       E: .02,
-       F: .3
-     };
-     const jo = 1 / function(UU) {
-       const {
-         A: oU,
-         B: yU,
-         C: qU,
-         D: RU,
-         E: DU,
-         F: VU
-       } = Bo;
- ... (13 more removed lines; see GitHub link above)
+         latin: CU(bU),
+         rest: CU(qU)
+       },
+       iU = new RegExp(`[${vU.rest.map((UU=>{let[uU,FU]=UU;return`\\u{${uU.toString(16)}}-\\u{${FU.toString(16)}}`})).join("")}]`, "u");
```

#### 54. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L951-L1053` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L674-L675) · [Before (L951-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L951-L1053)

```diff
-       return Xo.replace(new RegExp(`\\b(${Eo.join("|")})\\b`, "g"), (oU => Wo(oU, UU)))
-     }
- 
-     function io(UU, oU, yU) {
-       return {
-         position: oU,
-         exposure: `${UU}.exposure`,
-         turbidity: `${UU}.turbidity`,
-         rayleigh: `${UU}.rayleigh`,
-         zenithOffset: `${UU}.zenithOffset`,
-         tint: yU
-       }
-     }
-     const fo = [128, 64],
-       Uy = {
-         texture: "earthSkyLut",
- ... (87 more removed lines; see GitHub link above)
+       return uU => {
+         console.warn(`[bloxd-wasm-client] the text font's ${UU} file did not load`, uU)
```

#### 55. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1056-L1143` → after: `L678-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L678-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L678-L699) · [Before (L1056-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1056-L1143)

```diff
-     const Vy = [{
-         name: "fogColour",
-         type: "vec3"
-       }, {
-         name: "sunOpacity",
-         type: "float"
-       }, {
-         name: "skyLightColour",
-         type: "vec3"
-       }, {
-         name: "moonOpacity",
-         type: "float"
-       }, {
-         name: "ambientLightColour",
-         type: "vec3"
-       }, {
- ... (72 more removed lines; see GitHub link above)
+     const GU = ["latin", "rest"];
+     const PU = new Set,
+       hU = new Set;
+     let EU = !1;
+     var yU = FU(39233),
+       cU = FU(10104),
+       zU = FU(9484),
+       JU = FU(9655),
+       SU = FU(9784),
+       ZU = FU(9922),
+       jU = FU(9936),
+       QU = FU(9948),
+       rU = FU(39134);
+     const IU = {
+         youtube: cU.f,
+         "person-military-pointing": zU.f,
+ ... (6 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1145` → after: `L701-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L701-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L701-L707) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1145)

```diff
-       Ty = 0,
+       kU = new Map(Object.entries(IU).map((UU => {
+         let [uU, FU] = UU;
+         return [uU, (0, rU.c)(FU)]
+       })));
+     let BU = !1;
+     const MU = new Set;
+     const XU = 397,
```

#### 57. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1147-L1219` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L709-L714) · [Before (L1147-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1147-L1219)

```diff
-       Py = 2,
-       py = "bloxdSpSky",
-       my = "bloxdSpScatter",
-       Cy = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];
- 
-     function wy(UU, oU) {
-       const yU = `${No.j}.lit != 0u`,
-         qU = {
-           ...oU,
-           luminance: `${UU}.exposure`,
-           turbidity: `${UU}.turbidity`,
-           rayleigh: `${UU}.rayleigh`,
-           yCameraOffset: `${UU}.zenithOffset.y`,
-           fogColour: `${UU}.fogColour`,
-           sunOpacity: `${UU}.sunOpacity`,
-           moonOpacity: `${UU}.moonOpacity`,
- ... (57 more removed lines; see GitHub link above)
+       fU = {
+         translate: UU => [UU],
+         keyBindingText: UU => UU,
+         socialBadge: () => null,
+         hiddenNames: {},
+         loadsFontRest: !1
```

#### 58. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1221-L1337` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L716) · [Before (L1221-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1221-L1337)

```diff
-       kU();
-       for (const MU of UU.split("\n")) {
-         const UU = ry.exec(MU);
-         if (!UU) {
-           DU() && qU.push(VU ? Oy(MU, VU, yU) : MU);
-           continue
-         }
-         const oU = UU[1],
-           ZU = UU[2].trim();
-         if ("ifdef" === oU || "ifndef" === oU || "if" === oU) {
-           const UU = DU(),
-             qU = "if" === oU ? Jy(ZU, yU) : yU.has(ZU) === ("ifdef" === oU);
-           RU.push({
-             active: UU && qU,
-             parentActive: UU,
-             taken: qU
- ... (101 more removed lines; see GitHub link above)
+     let lU = null,
```

#### 59. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1339-L1353` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L718) · [Before (L1339-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1339-L1353)

```diff
-       zy = 1,
-       vy = 2,
-       ty = 3,
-       gy = 64,
-       Ly = 512,
-       Iy = 4 * xy,
-       By = 1536,
-       jy = Iy + xy * By,
-       Sy = 1073741824,
-       dy = jy + 1;
- 
-     function uy(UU, oU) {
-       const yU = UU % oU;
-       return yU < 0 ? yU + oU : yU
-     }
+       TU = "none";
```

#### 60. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1355-L1365` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L720-L721) · [Before (L1355-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1355-L1365)

```diff
-     function Xy(UU, oU, yU) {
-       return qU = uy(UU, by[0]), RU = uy(oU, by[1]), DU = uy(yU, by[2]), qU + by[0] * (RU + by[1] * DU);
-       var qU, RU, DU
-     }
- 
-     function Ey(UU, oU, yU) {
-       return UU + 8 * (oU + 8 * yU)
-     }
- 
-     function Wy(UU, oU, yU) {
-       return UU + 4 * (oU + 4 * yU)
+     function HU() {
+       return OU
```

#### 61. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1367-L1371` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L723) · [Before (L1367-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1367-L1371)

```diff
-     const cy = 65535,
-       iy = 0,
-       fy = 1,
-       Uq = 2,
-       oq = 3;
+     const mU = new Set;
```

#### 62. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1374` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L726-L728) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1374)

```diff
-       return Math.ceil(UU * UU / 32)
+       return mU.add(UU), () => {
+         mU.delete(UU)
+       }
```

#### 63. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1390-L1404` → after: `L731-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L731-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L731-L761) · [Before (L1390-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1390-L1404)

```diff
-     function Cq(UU, oU, yU, qU) {
-       ! function(UU, oU, yU) {
-         const [qU, RU, DU] = [UU[0], UU[1], UU[2]];
-         let VU, kU, MU;
-         Math.abs(RU) < .99 ? (VU = DU, kU = 0, MU = -qU) : (VU = -RU, kU = qU, MU = 0);
-         const ZU = Math.hypot(VU, kU, MU);
-         oU[0] = VU / ZU, oU[1] = kU / ZU, oU[2] = MU / ZU, yU[0] = RU * oU[2] - DU * oU[1], yU[1] = DU * oU[0] - qU * oU[2], yU[2] = qU * oU[1] - RU * oU[0]
-       }(qU, pq, mq);
-       const RU = 1 / 32;
-       for (const [DU, VU] of [
-           [0, pq],
-           [4, mq]
-         ]) {
-         for (let yU = 0; yU < 3; yU++) UU[oU + DU + yU] = VU[yU] * RU;
-         UU[oU + DU + 3] = -(VU[0] * yU[0] + VU[1] * yU[1] + VU[2] * yU[2]) * RU
+     function YU() {
+       OU++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (PU.clear(), hU.clear(), EU = !1, TU = "all") : "none" === TU && (TU = "notBoards");
+       for (const UU of mU) UU()
+     }(0, WU.p)((() => {
+       YU(!1)
+     })), (0, NU.r)((() => {
+       (function() {
+         const UU = BU;
+         return BU = !1, UU
+       })() && YU(!1)
+     }));
+     const VU = new class {
+       constructor(UU) {
+         this.loaded = UU, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
+       }
+       load() {
+ ... (15 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1406-L1409` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L763-L764) · [Before (L1406-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1406-L1409)

```diff
-     }
-     class wq {
-       constructor() {
-         this.words = new Uint32Array(hq), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt  … [truncated]
+       land(UU) {
+         this.landed.add(UU), this.loaded(UU)
```

#### 65. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1411-L1417` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L766-L767) · [Before (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1411-L1417)

```diff
-       OT(UU, oU) {
-         this.parts = 0, this.refs = 0, this.view = UU, this.viewAt = oU;
-         const yU = UU[oU + 1] * UU[oU + 6] - UU[oU + 2] * UU[oU + 5],
-           qU = UU[oU + 2] * UU[oU + 4] - UU[oU] * UU[oU + 6],
-           RU = UU[oU] * UU[oU + 5] - UU[oU + 1] * UU[oU + 4],
-           DU = Math.hypot(yU, qU, RU) || 1;
-         this.light[0] = yU / DU, this.light[1] = qU / DU, this.light[2] = RU / DU
+       drawsWithout(UU, uU) {
+         return !this.landed.has(UU) && ("latin" === UU || iU.test(uU) || uU.includes("\\u"))
```

#### 66. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1419-L1488` → after: `L769-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L769-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L769-L771) · [Before (L1419-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1419-L1488)

```diff
-       add(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this.parts >= Mq || ! function(UU, oU, yU) {
-             const qU = UU[oU],
-               RU = UU[oU + 1],
-               DU = UU[oU + 2],
-               VU = UU[oU + 3],
-               kU = UU[oU + 4],
-               MU = UU[oU + 5],
-               ZU = UU[oU + 6],
-               nU = UU[oU + 7],
-               TU = UU[oU + 8],
-               hU = UU[oU + 9],
-               PU = UU[oU + 10],
-               pU = UU[oU + 11],
-               mU = UU[oU + 12],
- ... (54 more removed lines; see GitHub link above)
+       loadRest() {
+         var UU;
+         this.restWanted || (this.restWanted = !0, null === (UU = this.rest) || void 0 === UU || UU.load())
```

#### 67. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1490-L1528` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L773-L776) · [Before (L1490-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1490-L1528)

```diff
-       finish() {
-         const UU = kq,
-           {
-             counts: oU,
-             rects: yU,
-             words: qU
-           } = this;
-         oU.fill(0);
-         let RU = 0,
-           DU = 0;
-         for (; DU < this.parts; DU++) {
-           const qU = 4 * DU,
-             VU = (yU[qU + 2] - yU[qU] + 1) * (yU[qU + 3] - yU[qU + 1] + 1);
-           if (RU + VU > 65536) break;
-           RU += VU;
-           for (let RU = yU[qU + 1]; RU <= yU[qU + 3]; RU++)
- ... (23 more removed lines; see GitHub link above)
+       async untilLoadedFor(UU) {
+         await this.load(), this.loadFor(UU), await document.fonts.load(`16px '${eU}'`, UU).catch((uU => {
+           console.warn("[bloxd-wasm-client] the text font did not load for", UU, uU)
+         }))
```

#### 68. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1530-L1578` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L778-L779) · [Before (L1530-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1530-L1578)

```diff
-     }
- 
-     function Kq(UU) {
-       return Math.min(127, Math.max(0, Math.floor((.5 * UU + .5) * kq)))
-     }
- 
-     function Fq(UU, oU, yU, qU, RU) {
-       for (let DU = 0; DU < 4; DU++)
-         for (let VU = 0; VU < 4; VU++) RU[4 * DU + VU] = UU[oU + 4 * DU] * yU[qU + VU] + UU[oU + 4 * DU + 1] * yU[qU + 4 + VU] + UU[oU + 4 * DU + 2] * yU[qU + 8 + VU] + UU[oU + 4 * DU + 3] * yU[qU + 12 + VU]
-     }
- 
-     function eq(UU, oU, yU, qU, RU) {
-       const DU = UU[0] - oU,
-         VU = UU[1] - yU,
-         kU = UU[2] - qU,
-         MU = UU[3] - oU,
- ... (33 more removed lines; see GitHub link above)
+       loadFor(UU) {
+         !this.restWanted && iU.test(UU) && this.loadRest()
```

#### 69. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1580-L1584` → after: `L781-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L781-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L781-L785) · [Before (L1580-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1580-L1584)

```diff
-       return !0
-     }
-     const lq = new Float32Array(1);
-     new Uint32Array(lq.buffer);
-     var sq = yU(41771);
+     }((UU => {
+       YU(function(UU) {
+         return PU.has(UU)
+       }(UU))
+     }));
```

#### 70. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1587-L1588` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L788) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1587-L1588)

```diff
-       const [oU, yU, qU] = sq.q;
-       return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${UU.group}) @binding(${UU.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeT … [truncated]
+       Object.assign(fU, UU), fU.loadsFontRest && VU.loadRest(), YU(!1)
```

#### 71. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1592-L1607` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L792) · [Before (L1592-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1592-L1607)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [RU, DU, VU] = by, [kU, MU, ZU] = Hy, nU = Math.log2(Ay), TU = qU ? "var<private> bloxdSpCrossed: bool;\n" : "", hU = qU ? "\t\t\tbloxdSpCrossed = true;\n" : "";
-       return `@group(${UU.group}) @binding(${UU.MP}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${UU.group}) @binding(${UU.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${yU?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${TU}struct BloxdSpBoxE … [truncated]
-     }
-     const Oq = {
-       group: 0,
-       uniform: 0,
-       MP: 1,
-       special: 2,
-       work: 3,
-       volume: 4
-     };
- 
-     function Jq() {
+       if (UU === lU) return;
```

#### 72. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1609-L1644` → after: `L794-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L794-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L794-L802) · [Before (L1609-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1609-L1644)

```diff
-       return `${rq(UU)}${aq(UU,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${sq.c}>,\n}\n@group(${UU.group}) @binding(${UU.work}) var<uniform> bloxd … [truncated]
-     }
-     const Gq = 2;
-     const Yq = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";
- 
-     function Qq(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const qU = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${oU.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         RU = "trace" === yU || "lit" === yU,
-         DU = "maskEdge" === yU ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         VU = RU ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${oU.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         kU = UU.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${RU?function(){const[UU,oU,yU]=sq.q;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         MU = UU.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${oU.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${oU.renderOffset} … [truncated]
-       return `${qU}${kU}${MU}`
-     }
-     const Aq = "bloxdSpOwnTexture";
- ... (20 more removed lines; see GitHub link above)
+       lU = UU,
+         function(UU) {
+           if (EU) return !0;
+           const uU = UU.flatMap((UU => null === UU ? [] : [(0, xU.yc)(UU)]));
+           for (const FU of hU)
+             for (const UU of uU)
+               if (FU.includes(UU)) return !0;
+           return !1
+         }([uU, UU]) && YU()
```

#### 73. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1648-L1652` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L806-L807) · [Before (L1648-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1648-L1652)

```diff
-       return UU.sunShadow || UU.airShadow
-     }
- 
-     function Lq(UU, oU) {
-       return oU && gq(UU)
+       if ("none" === TU || null === UU) return;
+       UU(XU, "all" === TU ? 0 : RU, new Uint8Array(0)) && (TU = "none")
```

#### 74. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1654-L1657` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L809-L810) · [Before (L1654-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1654-L1657)

```diff
-     const Iq = {
-       group: No.e,
-       ...No.y
-     };
+     const Fu = new Map,
+       tu = new Map;
```

#### 75. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1659-L1676` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L812) · [Before (L1659-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1659-L1676)

```diff
-     function Bq(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       if (!gq(UU)) return "";
-       if (oU) {
-         const oU = Iq,
-           RU = "trace" === yU || "lit" === yU;
-         let DU = "";
-         UU.sunShadow && (DU = RU ? `${aq(oU,!0,"lit"===yU)}${qU=oU,`@group(${qU.group}) @binding(${qU.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${qU.group}) @binding(${qU.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
-           const qU = `@group(${UU}) @binding(${oU}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
-           return yU ? `${qU}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Yq}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
-         }(oU.group, No.B, "maskEdge" === yU));
-         const VU = {
-           shadowDirection: `${No.j}.shadowDirection`,
-           renderOffset: `${No.j}.renderOffset`,
-           eyePosition: `${No.j}.eyePosition`
-         };
- ... (2 more removed lines; see GitHub link above)
+     function au(UU, uU, FU) {
```

#### 76. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1678-L1679` → after: `L814-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L814-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L814-L851) · [Before (L1678-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1678-L1679)

```diff
-       return `${UU.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${UU.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
-     }
+       const aU = FU ? `${UU}#${FU.join(",")}` : UU,
+         gU = Fu.get(aU);
+       if (gU) return gU.image;
+       const pU = {
+         image: null !== (tU = tu.get(aU)) && void 0 !== tU ? tU : null
+       };
+       return Fu.set(aU, pU), uU().then((async UU => {
+         if (null === UU) return null;
+         const uU = new Image;
+         uU.crossOrigin = "anonymous", uU.src = UU, await uU.decode();
+         const tU = await createImageBitmap(uU);
+         if (!FU) return tU;
+         try {
+           return function(UU, uU) {
+             let [FU, tU, aU] = uU;
+             const gU = (0, dU.d)(UU.width, UU.height),
+ ... (22 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1681-L1690` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L853-L854) · [Before (L1681-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1681-L1690)

```diff
-     function jq(UU, oU, yU, qU) {
-       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
-       if (!oU) return "";
-       const DU = (VU = "fragmentInputs.vPositionW", kU = UU.sunShadow ? {
-         normal: yU,
-         flags: qU
-       } : null, `\n\tbloxdSpShadowPosition = ${VU};\n${kU?`\tbloxdSpShadowNormal = normalize(${kU.normal});\n\tbloxdSpShadowEmissive = (${kU.flags} & ${Ho.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${kU.flags} & ${Ho.i}u) != 0u;\n`:""}`);
-       var VU, kU;
-       return UU.sunShadow && ("mask" === RU || "maskEdge" === RU) ? `${DU}${MU="fragmentInputs.position",ZU="maskEdge"===RU,`\n\tbloxdSpShadowPixel = vec2i(${MU}.xy);\n${ZU?`\tbloxdSpShadowZ = ${MU}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${MU}.z), dpdy(${MU}.z));\n`:""}`}` : DU;
-       var MU, ZU
+     function nu() {
+       (0, yU.e)().catch((() => {}))
```

#### 78. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1698-L1699` → after: `L858-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L858-L861) · [Before (L1698-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1698-L1699)

```diff
-       const oU = "vertexOutputs.vPackTexture";
-       return `\t${oU} = ${dq}[min(u32(${UU}), arrayLength(&${dq}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${oU} |= select(0u, 0x80000000u, (${oU} & 0xffffu) == u32(${UU}) + 1u);\n`:""}`
+       return gu.has(UU) ? au(`icon:${UU}`, (async () => {
+         var uU, FU;
+         return null !== (uU = null === (FU = (0, KU.i)()) || void 0 === FU ? void 0 : FU.textureUrl(UU)) && void 0 !== uU ? uU : (await (0, yU.d)()).ingameIconUrl(UU)
+       })) : null
```

#### 79. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1701-L8706` → after: `L863-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L863-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L863-L871) · [Before (L1701-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L1701-L8706)

```diff
- 
-     function Wq(UU) {
-       return void 0 !== UU.uv
-     }
- 
-     function cq(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const yU = function(UU) {
-         if (!UU) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
-         if (Wq(UU)) return function(UU) {
-           const {
-             texture: oU,
-             cells: yU,
-             layers: qU
-           } = UU, RU = `textureDimensions(${oU}, bloxdSpLevel)`, DU = yU ? `max(vec2u(vec2f(${RU}) / ${yU}), vec2u(1u))` : RU, VU = yU ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${DU};\n\tlet bloxdSpIndex = u3 … [truncated]
-           let kU;
- ... (6990 more removed lines; see GitHub link above)
+     let du = "unasked";
+     const Au = {
+       get canSeeRealPlayerNames() {
+         return AU.featureFlags.canSeeRealPlayerNames
+       },
+       get canSeePlayerWrittenText() {
+         return AU.featureFlags.canSeePlayerWrittenText
+       },
+       get localPlayerDbId() {
```

#### 80. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9205-L9747` → after: `L874-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L874-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L874-L877) · [Before (L9205-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L9205-L9747)

```diff
-       dimension: "3d",
-       format: "rgba8unorm",
-       usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
-     }), this.volumeView = this.volume.createView({
-       label: "sun-shadow-volume"
-     }), this.volumeSampler = UU.createSampler({
-       label: "sun-shadow-volume",
-       magFilter: "linear",
-       minFilter: "linear",
-       addressModeU: "repeat",
-       addressModeV: "repeat",
-       addressModeW: "repeat"
-     }), this.work = UU.createBuffer({
-       label: "sun-shadow-volume-work",
-       size: sq.p,
-       usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
- ... (527 more removed lines; see GitHub link above)
+       shownPlayerName: UU => (0, oU.g)(UU, fU.hiddenNames),
+       translate: (UU, uU) => {
+         const FU = "object" === typeof uU && null !== uU ? uU : void 0;
+         return fU.translate(UU, (0, oU.j)(FU, fU.hiddenNames))
```

#### 81. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9749-L9758` → after: `L879-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L879-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L879-L901) · [Before (L9749-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L9749-L9758)

```diff
-       fragment: Ko({
-         module: this.module,
-         entryPoint: "mainFragment",
-         constants: {
-           MULTIPLY_PASS: DU ? 1 : 0
-         }
-       }, RU, Do((0, dU.i)(UU))),
-       primitive: {
-         topology: "triangle-strip",
-         cullMode: "none"
+       keyBindingText: UU => fU.keyBindingText(UU),
+       socialBadge: UU => fU.socialBadge(UU, fU.hiddenNames),
+       iconImage: function(UU) {
+         if (gu.has(UU)) return Nu(UU);
+         if ("unasked" === du && (du = "loading", (0, nU.g)().then((() => {
+             du = "in", YU(!1)
+           }), (UU => {
+             du = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", UU)
+           }))), "in" !== du) return null;
+         const uU = (0, pU.c)(UU),
+           FU = void 0 === uU ? void 0 : (0, gU.itemTypeNameOf)(uU);
+         if ("Gun" === FU) return null;
+         const tU = (0, nU.d)(UU),
+           NU = void 0 !== FU && pu.has(FU);
+         if (NU && void 0 === tU) return null;
+         const dU = void 0 !== uU && "GrayscaleArmour" === (0, gU.itemTypeOf)(uU) || Object.hasOwn(aU.b, UU),
+ ... (7 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9760-L9903` → after: `L903-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L903-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L903-L910) · [Before (L9760-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L9760-L9903)

```diff
-       depthStencil: RU._depthStencilFormat ? {
-         format: RU._depthStencilFormat,
-         depthCompare: VU,
-         depthWriteEnabled: !1
-       } : void 0,
-       multisample: {
-         count: RU._sampleCount
-       }
-     }).then((oU => {
-       yU.set(UU, oU)
-     }), (oU => {
-       yU.set(UU, !1), console.error("Lite particle pipeline failed", oU), no(kU, "particles", `blend-${UU}`, oU)
-     })), null
-   }
-   allocateFrameIndex() {
-     const UU = this.freeFrameIndices.pop();
- ... (128 more removed lines; see GitHub link above)
+       effectImage: Nu,
+       rankIcon: function(UU) {
+         const uU = kU.get(UU);
+         if (uU) return uU;
+         const FU = (0, NU.d)(UU, (0, NU.i)(UU));
+         if (!FU) return (0, NU.h)("brands") && (0, NU.h)("solid") ? MU.has(UU) || (MU.add(UU), console.warn(`[bloxd-wasm-client] unknown rank icon "${UU}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : BU = !0, null;
+         const tU = (0, rU.c)(FU);
+         return kU.set(UU, tU), tU
```

#### 83. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9905-L9939` → after: `L912-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L912-L913) · [Before (L9905-L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L9905-L9939)

```diff
-       loaded: UU => HU(UU) ? RU.textureLoaded(UU) : null,
-       canvasUpdated: (UU, oU, yU) => {
-         HU(UU) && RU.canvasUpdated(UU, oU, yU)
-       }
-     }), this.SyU = DU.SyU, this.modelMeshes = DU.modelMeshes
-   }
-   get gpuDevice() {
-     return this.device
-   }
-   get deviceLost() {
-     return this.refusals.deviceLost
-   }
-   get terrain() {
-     return this.liteTerrain
-   }
-   install(UU) {
- ... (19 more removed lines; see GitHub link above)
+       glyphsShown: UU => {
+         VU.loadFor(UU)
```

#### 84. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9941-L10119` → after: `L915-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L915-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/269.js#L915-L919) · [Before (L9941-L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/269.js#L9941-L10119)

```diff
-       kU = await fn(this.canvas, this.options, VU, DU),
-       MU = eo(kU),
-       ZU = UT(MU);
-     try {
-       this.resources.rebind(kU, MU), this.particles.rebind(MU), this.SyU.dropSteady();
-       const UU = {
-           resources: this.resources,
-           particles: this.particles,
-           SyU: this.SyU,
-           modelMeshes: this.modelMeshes
-         },
-         oU = await oT(kU, MU, this.options, UU),
-         yU = ZU();
-       if (null !== yU) throw new Error(`WebGPU device lost while Lite was rebuilding (${yU.reason}): ${yU.message}`);
-       const {
-         r: qU,
- ... (163 more removed lines; see GitHub link above)
+       boardDrawn: (UU, uU) => {
+         ! function(UU, uU, FU) {
+           for (const tU of GU) FU.drawsWithout(tU, UU) && PU.add(tU);
+           !uU || EU || hU.has(UU) || (hU.add(UU), hU.size > 64 && (hU.clear(), EU = !0))
+         }(UU, uU, VU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L4-L7)

```diff
-   39029: (UU, oU, yU) => {
-     function qU(UU) {
-       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
-     }
+   56688: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L10-L11` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L7) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L10-L11)

```diff
-       e: () => MU,
-       g: () => nU,
+       f: () => nU,
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L13-L44` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L9-L24) · [Before (L13-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L13-L44)

```diff
-       l: () => VU,
-       o: () => ZU,
-       p: () => qU,
-       s: () => DU
-     });
-     const RU = "https://discord.gg/playbloxd";
- 
-     function DU(UU, oU) {
-       return "download" === UU ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (16 more removed lines; see GitHub link above)
+       k: () => dU
+     });
+     var tU = FU(40512),
+       aU = FU(42080),
+       gU = FU(42078);
+ 
+     function pU(UU, uU, FU, tU) {
+       const aU = gU.w;
+       uU.fill(0), UU.gravity.toArray(uU, aU.gravity), UU.colorDead.toArray(uU, aU.colorDead), FU[aU.ramp] = UU.useRampGradients ? 1 : 0;
+       const pU = UU.getColorGradients(),
+         nU = WU(UU, pU, "colour", tU);
+       FU[aU.colorCount] = nU;
+       for (let gU = 0; gU < nU; gU++) {
+         var NU;
+         const UU = pU[KU(pU, gU)];
+         uU[aU.colorPositions + gU] = UU.gradient, UU.color1.toArray(uU, aU.color1 + 4 * gU), (null !== (NU = UU.color2) && void 0 !== NU ? NU : UU.color1).toArray(uU, aU.color2 + 4 * gU)
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L48` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L36) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L48)

```diff
-     function VU(UU, oU) {
+     function nU() {
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L50-L51` → after: `L38-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L38-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L38-L252) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L50-L51)

```diff
-         ...DU(UU, oU),
-         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
+         key: [],
+         texels: new Uint8Array(4 * gU.k)
+       }
+     }
+     const NU = [];
+ 
+     function dU(UU, uU) {
+       return AU(UU, NU), !bU(NU, uU.key) && (uU.key.length = 0, uU.key.push(...NU), uU.key.length > 0 && function(UU, uU) {
+         for (let FU = 0; FU < gU.k; FU++) aU.m.GetCurrentGradient(FU / gU.k, UU, ((UU, uU, FU) => {
+           tU.Color3.LerpToRef(UU.color, uU.color, FU, oU)
+         })), uU[4 * FU] = 255 * oU.r, uU[4 * FU + 1] = 255 * oU.g, uU[4 * FU + 2] = 255 * oU.b, uU[4 * FU + 3] = 255
+       }(UU.getRampGradients(), uU.texels), !0)
+     }
+ 
+     function AU(UU, uU) {
+       uU.length = 0;
+ ... (199 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L56-L63` → after: `L258-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L258-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L258-L522) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L56-L63)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       return JU.has(UU)
+     }
+ 
+     function ZU(UU) {
+       JU.add(UU)
+     }
+     const jU = {
+       create: (UU, uU) => ((0, iU.n)(UU, new zU(UU.name, uU)), EU.d.defines()),
+       write: () => {},
+       addFeature: (UU, uU) => {
+         const FU = UU.mirror;
+         uU.feature === PU.f && uU.state.dirLightCount > 0 && (UU.disableLighting = !0, (0, hU.hb)(UU)), "BLOXD_LIGHTING" in uU.defines && (0, vU.f)(FU), uU.feature === GU.j && ((0, CU.n)(uU.state, cU), function(UU, uU) {
+           const FU = UU.vY().uL();
+           setTimeout((() => {
+             FU.atlasArrays(uU.sources).then((FU => {
+               (0, CU.e)(UU, uU, FU.map((UU => ({
+ ... (249 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L69-L73` → after: `L602-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L602-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L602-L782) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L69-L73)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: oU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: UU.code
+         srcFactor: Fu.get(FU),
+         dstFactor: Fu.get(tU),
+         operation: aU
+       }
+     }
+     let pu = null;
+ 
+     function nu(UU) {
+       pu = UU
+     }
+     const Nu = new WeakSet;
+ 
+     function du(UU) {
+       return Nu.has(UU)
+     }
+ 
+ ... (165 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L75-L77` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L784-L787) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L75-L77)

```diff
-         discordLink: oU,
-         confirm: "general:reload",
-         cancel: "general:back"
+         targets: [{
+           format: pU,
+           writeMask: nU
+         }]
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L81` → after: `L791-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L791-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L791-L954) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L81)

```diff
-     function ZU() {
+     function Cu(UU, uU) {
+       UU._renderables.push(uU)
+     }
+ 
+     function vu(UU) {
+       return UU._device
+     }
+ 
+     function iu(UU) {
+       var uU, FU;
+       return null !== (uU = null === (FU = UU._frameGraph) || void 0 === FU ? void 0 : FU._tasks) && void 0 !== uU ? uU : []
+     }
+ 
+     function su(UU) {
+       return UU._currentEncoder
+     }
+ ... (148 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L83-L89` → after: `L956-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L956-L961) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L83-L89)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+         position: uU,
+         exposure: `${UU}.exposure`,
+         turbidity: `${UU}.turbidity`,
+         rayleigh: `${UU}.rayleigh`,
+         zenithOffset: `${UU}.zenithOffset`,
+         tint: FU
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L95-L99` → after: `L1050-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1050-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L1050-L1269) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L95-L99)

```diff
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: yU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: UU.reason
+         slots: FU,
+         floats: Math.max(4, 4 * Math.ceil(tU / 4)),
+         wgsl: `${gU.join("\n")}\nstruct ${UU} {\n${aU.join("\n")}\n}\n`,
+         stridedArrays: pU
+       }
+     }
+     const aF = [{
+         name: "fogColour",
+         type: "vec3"
+       }, {
+         name: "sunOpacity",
+         type: "float"
+       }, {
+         name: "skyLightColour",
+         type: "vec3"
+       }, {
+ ... (204 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L101-L103` → after: `L1271-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1271-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/270.js#L1271-L1488) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/270.js#L101-L103)

```diff
-         discordLink: null === UU.name,
-         confirm: oU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+         NU = () => {
+           const UU = pU();
+           if ("!" === UU) return !NU();
+           if ("(" === UU) {
+             const UU = AU();
+             return pU(), UU
+           }
+           if ("defined" === UU) {
+             const UU = "(" === gU();
+             UU && pU();
+             const FU = pU();
+             return UU && pU(), uU.has(FU)
+           }
+           const FU = gU();
+           if ("==" === FU || "!=" === FU || ">" === FU || "<" === FU || ">=" === FU || "<=" === FU) {
+             pU();
+ ... (202 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L4-L6)

```diff
-   39047: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       CreateCustomLobby: () => QU
+   39446: (UU, uU, FU) => {
+     function tU(UU) {
+       return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
+     }
+     FU.d(uU, {
+       b: () => aU,
+       d: () => NU,
+       e: () => AU,
+       g: () => nU,
+       k: () => pU,
+       n: () => dU,
+       q: () => tU,
+       t: () => gU
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L34` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L18) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L8-L34)

```diff
-     yU(39050);
-     var qU = yU(5995),
-       RU = yU(68),
-       DU = yU(2028),
-       VU = yU(1350),
-       kU = yU.n(VU),
-       MU = yU(4961),
-       ZU = yU(1377),
-       nU = yU(1449),
-       TU = yU(5962),
-       hU = yU(1799),
-       PU = yU(39056),
-       pU = yU(1440),
-       mU = yU(1683),
-       CU = yU(1870),
-       wU = yU(21),
- ... (11 more removed lines; see GitHub link above)
+     const aU = "https://discord.gg/playbloxd";
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L36-L81` → after: `L20-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L20-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L20-L46) · [Before (L36-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L36-L81)

```diff
-     function QU(UU) {
-       var oU, yU, VU, QU;
-       let {
-         gameNameWithVariation: AU,
-         close: HU,
-         initialDefaultGamemode: bU
-       } = UU;
-       const {
-         t: xU
-       } = (0, pU.J)(), NU = (0, CU.useNavigatePreserveSearch)(), [zU, vU] = (0, RU.useState)("Enter"), [tU, gU] = (0, RU.useState)(""), LU = RU.useRef(null), IU = null === (oU = lU.c[AU]) || void 0 === oU ? void 0 : oU.showWorldsInsteadOfCustomLobbies, BU = IU ? 1 : null === (yU  … [truncated]
-       bU || (bU = "classic_creative" === AU || "classic_creativeFlat" === AU ? "creative" : "classic" === AU ? "peaceful" : "survival");
-       const dU = {
-         baseOptions: {
-           gameNameWithVariation: IU ? "classic" : AU,
-           name: "",
-           visibility: "unlisted"
- ... (30 more removed lines; see GitHub link above)
+     function gU(UU, uU) {
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${uU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L83-L90` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L48-L51) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L83-L90)

```diff
-       function cU(UU, oU) {
-         XU({
-           ...uU,
-           baseOptions: {
-             ...uU.baseOptions,
-             [UU]: oU
-           }
-         })
+     function pU(UU, uU) {
+       return {
+         ...gU(UU, uU),
+         help: uU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L557-L595` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L56-L64) · [Before (L557-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L557-L595)

```diff
-       let {
-         ownedSchematics: oU,
-         currentWorldSchematicId: yU,
-         onClose: RU
-       } = UU;
-       const {
-         t: VU
-       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
-       return (0, ZU.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === kU && (0, ZU.jsxs)(ZU.Fragment, {
-           children: [(0, ZU.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: VU("worldBuilder:schematicList")
-           }), (0, ZU.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (23 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L598-L663` → after: `L67-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L67-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L67-L78) · [Before (L598-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L598-L663)

```diff
-     function hU(UU) {
-       let {
-         ownedSchematics: oU,
-         currentWorldSchematicId: yU,
-         onClose: qU
-       } = UU;
-       RU.NotificationProvider.showCustomPopup({
-         body: UU => (0, ZU.jsx)(TU, {
-           ownedSchematics: oU,
-           currentWorldSchematicId: yU,
-           onClose: UU
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: qU,
-         unlockPointerKey: "schematicListPopup"
-       })
- ... (50 more removed lines; see GitHub link above)
+     function NU(UU, uU) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: uU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: uU,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L666-L702` → after: `L81-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L81-L90) · [Before (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L666-L702)

```diff
-     function nU(UU) {
-       let {
-         mapTypes: oU,
-         value: yU,
-         onChange: qU,
-         showAll: ZU,
-         disabled: nU = !1,
-         children: TU
-       } = UU;
-       const {
-         t: hU
-       } = (0, kU.J)();
-       return (0, MU.jsxs)("div", {
-         className: RU()("BloxdForm MapTypeForm", {
-           BasicOptions: !ZU
-         }),
- ... (21 more removed lines; see GitHub link above)
+     function dU() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L704-L705` → after: `L92-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L92-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/271.js#L92-L106) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/271.js#L704-L705)

```diff
-   },
-   39050: () => {}
+ 
+     function AU(UU, uU, FU) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: FU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: UU.reason
+         },
+         discordLink: null === UU.name,
+         confirm: uU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L4-L478) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   39056: (UU, oU, yU) => {
+   39460: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       CreateCustomLobby: () => zU
+     });
+     FU(39465);
+     var tU = FU(6136),
+       aU = FU(55),
+       gU = FU(2075),
+       pU = FU(1331),
+       nU = FU.n(pU),
+       NU = FU(5100),
+       dU = FU(1345),
+       AU = FU(1437),
+       oU = FU(6102),
+       WU = FU(1796),
+       KU = FU(39473),
+ ... (459 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L7` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L480) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L6-L7)

```diff
-       d: () => nU,
-       e: () => hU
+       d: () => NU
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L9-L14` → after: `L482-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L482-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L482-L516) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L9-L14)

```diff
-     var qU = yU(68),
-       RU = yU(1687),
-       DU = yU(1440),
-       VU = yU(1812),
-       kU = yU(5395),
-       MU = yU(6397),
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(55),
+       pU = FU(6094),
+       nU = FU(1548);
+ 
+     function NU(UU) {
+       let {
+         locked: uU,
+         children: FU
+       } = UU;
+       const tU = (0, gU.useRef)(null),
+         NU = (0, pU.f)(tU, "y");
+       return (0, nU.jsx)("div", {
+         ref: tU,
+         className: aU()("CreateCustomLobbyBody", {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L27` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L529) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L27)

```diff
-       } = (0, DU.J)();
+       } = (0, gU.C)();
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L30` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L532) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L30)

```diff
-         children: [oU && (0, ZU.jsx)(VU.b, {}), !oU && 0 === yU.length && (0, ZU.jsx)("div", {
+         children: [uU && (0, dU.jsx)(pU.d, {}), !uU && 0 === FU.length && (0, dU.jsx)("div", {
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L33` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L535) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L33)

```diff
-         }), !oU && yU.map((UU => (0, ZU.jsx)(kU.d, {
+         }), !uU && FU.map((UU => (0, dU.jsx)(nU.f, {
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L62` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L564) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L62)

```diff
-       } = (0, DU.J)(), [kU, TU] = (0, qU.useState)(null);
+       } = (0, gU.C)(), [nU, oU] = (0, tU.useState)(null);
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L83` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L585) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L83)

```diff
-         }), null !== kU && (0, ZU.jsx)(MU.k, {
+         }), null !== nU && (0, dU.jsx)(NU.g, {
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L114-L116` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L616-L619) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L114-L116)

```diff
-   55942: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       runClientGameMessage: () => QU
+   39480: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+       e: () => AU
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L118-L123` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L621-L622) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L118-L123)

```diff
-     var qU = yU(2861),
-       RU = yU(2895),
-       DU = yU(1667),
-       VU = yU(39056),
-       kU = yU(6440),
-       MU = yU(1350),
+     FU(55);
+     var tU = FU(1331),
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L125-L130` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L624-L626) · [Before (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L125-L130)

```diff
-       nU = yU(68),
-       TU = yU(1687),
-       hU = yU(1799),
-       PU = yU(411),
-       pU = yU(1440),
-       mU = yU(1721),
+       gU = FU(6136),
+       pU = FU(371),
+       nU = FU(1424),
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L135` → after: `L631-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L631-L634) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L135)

```diff
-         onFilePicked: oU
+         value: uU,
+         onChange: FU,
+         showAll: tU,
+         disabled: dU = !1
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L139-L148` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L638) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L139-L148)

```diff
-       } = (0, pU.J)(), [qU, RU] = (0, nU.useState)(null), {
-         getRootProps: DU,
-         getInputProps: VU,
-         isDragActive: MU
-       } = (0, kU.e)({
-         onDrop: UU => {
-           UU.length > 0 && RU(UU[0])
-         },
-         useFsAccessApi: !1
-       }), TU = qU && qU.size > 1024 * PU.Jd;
+       } = (0, nU.C)();
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L150-L192` → after: `L640-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L640-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L640-L661) · [Before (L150-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L150-L192)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, CU.jsxs)("div", {
-           ...DU({
-             className: ZU()("SchematicUpload", {
-               ActiveDrag: MU
-             })
-           }),
-           children: [(0, CU.jsx)("input", {
-             ...VU({
-               accept: ".bloxdschem"
-             })
-           }), !MU && qU ? (0, CU.jsxs)(CU.Fragment, {
-             children: [(0, CU.jsx)("div", {
-               className: ZU()("SchematicUploadIcon", "Active", {
-                 TooBig: TU
-               }),
- ... (27 more removed lines; see GitHub link above)
+         className: aU()("BloxdForm GamemodeForm", {
+           BasicOptions: !tU
+         }),
+         children: [(0, NU.jsx)("div", {
+           className: "SectionTitle",
+           children: AU("classic:defaultGamemode")
+         }), (0, NU.jsx)("div", {
+           className: "SectionBody",
+           children: gU.G.map((UU => tU || (0, gU.A)(UU) ? (0, NU.jsx)("button", {
+             type: "button",
+             className: aU()("WorldGamemode", {
+               Selected: uU === UU
+             }),
+             disabled: dU,
+             onClick: () => {
+               FU(UU)
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L199-L202` → after: `L668-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L668-L673) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L199-L202)

```diff
-         ownedSchematics: oU,
-         onClose: yU,
-         onChosenPreset: qU,
-         onChosenFile: RU
+         mapTypes: uU,
+         value: FU,
+         onChange: tU,
+         showAll: dU,
+         disabled: AU = !1,
+         children: oU
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L206-L213` → after: `L677-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L677-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L677-L684) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L206-L213)

```diff
-       } = (0, pU.J)();
-       return (0, CU.jsxs)(CU.Fragment, {
-         children: [(0, CU.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: DU("worldBuilder:loadSchematic")
-         }), (0, CU.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: DU("worldBuilder:chooseOneOfYourSchematics")
+       } = (0, nU.C)();
+       return (0, NU.jsxs)("div", {
+         className: aU()("BloxdForm MapTypeForm", {
+           BasicOptions: !dU
+         }),
+         children: [(0, NU.jsx)("div", {
+           className: "SectionTitle",
+           children: WU("customLobby:mapType")
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L215-L219` → after: `L686-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L686-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L686-L694) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L215-L219)

```diff
-           className: "SchematicPopupSchematicListContainer",
-           children: (0, CU.jsx)(VU.d, {
-             schematics: oU,
-             onSchematicPicked: UU => {
-               qU(UU.schematicId), yU()
+           className: "SectionBody",
+           children: uU.map((UU => dU || (0, gU.D)(UU) ? (0, NU.jsx)("button", {
+             type: "button",
+             className: aU()("MapType", {
+               Selected: FU === UU
+             }),
+             disabled: AU,
+             onClick: () => {
+               tU(UU)
```

#### 18. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L221-L237` → after: `L696-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L696-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L696-L701) · [Before (L221-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L221-L237)

```diff
-             loading: !1,
-             disableAutoExport: !0
-           })
-         }), (0, CU.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: DU("worldBuilder:uploadNewSchematic")
-         }), (0, CU.jsx)(wU, {
-           onFilePicked: async UU => {
-             try {
-               await RU(UU)
-             } catch (oU) {
-               console.warn("Schematic upload failed", oU)
-             } finally {
-               yU()
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${pU.n[UU]})`
+             },
+             children: pU.l[UU]
+           }, UU) : null))
+         }), oU]
```

#### 19. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L240-L545` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/272.js#L704-L705) · [Before (L240-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/272.js#L240-L545)

```diff
-     var FU = yU(6397),
-       eU = yU(2028),
-       lU = yU(5675),
-       sU = yU(1477);
- 
-     function rU(UU) {
-       var oU;
-       let {
-         ownedSchematics: yU,
-         onClose: qU,
-         onChosenEdit: RU,
-         onChosenNew: DU,
-         onChosenDownload: kU
-       } = UU;
-       const {
-         t: MU
- ... (290 more removed lines; see GitHub link above)
+   },
+   39465: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [64, 273];
+ export const ids = [273];
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L8212` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L4-L15) · [Before (L4-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L4-L8212)

```diff
-   41525: (UU, oU, yU) => {
-     var qU = {
-       "./combat_1.png": 41532,
-       "./dungeon_crumbling_crypt.png": 41538,
-       "./dungeon_frozen_hollow.png": 41544,
-       "./dungeon_wildwood_grove.png": 41553,
-       "./dungeons.png": 41560,
-       "./farming_1.png": 41569,
-       "./fishing_1.png": 41575,
-       "./hub.png": 41582,
-       "./island.png": 41591,
-       "./mining_1.png": 41594,
-       "./mining_1_bridge.png": 41598,
-       "./mining_1_gallery.png": 41607,
-       "./mining_1_hollow.png": 41613,
-       "./mining_1_village.png": 41616
- ... (8193 more removed lines; see GitHub link above)
+   39473: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU,
+       g: () => WU
+     });
+     var tU = FU(55),
+       aU = FU(1667),
+       gU = FU(1424),
+       pU = FU(1811),
+       nU = FU(5537),
+       NU = FU(6542),
+       dU = FU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8216-L8218` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L19-L23) · [Before (L8216-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8216-L8218)

```diff
-         page: oU,
-         letGoShown: yU,
-         hiddenWaters: qU
+         loading: uU,
+         schematics: FU,
+         onSchematicPicked: tU,
+         selectedSchematicIdList: aU = [],
+         disableAutoExport: NU
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8222-L8366` → after: `L27-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L27-L50) · [Before (L8222-L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8222-L8366)

```diff
-       } = (0, TR.J)();
-       return oU.awake ? (0, PR.jsx)("ul", {
-         className: "SkyblockReachLogGrid",
-         children: oU.fish.map((UU => (0, PR.jsx)(sV, {
-           fish: UU,
-           letGoShown: yU
-         }, UU.itemName)))
-       }) : (0, PR.jsxs)(PR.Fragment, {
-         children: [(0, PR.jsx)("p", {
-           className: "SkyblockReachLogAsleep",
-           children: RU("skyblockGame:reachLogAsleep")
-         }), (0, PR.jsx)(pV, {
-           view: qU,
-           island: oU.id
-         })]
-       })
- ... (129 more removed lines; see GitHub link above)
+       } = (0, gU.C)();
+       return (0, dU.jsxs)("div", {
+         className: "SchematicList",
+         children: [uU && (0, dU.jsx)(pU.d, {}), !uU && 0 === FU.length && (0, dU.jsx)("div", {
+           className: "NoSchematicsText",
+           children: AU("worldBuilder:noSavedSchematic")
+         }), !uU && FU.map((UU => (0, dU.jsx)(nU.f, {
+           source: {
+             type: "schematic",
+             schematic: UU
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             tU(UU)
+           },
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8372` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L56-L58) · [Before (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8372)

```diff
-         controller: oU
+         ownedSchematics: uU,
+         currentWorldSchematicId: FU,
+         onClose: aU
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8376-L8544` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L62-L71) · [Before (L8376-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8376-L8544)

```diff
-       } = (0, TR.J)(), qU = (0, hR.l)(Sq, oU.getSnapshot()), RU = aR();
-       if (!qU.enabled) return null;
-       const DU = !qU.loading && 0 === qU.conversations.length;
-       return (0, PR.jsx)(lR.e, {
-         show: qU.open,
-         close: oU.dismiss,
-         togglePointerLock: !1,
-         className: "SkyblockSkillsOverlay",
-         children: (0, PR.jsxs)("section", {
-           className: "SkyblockSkillsPanel SkyblockDialoguePanel",
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": "skyblockDialogueTitle",
-           tabIndex: -1,
-           ref: RU,
-           onKeyDown: rR,
- ... (153 more removed lines; see GitHub link above)
+       } = (0, gU.C)(), [nU, oU] = (0, tU.useState)(null);
+       return (0, dU.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === nU && (0, dU.jsxs)(dU.Fragment, {
+           children: [(0, dU.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: pU("worldBuilder:schematicList")
+           }), (0, dU.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: pU("worldBuilder:clickSchematicForOptions")
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8546-L8556` → after: `L73-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L73-L80) · [Before (L8546-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8546-L8556)

```diff
-             className: "SkyblockQuestWaypointTextClip",
-             children: (0, PR.jsxs)("div", {
-               className: "SkyblockQuestWaypointText",
-               children: [(0, PR.jsx)("span", {
-                 className: "SkyblockQuestWaypointLabel"
-               }), (0, PR.jsx)("span", {
-                 className: "SkyblockQuestWaypointDistance"
-               }), (0, PR.jsx)("span", {
-                 className: "SkyblockQuestWaypointHint",
-                 hidden: !0
-               })]
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, dU.jsx)(AU, {
+               loading: !1,
+               schematics: uU,
+               onSchematicPicked: UU => {
+                 oU(UU)
+               },
+               disableAutoExport: !1
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8559-L8593` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L83-L87) · [Before (L8559-L8593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8559-L8593)

```diff
-         })
-       })),
-       AV = {
-         started: "!",
-         quest: "\u2605",
-         step: "\u2713",
-         skillLevel: "\u25b2",
-         landmark: "\u25c6",
-         npcNote: "\u2709\ufe0e"
-       };
- 
-     function HV(UU) {
-       return "next" === UU.phase ? "\u2192" : AV[UU.kind]
-     }
-     const bV = (0, aU.memo)((function(UU) {
-       let {
- ... (19 more removed lines; see GitHub link above)
+         }), null !== nU && (0, dU.jsx)(NU.g, {
+           schematic: nU,
+           inSourceWorld: nU.schematicId === FU,
+           onSchematicUpdate: UU => {
+             oU(UU)
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8595-L8671` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L89-L90) · [Before (L8595-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8595-L8671)

```diff
-           children: [(0, PR.jsxs)("div", {
-             className: "SkyblockQuestNotificationSymbols" + (qU.iconItem ? " WithIcon" : ""),
-             "aria-hidden": "true",
-             children: [(0, PR.jsx)("span", {
-               className: "SkyblockQuestNotificationMark",
-               children: HV(qU)
-             }), qU.iconItem && (0, PR.jsx)("span", {
-               className: "SkyblockQuestNotificationIcon",
-               children: (0, PR.jsx)(MR.d, {
-                 itemName: qU.iconItem,
-                 amount: 0
-               })
-             })]
-           }), (0, PR.jsxs)("div", {
-             className: "SkyblockQuestNotificationText",
-             children: [(0, PR.jsx)("span", {
- ... (61 more removed lines; see GitHub link above)
+           onClose: () => {
+             oU(null), aU()
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8849` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L98-L100) · [Before (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8849)

```diff
-         view: oU
+         ownedSchematics: uU,
+         currentWorldSchematicId: FU,
+         onClose: tU
```

#### 11. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8851-L8886` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L102-L106) · [Before (L8851-L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8851-L8886)

```diff
-       const {
-         t: yU
-       } = (0, TR.J)(), qU = (0, aU.useRef)(null), RU = (0, aU.useRef)(null), [DU, VU] = (0, aU.useState)(null);
-       (0, aU.useLayoutEffect)((() => {
-         var UU;
-         const oU = null === (UU = qU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
-         if (oU) {
-           var yU, DU;
-           const UU = Array.from(null !== (yU = null === (DU = RU.current) || void 0 === DU ? void 0 : DU.children) && void 0 !== yU ? yU : [], (UU => vV(UU.getBoundingClientRect())));
-           VU({
-             origin: vV(oU),
-             target: zV(),
-             itemOrigins: UU,
-             itemTarget: tV()
-           })
-         }
- ... (20 more removed lines; see GitHub link above)
+       aU.NotificationProvider.showCustomPopup({
+         body: UU => (0, dU.jsx)(oU, {
+           ownedSchematics: uU,
+           currentWorldSchematicId: FU,
+           onClose: UU
```

#### 12. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8888-L9036` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L108-L110) · [Before (L8888-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L8888-L9036)

```diff
-         style: {
-           "--daily-duration": `${oU.durationMs}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: [(0, PR.jsx)("div", {
-           className: "SkyblockDailyRewardGlow",
-           "aria-hidden": "true"
-         }), (0, PR.jsxs)("div", {
-           className: "SkyblockDailyRewardCard",
-           children: [(0, PR.jsxs)("div", {
-             className: "SkyblockDailyRewardHeading",
-             children: [(0, PR.jsx)("span", {
-               className: "SkyblockDailyRewardTitle",
-               children: yU("skyblockGame:dailyRewardTitle")
-             }), (0, PR.jsx)("span", {
- ... (133 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: tU,
+         unlockPointerKey: "schematicListPopup"
```

#### 13. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9042` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L135) · [Before (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9042)

```diff
-         view: oU
+         onFilePicked: uU
```

#### 14. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9046-L9076` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L139-L154) · [Before (L9046-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9046-L9076)

```diff
-       } = (0, TR.J)();
-       return (0, PR.jsx)("div", {
-         className: "SkyblockMailbox",
-         style: {
-           "--mail-duration": `${oU.durationMs}ms`,
-           "--flag-up": "300ms",
-           "--door-open": "500ms",
-           "--more-land": `${XV(oU.letters.length)+300}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: (0, PR.jsxs)("div", {
-           className: "SkyblockMailboxCard",
-           children: [(0, PR.jsxs)("div", {
-             className: "SkyblockMailboxHeading",
-             children: [(0, PR.jsx)(WV, {
- ... (15 more removed lines; see GitHub link above)
+       } = (0, xU.C)(), [tU, aU] = (0, AU.useState)(null), {
+         getRootProps: gU,
+         getInputProps: pU,
+         isDragActive: NU
+       } = (0, nU.e)({
+         onDrop: UU => {
+           UU.length > 0 && aU(UU[0])
+         },
+         useFsAccessApi: !1
+       }), oU = tU && tU.size > 1024 * KU.md;
+       return (0, eU.jsxs)("div", {
+         className: "SchematicUploadContainer",
+         children: [(0, eU.jsxs)("div", {
+           ...gU({
+             className: dU()("SchematicUpload", {
+               ActiveDrag: NU
```

#### 15. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9211-L9235` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L157-L159) · [Before (L9211-L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9211-L9235)

```diff
-           "aria-label": yU("skyblockGame:glowMeterLabel", {
-             fill: String(qU.fill),
-             capacity: String(qU.capacity)
-           }),
-           children: [qU.burst && (0, PR.jsx)("div", {
-             className: "SkyblockGlowMeterBurst"
-           }, `burst:${qU.burstToken}`), (0, PR.jsxs)("div", {
-             className: "SkyblockGlowMeterVial",
-             children: [(0, PR.jsx)("div", {
-               className: "SkyblockGlowMeterLiquid",
-               style: {
-                 transform: `scaleX(${qU.ratio})`
-               }
-             }), qU.gained && (0, PR.jsx)("div", {
-               className: "SkyblockGlowMeterGlint"
-             }, `gain:${qU.gainToken}`), qU.full && Array.from({
- ... (9 more removed lines; see GitHub link above)
+           children: [(0, eU.jsx)("input", {
+             ...pU({
+               accept: ".bloxdschem"
```

#### 16. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9237-L9407` → after: `L161-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L161-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L161-L170) · [Before (L9237-L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9237-L9407)

```diff
-           }, UU))), qU.ready && (0, PR.jsx)("div", {
-             className: "SkyblockGlowMeterReady SmallTextBold",
-             children: (0, PR.jsx)("span", {
-               children: yU("skyblockGame:glowMeterReady")
-             })
-           }, `ready:${qU.fullToken}`)]
-         })
-       })
-     }
- 
-     function Rk(UU) {
-       let {
-         controller: oU
-       } = UU;
-       const {
-         t: yU
- ... (155 more removed lines; see GitHub link above)
+           }), !NU && tU ? (0, eU.jsxs)(eU.Fragment, {
+             children: [(0, eU.jsx)("div", {
+               className: dU()("SchematicUploadIcon", "Active", {
+                 TooBig: oU
+               }),
+               children: (0, eU.jsx)(LU.c, {
+                 name: "file-lines"
+               })
+             }), (0, eU.jsx)("div", {
+               className: "SchematicUploadInstructions Active",
```

#### 17. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9409-L9411` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L172-L173) · [Before (L9409-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9409-L9411)

```diff
-             }, UU.island)))
-           }), (0, PR.jsxs)("div", {
-             className: "SkyblockTideChartsBody",
+             })]
+           }) : (0, eU.jsxs)(eU.Fragment, {
```

#### 18. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9413-L9419` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L175-L177) · [Before (L9413-L9419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9413-L9419)

```diff
-               className: "SkyblockTideChartsMap",
-               role: "img",
-               "aria-label": DU.gridLabel,
-               children: (0, PR.jsx)(Dk, {
-                 chart: DU,
-                 showHere: !0,
-                 className: "Large"
+               className: "SchematicUploadIcon",
+               children: (0, eU.jsx)(LU.c, {
+                 name: "up-from-bracket"
```

#### 19. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9421-L9459` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L179-L181) · [Before (L9421-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9421-L9459)

```diff
-             }), (0, PR.jsxs)("div", {
-               className: "SkyblockTideChartsInfo",
-               children: [(0, PR.jsx)("h3", {
-                 children: DU.islandName
-               }), (0, PR.jsx)("p", {
-                 className: "SkyblockTideChartsLit",
-                 children: DU.litText
-               }), null === DU.pictureName ? (0, PR.jsx)("p", {
-                 className: "SkyblockTideChartsPicture",
-                 children: qU("skyblockGame:tideChartsPictureHidden")
-               }) : (0, PR.jsx)("p", {
-                 className: "SkyblockTideChartsPicture Revealed",
-                 children: qU("skyblockGame:tideChartsPictureRevealed", {
-                   picture: DU.pictureName
-                 })
-               }, DU.pictureName), (0, PR.jsxs)("ul", {
- ... (23 more removed lines; see GitHub link above)
+             }), (0, eU.jsx)("div", {
+               className: "SchematicUploadInstructions",
+               children: FU("worldBuilder:dragAFileHere")
```

#### 20. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9462-L9463` → after: `L184-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L184-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L184-L194) · [Before (L9462-L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9462-L9463)

```diff
-         })
-       }) : null
+         }), (0, eU.jsx)(WU.r, {
+           disabled: oU || !tU,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !oU && tU && uU(tU)
+           },
+           children: oU ? FU("worldBuilder:fileTooBig", {
+             maxSizeKb: KU.md
+           }) : FU("worldBuilder:upload")
+         })]
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9469` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L199-L202) · [Before (L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9469)

```diff
-         controller: yU
+         ownedSchematics: uU,
+         onClose: FU,
+         onChosenPreset: tU,
+         onChosenFile: aU
```

#### 22. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9472-L9480` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L205-L206) · [Before (L9472-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9472-L9480)

```diff
-         selectedLanguage: qU
-       } = (0, TR.J)(), RU = qU.code;
-       (0, aU.useEffect)((() => {
-         yU.setTranslator(((UU, oU) => (0, TR.B)(RU, UU, oU)), RU, ((UU, oU) => (0, TR.u)(RU, UU, oU)))
-       }), [yU, RU]);
-       const DU = (0, hR.l)(nU, yU.map.getSnapshot()),
-         {
-           openInGameMenuName: VU
-         } = (0, DR.q)(["openInGameMenuName"]);
+         t: gU
+       } = (0, xU.C)();
```

#### 23. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9482-L9496` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L208-L222) · [Before (L9482-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9482-L9496)

```diff
-         children: [(0, PR.jsx)(bV, {
-           controller: yU.quests,
-           display: yU.navigation.display
-         }), DU.enabled && !VU && (0, PR.jsx)(bR, {
-           controller: yU.navigation
-         }), (0, PR.jsx)(pR, {
-           controller: yU,
-           minimap: DU.enabled && (null === (oU = DU.presentation) || void 0 === oU ? void 0 : oU.minimap) && (0, PR.jsx)(HR, {
-             view: DU.presentation.minimap,
-             navigation: yU.navigation,
-             controller: yU.map
-           }),
-           children: (0, PR.jsx)(BR, {
-             controller: yU.quests,
-             surface: "hud"
+         children: [(0, eU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: gU("worldBuilder:loadSchematic")
+         }), (0, eU.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: gU("worldBuilder:chooseOneOfYourSchematics")
+         }), (0, eU.jsx)("div", {
+           className: "SchematicPopupSchematicListContainer",
+           children: (0, eU.jsx)(pU.c, {
+             schematics: uU,
+             onSchematicPicked: UU => {
+               tU(UU.schematicId), FU()
+             },
+             loading: !1,
+             disableAutoExport: !0
```

#### 24. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9499-L9524` → after: `L228-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L228-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L228-L236) · [Before (L9499-L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9499-L9524)

```diff
-           controller: yU.navigation
-         }), (0, PR.jsx)(NV, {
-           controller: yU.portalTransit
-         }), (0, PR.jsx)(dV, {
-           controller: yU.dailyReward
-         }), (0, PR.jsx)(fV, {
-           controller: yU.mailbox
-         }), (0, PR.jsx)(Uk, {
-           controller: yU.magmaward
-         }), (0, PR.jsx)(yk, {
-           controller: yU.glowtide
-         }), (0, PR.jsx)(dD, {
-           controller: yU.passage
-         }), (0, PR.jsx)(Vk, {
-           controller: yU.tideCharts
-         }), (0, PR.jsx)(qk, {
- ... (10 more removed lines; see GitHub link above)
+           onFilePicked: async UU => {
+             try {
+               await aU(UU)
+             } catch (uU) {
+               console.warn("Schematic upload failed", uU)
+             } finally {
+               FU()
+             }
+           }
```

#### 25. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9531` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L248-L252) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9531)

```diff
-         controller: oU
+         ownedSchematics: FU,
+         onClose: tU,
+         onChosenEdit: aU,
+         onChosenNew: gU,
+         onChosenDownload: nU
```

#### 26. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9534-L9569` → after: `L258-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L258-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L258-L303) · [Before (L9534-L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9534-L9569)

```diff
-         children: [(0, PR.jsx)(AR, {
-           controller: oU.map,
-           navigation: oU.navigation
-         }), (0, PR.jsx)(xR, {
-           controller: oU.skills,
-           surface: "menu"
-         }), (0, PR.jsx)(BR, {
-           controller: oU.quests,
-           surface: "menu"
-         }), (0, PR.jsx)(sD, {
-           controller: oU.dungeons
-         }), (0, PR.jsx)(OD, {
-           controller: oU.collections
-         }), (0, PR.jsx)(YD, {
-           controller: oU.questGraph
-         }), (0, PR.jsx)(xD, {
- ... (20 more removed lines; see GitHub link above)
+         children: [(0, eU.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: NU("worldBuilder:saveSchematic")
+         }), "choose" === dU && (0, eU.jsxs)(eU.Fragment, {
+           children: [(0, eU.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: NU("worldBuilder:overwriteOneOfYourSchematics")
+           }), (0, eU.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, eU.jsx)(pU.c, {
+               schematics: FU,
+               onSchematicPicked: UU => {
+                 LU(UU.schematicId), qU("existing"), oU("save")
+               },
+               loading: !1,
+               disableAutoExport: !1
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9576-L9834` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L308-L318) · [Before (L9576-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9576-L9834)

```diff
-     function hk(UU, oU) {
-       const yU = [{
-         sound: "rpgKnifeSlice1",
-         beat: ty,
-         lead: 260,
-         volume: .5,
-         rate: 1
-       }, {
-         sound: "sweep6",
-         beat: ty,
-         lead: 140,
-         volume: .35,
-         rate: .85
-       }, {
-         sound: "rpgMetalPot1",
-         beat: ty,
- ... (243 more removed lines; see GitHub link above)
+     function PU(UU) {
+       let {
+         type: uU,
+         prepopName: FU,
+         ownedSchematics: tU,
+         onSubmit: aU,
+         onBack: gU
+       } = UU;
+       const {
+         t: pU
+       } = (0, xU.C)(), [nU, NU] = (0, AU.useState)(""), [oU, KU] = (0, AU.useState)(""), [LU, bU] = (0, AU.useState)(null), [qU, CU] = (0, AU.useState)(!0), GU = UU => {
```

#### 28. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9836-L9852` → after: `L320-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L320-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L320-L389) · [Before (L9836-L9852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9836-L9852)

```diff
-         null === (UU = this.loop) || void 0 === UU || UU.stop(), this.loop = null
-       }
-       findNearest(UU) {
-         let oU = -1,
-           yU = 1 / 0;
-         for (let qU = 0; qU < this.lava.length; qU += 3) {
-           const RU = this.lava[qU] - UU[0],
-             DU = this.lava[qU + 1] - UU[1],
-             VU = this.lava[qU + 2] - UU[2],
-             kU = RU * RU + DU * DU + VU * VU;
-           kU < yU && (yU = kU, oU = qU)
-         }
-         return oU < 0 ? null : {
-           position: [this.lava[oU], this.lava[oU + 1], this.lava[oU + 2]],
-           distance: Math.sqrt(yU)
-         }
- ... (1 more removed lines; see GitHub link above)
+         UU = null !== (aU = UU) && void 0 !== aU ? aU : nU;
+         const gU = (0, sU.Bb)(UU, "new" === uU || "existing" === uU && UU !== FU);
+         return gU ? (bU(pU(gU.translationKey, gU.params)), !1) : "new" === uU && tU.find((uU => uU.name === UU)) ? (bU(pU("worldBuilder:schematicAlreadyExists")), !1) : (bU(null), !0)
+       };
+       return (0, eU.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, eU.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: pU("general:name")
+         }), (0, eU.jsx)(vU.c, {
+           className: dU()("SaveSchematicName", {
+             Error: LU
+           }),
+           forcedText: FU,
+           onValueChange: UU => {
+             NU(UU), GU(UU)
+ ... (54 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9854-L9902` → after: `L391-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L391-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L391-L414) · [Before (L9854-L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9854-L9902)

```diff
-     var Ok = yU(2318),
-       Jk = yU(41654);
-     const Gk = {
-       "Grey Portal": "Gray"
-     };
-     for (const Nk of hU.qd) Gk[`${Nk} Portal`] = Nk;
-     const Yk = Object.keys(Gk),
-       Qk = Object.fromEntries(Yk.map((UU => [UU, (0, hU.gb)(hU.O[`${(0,hU.Pe)(Gk[UU])}Team`])])));
-     Object.fromEntries(Yk.map((UU => [UU, hU.O[`${(0,hU.Pe)(Gk[UU])}UiText`]])));
-     class Ak {
-       constructor(UU, oU) {
-         this.presentation = UU, this.portal = oU, this.unlocked = void 0
-       }
-       HT(UU) {
-         const oU = !1 === this.unlocked && UU;
-         this.unlocked = UU, this.NT();
- ... (33 more removed lines; see GitHub link above)
+     var hU = FU(1437),
+       EU = FU(2155),
+       yU = FU(40131),
+       cU = FU(1345);
+ 
+     function zU(UU, uU) {
+       if ("devDownloadJson" !== UU) ! function(UU, uU) {
+         const FU = hU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, gU.c)().websocketUrl);
+         let nU = !1;
+         const NU = async (UU, uU) => {
+           if (nU) return;
+           nU = !0;
+           const {
+             gameNameWithVariation: tU,
+             lobbyName: pU
+           } = (0, gU.c)(), NU = {
+ ... (8 more added lines; see GitHub link above)
```
