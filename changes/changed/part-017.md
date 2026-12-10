# Changed — Bundle Modifications Report (Part 017 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `17 / 73` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 41. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7342-L7353` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L860-L861) · [Before (L7342-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7342-L7353)

```diff
-       constructor(ss) {
-         if (void 0 !== ss) {
-           if (!ss || "object" !== typeof ss) throw new TypeError("init.colorSpace, when provided, must be an object.");
-           const ws = Object.keys(us.d);
-           if (null != ss.primaries && !ws.includes(ss.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${ws.join(", ")}.`);
-           const Gs = Object.keys(us.B);
-           if (null != ss.transfer && !Gs.includes(ss.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Gs.join(", ")}.`);
-           const ns = Object.keys(us.r);
-           if (null != ss.matrix && !ns.includes(ss.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${ns.join(", ")}.`);
-           if (null != ss.fullRange && "boolean" !== typeof ss.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
-         }
-         this.primaries = ss?.primaries ?? null, this.transfer = ss?.transfer ?? null, this.matrix = ss?.matrix ?? null, this.fullRange = ss?.fullRange ?? null
+       constructor(rr, Wr, or, mr, xr, Vr, Zr) {
+         this.asset = rr, this.xx = Wr, this.tree = or, this.geometryData = xr, this.materials = Vr, this.lite = Zr, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = mr ? or : null
```

#### 42. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7355-L7360` → after: `L863-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L863-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L863-L871) · [Before (L7355-L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7355-L7360)

```diff
-       toJSON() {
-         return {
-           primaries: this.primaries,
-           transfer: this.transfer,
-           matrix: this.matrix,
-           fullRange: this.fullRange
+       create(rr) {
+         if (this.lite) return rr();
+         const Wr = this.xx;
+         Wr._blockEntityCollection = !!this.container;
+         try {
+           const Wr = rr();
+           return this.container && (Wr._parentContainer = this.container), Wr
+         } finally {
+           Wr._blockEntityCollection = !1
```

#### 43. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7363-L7504` → after: `L874-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L874-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L874-L881) · [Before (L7363-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7363-L7504)

```diff
-     }
-     const Cs = ss => "undefined" !== typeof VideoFrame && ss instanceof VideoFrame,
-       ms = (ss, ws, Gs) => {
-         const ns = Math.min(ss.left, ws),
-           cs = Math.min(ss.top, Gs),
-           Es = Math.min(ss.width, ws - ns),
-           Ks = Math.min(ss.height, Gs - cs);
-         return (0, us.R)(Es >= 0), (0, us.R)(Ks >= 0), {
-           left: ns,
-           top: cs,
-           width: Es,
-           height: Ks
-         }
-       },
-       gs = (ss, ws) => {
-         if (!ss || "object" !== typeof ss) throw new TypeError(ws + "crop, when provided, must be an object.");
- ... (126 more removed lines; see GitHub link above)
+       node(rr, Wr) {
+         return this.create((() => this.lite ? Wr ? (0, BW.b)(this.lite, rr) : (0, BW.h)(this.lite, rr) : Wr ? new((0, VW.d)().Mesh)(rr, this.xx) : new((0, VW.d)().TransformNode)(rr, this.xx)))
+       }
+       async load() {
+         var rr;
+         this.asset.model.json.nodes && this.createRoot();
+         const Wr = this.lite ? null : this.xx,
+           or = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.blockMaterialDirtyMechanism) && void 0 !== rr && rr;
```

#### 44. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7506-L7573` → after: `L883-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L883-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L883-L887) · [Before (L7506-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7506-L7573)

```diff
-         if (ws.format && ws.format !== ss.format) {
-           if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(ws.format)) throw new Error("NotSupportedError: Invalid destination format.");
-           Es = ws.format
-         } else Es = ss.format;
-         return Is(ns, Es, cs)
-       },
-       zs = (ss, ws, Gs, us, ns) => {
-         const cs = {
-           ...ss
-         };
-         if (void 0 !== ws) {
-           if (0 === ws.width || 0 === ws.height) throw new TypeError("visibleRect dimensions cannot be zero.");
-           if ((ws.x || 0) + (ws.width || 0) > Gs) throw new TypeError("visibleRect exceeds codedWidth.");
-           if ((ws.y || 0) + (ws.height || 0) > us) throw new TypeError("visibleRect exceeds codedHeight.");
-           cs.x = ws.x || 0, cs.y = ws.y || 0, cs.width = ws.width || 0, cs.height = ws.height || 0
-         }
- ... (52 more removed lines; see GitHub link above)
+         Wr && (Wr.blockMaterialDirtyMechanism = !0);
+         try {
+           mr = this.loadScene()
+         } finally {
+           null === Wr || void 0 === Wr || Wr._forceBlockMaterialDirtyMechanism(or)
```

#### 45. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7575-L7587` → after: `L889-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L889-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L889-L915) · [Before (L7575-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7575-L7587)

```diff
-       },
-       es = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
-     class Bs {
-       constructor() {
-         this._referenceCount = 0
-       }
-     }
-     class Hs {
-       get microsecondTimestamp() {
-         return Math.trunc(us.x * this.timestamp)
-       }
-       get microsecondDuration() {
-         return Math.trunc(us.x * this.duration)
+         await mr;
+         const {
+           root: xr,
+           tree: Vr
+         } = this;
+         xr && (xr.YF(!0), Vr.meshes.push(xr), Vr.rootNodes.push(xr));
+         for (const dr of this.asset.model.nodes) {
+           const rr = this.nodeObjects.get(dr.index);
+           rr && ["TransformNode", "LiteNode"].includes(rr.getClassName()) && Vr.transformNodes.push(rr);
+           for (const Wr of null !== (Zr = this.nodePrimitives.get(dr.index)) && void 0 !== Zr ? Zr : []) {
+             var Zr;
+             Vr.meshes.push(Wr);
+             const rr = Wr.geometry;
+             rr && !Vr.geometries.includes(rr) && Vr.geometries.push(rr)
+           }
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7589-L7599` → after: `L917-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L917-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L917-L936) · [Before (L7589-L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7589-L7599)

```diff
-       constructor(ss) {
-         if (this._closed = !1, Rs(ss)) {
-           if (null === ss.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = ss, this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ss.numberOfFrames, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp / 1e6, this.duration = ss.numberOfFrames / ss.sampleRate
-         } else if (ss instanceof Bs) {
-           if (this._data = ss, ss._referenceCount++, this.format = ss.getFormat(), !es.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = ss.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = ss.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = ss.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
-           if (this.timestamp = ss.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
-           this.duration = this.numberOfFrames / this.sampleRate
+       loadNode(rr, Wr) {
+         const or = `/nodes/${rr.index}`,
+           mr = [],
+           xr = xr => {
+             if (pW(xr, or), LW(rr, xr), rr.hasCamera && !this.xx.useRightHandedSystem) {
+               const {
+                 un: rr
+               } = xr;
+               rr.set(-1, rr.y, rr.z)
+             }
+             for (const Wr of rr.children) mr.push(this.loadNode(this.asset.model.nodes[Wr], (rr => {
+               rr.parent = xr
+             })));
+             (or => {
+               KW(or, rr.extras), Wr(or)
+             })(xr)
+ ... (4 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7601-L7616` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L938-L939) · [Before (L7601-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7601-L7616)

```diff
-           if (!ss || "object" !== typeof ss) throw new TypeError("Invalid AudioDataInit: must be an object.");
-           if (!es.has(ss.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
-           if (!Number.isFinite(ss.sampleRate) || ss.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
-           if (!Number.isInteger(ss.numberOfChannels) || 0 === ss.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
-           if (!Number.isFinite(ss?.timestamp)) throw new TypeError("init.timestamp must be a number.");
-           const ws = ss.data.byteLength / (Ts(ss.format) * ss.numberOfChannels);
-           if (!Number.isInteger(ws)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
-           let Gs;
-           if (this.format = ss.format, this.sampleRate = ss.sampleRate, this.numberOfFrames = ws, this.numberOfChannels = ss.numberOfChannels, this.timestamp = ss.timestamp, this.duration = ws / ss.sampleRate, ss.data instanceof ArrayBuffer) Gs = new Uint8Array(ss.data);
-           else {
-             if (!ArrayBuffer.isView(ss.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
-             Gs = new Uint8Array(ss.data.buffer, ss.data.byteOffset, ss.data.byteLength)
-           }
-           const us = this.numberOfFrames * this.numberOfChannels * Ts(this.format);
-           if (Gs.byteLength < us) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
-           this._data = Gs
+           const Wr = this.asset.model.meshes[rr.mesh];
+           mr.push(this.loadMesh(`/meshes/${Wr.index}`, rr, Wr, xr))
```

#### 48. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7618-L7684` → after: `L941-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L941-L944) · [Before (L7618-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7618-L7684)

```diff
-         os?.register(this, {
-           type: "audio",
-           data: this._data
-         }, this)
-       }
-       allocationSize(ss) {
-         if (!ss || "object" !== typeof ss) throw new TypeError("options must be an object.");
-         if (!Number.isInteger(ss.planeIndex) || ss.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
-         if (void 0 !== ss.format && !es.has(ss.format)) throw new TypeError("Invalid format.");
-         if (void 0 !== ss.frameOffset && (!Number.isInteger(ss.frameOffset) || ss.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
-         if (void 0 !== ss.frameCount && (!Number.isInteger(ss.frameCount) || ss.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const ws = ss.format ?? this.format,
-           Gs = ss.frameOffset ?? 0;
-         if (Gs >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
-         const us = void 0 !== ss.frameCount ? ss.frameCount : this.numberOfFrames - Gs;
- ... (51 more removed lines; see GitHub link above)
+         return Promise.all(mr).then((() => {
+           for (const or of null !== (Wr = this.nodePrimitives.get(rr.index)) && void 0 !== Wr ? Wr : []) {
+             var Wr;
+             gW(or)
```

#### 49. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7686-L7912` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L946-L947) · [Before (L7686-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7686-L7912)

```diff
-         }
-         const ls = Ss(Ks),
-           Cs = Ts(Ks),
-           ms = hs(Ks);
-         let gs;
-         if (this._data instanceof Bs) {
-           const ss = ss => {
-             const ws = this._data.getDataPlane(ss);
-             if (!(ws instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
-             const Gs = os * Cs * (ms ? 1 : Zs);
-             if (ws.byteLength !== Gs) throw new TypeError(`Data plane ${ss} has invalid size. Expected exactly ${Gs} bytes, got ${ws.byteLength} bytes.`);
-             return ws
-           };
-           if (ms)
-             if (qs) gs = ss(Es), Es = 0;
-             else {
- ... (211 more removed lines; see GitHub link above)
+           return this.nodeObjects.get(rr.index)
+         }))
```

#### 50. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7914-L7994` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L949-L950) · [Before (L7914-L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7914-L7994)

```diff
-     }
-     const Ts = ss => {
-         switch (ss) {
-           case "u8":
-           case "u8-planar":
-             return 1;
-           case "s16":
-           case "s16-planar":
-             return 2;
-           case "s32":
-           case "s32-planar":
-           case "f32":
-           case "f32-planar":
-             return 4;
-           default:
-             throw new Error("Unknown AudioSampleFormat")
- ... (65 more removed lines; see GitHub link above)
+       loadMesh(rr, Wr, or, mr) {
+         const xr = [],
```

#### 51. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L7996-L8035` → after: `L952-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L952-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L952-L956) · [Before (L7996-L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L7996-L8035)

```diff
-         if (hs(ns))
-           if (xs) {
-             const ns = new ArrayBuffer(bs * Us),
-               cs = (0, us.wd)(ns);
-             ss.copyTo(ns, {
-               planeIndex: Es,
-               frameOffset: Ks,
-               frameCount: bs,
-               format: Gs
-             });
-             for (let ss = 0; ss < bs; ss++) {
-               Zs(ws, ss * Ps, os(cs, ss * Us))
-             }
-           } else {
-             const ns = new ArrayBuffer(bs * cs * Us),
-               xs = (0, us.wd)(ns);
- ... (24 more removed lines; see GitHub link above)
+         if (1 === or.primitives.length) {
+           const mr = or.primitives[0];
+           xr.push(this.loadPrimitive(`${rr}/primitives/${mr.index}`, Vr, mr, (rr => {
+             this.nodeObjects.set(Wr.index, rr), this.nodePrimitives.set(Wr.index, [rr])
+           })))
```

#### 52. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8037-L8049` → after: `L958-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L958-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L958-L964) · [Before (L8037-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8037-L8049)

```diff
-           const ns = new ArrayBuffer(bs * cs * Us),
-             Es = (0, us.wd)(ns);
-           ss.copyTo(ns, {
-             planeIndex: 0,
-             frameOffset: Ks,
-             frameCount: bs,
-             format: Gs
-           });
-           for (let ss = 0; ss < bs; ss++)
-             for (let Gs = 0; Gs < cs; Gs++) {
-               const us = ss * cs + Gs;
-               Zs(ws, us * Ps, os(Es, us * Us))
-             }
+           const mr = this.node(Vr, !1);
+           this.nodeObjects.set(Wr.index, mr);
+           const Zr = [];
+           this.nodePrimitives.set(Wr.index, Zr);
+           for (const Wr of or.primitives) xr.push(this.loadPrimitive(`${rr}/primitives/${Wr.index}`, `${Vr}_primitive${Wr.index}`, Wr, (rr => {
+             rr.parent = mr, Zr.push(rr)
+           })))
```

#### 53. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8051-L8068` → after: `L966-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L966-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L966-L967) · [Before (L8051-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8051-L8068)

```diff
-       },
-       Ls = (ss, ws) => {
-         const Gs = ss.allocationSize({
-             format: ws,
-             planeIndex: 0
-           }),
-           us = new ArrayBuffer(Gs);
-         return ss.copyTo(us, {
-           format: ws,
-           planeIndex: 0
-         }), new Hs({
-           data: us,
-           format: ws,
-           numberOfChannels: ss.numberOfChannels,
-           sampleRate: ss.sampleRate,
-           timestamp: ss.timestamp,
- ... (2 more removed lines; see GitHub link above)
+         const Zr = this.nodeObjects.get(Wr.index);
+         return mr(Zr), Promise.all(xr).then((() => Zr))
```

#### 54. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8070-L8083` → after: `L969-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L969-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L969-L991) · [Before (L8070-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8070-L8083)

```diff
-   },
-   44129: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Es,
-       g: () => os,
-       i: () => cs,
-       l: () => bs
-     });
-     const us = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
-       ns = /^WEBVTT(.|\n)*?\n{2}/,
-       cs = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
-     class Es {
-       constructor(ss) {
-         this.preambleText = null, this.preambleEmitted = !1, this.options = ss
+       loadPrimitive(rr, Wr, or, mr) {
+         const xr = [],
+           Vr = this.node(Wr, !0);
+         if (Vr.sideOrientation = this.xx.useRightHandedSystem ? NW.b.CounterClockWiseSideOrientation : NW.b.ClockWiseSideOrientation, xr.push(this.geometryData.load(rr, or, Vr).then((rr => {
+             if ((0, ZW.g)(Vr)) {
+               var Wr, or;
+               const mr = rr;
+               Vr.replaceModel(mr, Int32Array.of(0, null !== (Wr = null === (or = mr.indexData) || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : mr.vertexCount, 0, mr.vertexCount))
+             } else this.create((() => (rr.applyToMesh(Vr), rr)))
+           }))), this.materials) {
+           const rr = 0 === or.mode ? NW.b.PointListDrawMode : NW.b.TriangleFillMode,
+             Wr = null === or.material ? null : this.asset.model.materials[or.material];
+           xr.push(this.loadMaterial(Wr, rr, (rr => {
+             Vr.material = rr
+           })))
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8085` → after: `L993-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L993-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L993-L998) · [Before (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8085)

```diff
-       parse(ss) {
+       createMaterial(rr, Wr) {
+         const or = rr ? rr.name || `material${rr.index}` : "__GLTFLoader._default",
+           {
+             style: mr,
+             unlit: xr
+           } = this.materials;
```

#### 56. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8087-L8111` → after: `L1000-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1000-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L1000-L1006) · [Before (L8087-L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8087-L8111)

```diff
-         if (ss = ss.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), us.lastIndex = 0, !this.preambleText) {
-           if (!ns.test(ss)) throw new Error("WebVTT preamble incorrect.");
-           ws = us.exec(ss);
-           const Gs = ss.slice(0, ws?.index ?? ss.length).trimEnd();
-           if (!Gs) throw new Error("No WebVTT preamble provided.");
-           this.preambleText = Gs, ws && (ss = ss.slice(ws.index), us.lastIndex = 0)
-         }
-         for (; ws = us.exec(ss);) {
-           const Gs = ss.slice(0, ws.index),
-             ns = ws[1],
-             cs = ws.index + ws[0].length,
-             Es = ss.indexOf("\n", cs) + 1,
-             Ks = ss.slice(cs, Es).trim();
-           let os = ss.indexOf("\n\n", cs); - 1 === os && (os = ss.length);
-           const Zs = bs(ws[2]),
-             Us = bs(ws[3]) - Zs,
- ... (9 more removed lines; see GitHub link above)
+         const Zr = this.create((() => {
+           const Zr = (0, DW.e)({
+             name: or,
+             xx: this.xx,
+             sets: {
+               ...(0, dW.d)(this.asset, rr, mr, xr),
+               fillMode: Wr
```

#### 57. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8113-L8188` → after: `L1008-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1008-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L1008-L1019) · [Before (L8113-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8113-L8188)

```diff
-             qs = {};
-           this.preambleEmitted || (qs.config = {
-             description: this.preambleText
-           }, this.preambleEmitted = !0), this.options.output(xs, qs)
-         }
-       }
-     }
-     const Ks = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
-       bs = ss => {
-         const ws = Ks.exec(ss);
-         if (!ws) throw new Error("Expected match.");
-         return 36e5 * Number(ws[1] || "0") + 6e4 * Number(ws[2]) + 1e3 * Number(ws[3]) + Number(ws[4])
-       },
-       os = ss => {
-         const ws = Math.floor(ss / 36e5),
-           Gs = Math.floor(ss % 36e5 / 6e4),
- ... (60 more removed lines; see GitHub link above)
+             unrendered: !0
+           });
+           return Vr = Zr.model, Zr.mirror
+         }));
+         let dr = Promise.resolve();
+         if (rr) {
+           const Wr = `/materials/${rr.index}`,
+             mr = Vr.diffuseTexture;
+           if (mr && !mr.mirror) dr = new Promise((rr => setTimeout(rr)));
+           else if (mr) {
+             const xr = mr.mirror;
+             xr._parentContainer = this.container, xr.name = `${or} (Base Color)`, pW(xr, `${Wr}${rr.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(xr), dr = (0, UW.n)(mr)
```

#### 58. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8205-L8214` → after: `L1029-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1029-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L1029-L1031) · [Before (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8205-L8214)

```diff
-     class Zs extends Es {
-       _start() {}
-       _write(ss, ws) {
-         this._dispatchWrite(ws, ws + ss.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
+ 
+     function FW() {
+       SW.e.dracoDecodes = lr.decodes, SW.e.dracoWorkersStarted = lr.workersStarted, SW.e.dracoMostWorkers = lr.mostWorkers
```

#### 59. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8216-L8232` → after: `L1033-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L1033-L1044) · [Before (L8216-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8216-L8232)

```diff
-     class Us extends Es {
-       constructor(ss, ws) {
-         super(), this._baseTarget = ss, this._offset = ws
-       }
-       _start() {}
-       _write(ss, ws) {
-         this._baseTarget._write(ss, this._offset + ws), this._dispatchWrite(ws, ws + ss.byteLength)
-       }
-       _flush() {
-         return this._baseTarget._flush()
-       }
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
-       _setMonotonicity(ss) {
- ... (1 more removed lines; see GitHub link above)
+     async function aW(rr, Wr, or, xr, Vr) {
+       try {
+         return await async function(rr, Wr, or, xr, Vr, Zr) {
+           var dr;
+           let Rr;
+           const gr = null === (dr = (0, zW.f)()) || void 0 === dr ? void 0 : dr.Yn,
+             Xr = null !== gr && void 0 !== gr && gr.WG && Wr === gr.U_() ? gr : null,
+             nr = Vr && !Xr;
+           return await xW(rr, Wr, or, xr, mr.b, (rr => (Rr = new lW(Wr, nr), new QW(rr, Wr, Rr, nr, new XW(Wr, xr), Zr, Xr).load())), !Vr), Rr
+         }(rr, Wr, or, fr, xr, Vr)
+       } finally {
+         FW()
```

#### 60. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8235-L8238` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L1047-L1051) · [Before (L8235-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8235-L8238)

```diff
-     class Ps {
-       constructor(ss, ws) {
-         if (this.rootPath = ss, this.getTarget = ws, "string" !== typeof ss) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof ws) throw new TypeError("getTarget must be a function.")
+     async function CW(rr, Wr, or, xr) {
+       try {
+         return await xW(rr, Wr, or, fr, mr.b, (rr => xr(rr, new XW(Wr, fr))))
+       } finally {
+         FW()
```

#### 61. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8242-L8288` → after: `L1059-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1059-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L1059-L1075) · [Before (L8242-L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8242-L8288)

```diff
-   44126: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => us
-     });
-     const us = "Mediabunny v1.61.3"
-   },
-   44134: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => ns
-     });
-     var us = Gs(44080);
-     class ns {
-       constructor(ss, ws) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, ss._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = ss, ss._setMonotonicity(ws), ss._writerAcquired = !0
-       }
- ... (31 more removed lines; see GitHub link above)
+   39525: rr => {
+     rr.exports = function(rr, Wr, or, mr) {
+       var xr = self || window;
+       try {
+         try {
+           var Vr;
+           try {
+             Vr = new xr.Blob([rr])
+           } catch (gr) {
+             (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
+           }
+           var Zr = xr.URL || xr.webkitURL,
+             dr = Zr.createObjectURL(Vr),
+             Rr = new xr[Wr](dr, or);
+           return Zr.revokeObjectURL(dr), Rr
+         } catch (gr) {
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L8290-L8302` → after: `L1077-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/270.js#L1077-L1079) · [Before (L8290-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/270.js#L8290-L8302)

```diff
-         this.trackedWrites.set(ss, ws - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, ws + ss.byteLength)
-       }
-       startTrackingWrites() {
-         this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
-       }
-       stopTrackingWrites() {
-         if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
-         const ss = {
-           data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
-           start: this.trackedStart,
-           end: this.trackedEnd
-         };
-         return this.trackedWrites = null, ss
+       } catch (gr) {
+         if (!mr) throw Error("Inline worker is not supported");
+         return new xr[Wr](mr, or)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   45632: (ss, ws, Gs) => {
+   63789: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/271.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/271.js#L8)

```diff
-     var us = Gs(39478),
+     var mr = or(39525),
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/271.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/271.js#L12)

```diff
-       return ns()('/*! For license information please see replayMoments.worker.2ffc7a1c.worker.js.LICENSE.txt */\n(()=>{var ss={13:(ss,ws,Gs)=>{var us=Gs(18),ns=Gs(34);ss.exports={Protocol:us.Service,assemble:us.assembleProtocol},ns.copyOwnProperties(us,ss.exports)},18:(ss,ws,Gs) … [truncated]
+       return xr()('/*! For license information please see u5xdw.procGen.worker.c3b235aa.worker.js.LICENSE.txt */\n(()=>{var rr={61:rr=>{const Wr="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,or=()=>Wr.now(),mr=rr=>rr===1/0||(rr=> … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/271.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/271.js#L15)

```diff
-   39478: ss => {
+   39525: rr => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L14` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L4-L8) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L4-L14)

```diff
-   57397: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       loadGlbAsset: () => Ow,
-       loadGlbTree: () => zw
-     });
-     var us = Gs(41901),
-       ns = Gs(763),
-       cs = Gs(1404);
- 
-     function Es(ss) {
-       return (0, ns.isThroughDiscordProxy)() ? `https://${cs.c.discordDomain}/${ss.href}` : ss.href
+   39610: (rr, Wr, or) => {
+     function mr(rr, Wr, or) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Wr).getContext("2d", or);
+       const mr = document.createElement("canvas");
+       return mr.width = rr, mr.height = Wr, mr.getContext("2d", or)
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L24-L25` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L11-L12) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L24-L25)

```diff
-     function Us() {
-       return Zs()('(()=>{class ss extends Error{}function ws(ws,Gs){const us=ws._malloc(Gs);if(0===us)throw new ss(`Draco: the decoder\'s heap refused ${Gs} bytes`);return us}function Gs(Gs,us,ns,cs){let Es=null,Ks=null,bs=null;try{Es=new Gs.Decoder,Ks=new Gs.DecoderBuffer,Ks.Ini … [truncated]
+     function xr(rr, Wr) {
+       return rr.getContext("2d", Wr)
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L27-L42` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L14-L26) · [Before (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L27-L42)

```diff
-     var Ps = Gs(100),
-       xs = Gs(6156),
-       qs = Gs(943);
-     const ks = 2;
-     const Qs = 1e3;
-     let Ms = null,
-       ls = null;
-     const Cs = [],
-       ms = [];
-     let gs = 0;
-     const rs = {
-       decodes: 0,
-       workersStarted: 0,
-       mostWorkers: 0
-     };
-     let Ds = null;
+     or.d(Wr, {
+       d: () => xr,
+       e: () => mr
+     })
+   },
+   39851: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => dr
+     });
+     const mr = 1 << 20,
+       xr = 1 << 21,
+       Vr = 1024,
+       Zr = 2048;
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L44-L72` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L28-L32) · [Before (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L44-L72)

```diff
-     function ys() {
-       if (!Ms) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: ss,
-         wasmBinaryUrl: ws
-       } = Ms;
-       return ls ??= (0, bs.D)(ws), ls.catch((() => {
-         ls = null
-       })), rs.workersStarted++, Promise.all([ls, (0, qs.o)()]).then((ws => {
-         let [Gs] = ws;
-         return new Promise(((ws, us) => {
-           const ns = new Us;
-           ns.onerror = ss => {
-             ns.onmessage = null, ns.onerror = null, ns.terminate(), us(new Error("Draco: the decode worker failed to start" + (ss.message ? `: ${ss.message}` : " (its script did not load)")))
-           }, ns.onmessage = ss => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+     function dr(rr, Wr, or) {
+       const dr = rr + mr,
+         Rr = Wr + Vr,
+         gr = or + mr;
+       return dr < 0 || dr >= xr || gr < 0 || gr >= xr || Rr < 0 || Rr >= Zr ? -1 : (dr * xr + gr) * Zr + Rr
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L75-L79` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L49) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L75-L79)

```diff
-     function Fs(ss) {
-       const ws = Cs.indexOf(ss); - 1 !== ws && Cs.splice(ws, 1);
-       const Gs = ms.shift();
-       Gs && Os(Gs)
-     }
+     function mr(rr) {}
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L81-L118` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L51) · [Before (L81-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L81-L118)

```diff
-     function zs(ss, ws) {
-       ss.busy = !0, ss.releaseTimer && (clearTimeout(ss.releaseTimer), ss.releaseTimer = null);
-       ss.worker.then((Gs => {
-         const us = gs++;
-         Gs.onmessage = ns => {
-           let {
-             data: cs
-           } = ns;
-           if (("decoded" === cs.id || "decodeError" === cs.id) && cs.seq === us) {
-             if (Gs.onmessage = null, Gs.onerror = null, "decoded" === cs.id) return rs.decodes++, ws.resolve({
-               indices: cs.indices,
-               attributes: cs.attributes,
-               totalVertices: cs.totalVertices
-             }), void(() => {
-               const ws = ms.shift();
-               ws ? zs(ss, ws) : (ss.busy = !1, ss.releaseTimer = setTimeout((() => {
- ... (22 more removed lines; see GitHub link above)
+     function xr(rr) {}
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L120-L137` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L53) · [Before (L120-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L120-L137)

```diff
-     function Os(ss) {
-       const ws = Cs.find((ss => !ss.busy));
-       if (ws) zs(ws, ss);
-       else {
-         if (Ds ??= (0, xs.g)() ? 1 : function(ss, ws) {
-             const Gs = ss ? Math.max(1, Math.min(Math.floor(.5 * ss), 4)) : 1;
-             return ws ? Math.min(Gs, ks) : Gs
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Ps.isMobile)()), Cs.length < Ds) {
-           const ws = {
-             worker: ys(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return Cs.push(ws), rs.mostWorkers = Math.max(rs.mostWorkers, Cs.length), void zs(ws, ss)
-         }
-         ms.push(ss)
- ... (2 more removed lines; see GitHub link above)
+     function Vr(rr) {}
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L139-L160` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L55) · [Before (L139-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L139-L160)

```diff
-     function Is(ss, ws, Gs) {
-       return new Promise(((us, ns) => {
-         Os({
-           data: new Int8Array(ss.buffer, ss.byteOffset, ss.byteLength).slice(),
-           attributeIds: ws,
-           expected: Gs,
-           resolve: us,
-           reject: ns
-         })
-       }))
-     }
-     var es = Gs(41351),
-       Bs = Gs(41363),
-       Hs = Gs(37560),
-       Ts = Gs(37553);
-     const hs = {
- ... (6 more removed lines; see GitHub link above)
+     function Zr(rr) {}
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L162-L363` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L57) · [Before (L162-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L162-L363)

```diff
-     function Ss(ss) {
-       const ws = (0, Ts.j)(ss.byteLength);
-       if (ws) throw new Hs.v(ws);
-       const {
-         json: Gs,
-         bin: us
-       } = (0, Hs.H)(ss), ns = (0, Ts.h)(Gs, us);
-       if (ns) throw new Hs.v(ns);
-       try {
-         return function(ss, ws) {
-           var Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs;
-           const Ms = new Map,
-             ls = Gs => {
-               let us = Ms.get(Gs);
-               if (!us) {
-                 var ns;
- ... (186 more removed lines; see GitHub link above)
+     function dr(rr) {}
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L365-L369` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L59) · [Before (L365-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L365-L369)

```diff
-     function Ws(ss, ws) {
-       var Gs;
-       const us = null !== (Gs = Rs.get(ss)) && void 0 !== Gs ? Gs : ws(ss);
-       return Rs.set(ss, us), us
-     }
+     function Rr(rr, Wr, or) {}
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L371-L377` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L61) · [Before (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L371-L377)

```diff
-     function Vs(ss) {
-       const ws = ss.bufferView,
-         Gs = 5125 === ss.componentType ? Uint32Array : Uint16Array,
-         us = ws.bytes.buffer,
-         ns = ws.bytes.byteOffset + (ss.byteOffset || 0);
-       return ns % Gs.BYTES_PER_ELEMENT !== 0 ? new Gs(us.slice(ns, ns + ss.count * Gs.BYTES_PER_ELEMENT), 0) : new Gs(us, ns, ss.count)
-     }
+     function gr(rr) {}
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L379-L389` → after: `L63-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L63-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L63-L183) · [Before (L379-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L379-L389)

```diff
-     function Ls(ss, ws) {
-       if (ss.min && ss.max) return [new Float64Array(ss.min), new Float64Array(ss.max)];
-       const Gs = ws.find((ss => {
-           let {
-             kind: ws
-           } = ss;
-           return "position" === ws
-         })),
-         us = Gs ? (0, Bs.j)(Gs, ss.count) : new Float32Array(0);
-       return (0, Bs.p)(us.length / 3, ((ss, ws) => us[3 * ss + ws]))
-     }
+     function Xr(rr) {}
+   },
+   39837: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Lr,
+       f: () => Ur,
+       i: () => yr,
+       j: () => wr,
+       m: () => Tr,
+       n: () => hr,
+       p: () => cr,
+       t: () => Kr,
+       u: () => Dr,
+       x: () => pr,
+       y: () => fr,
+       C: () => qr,
+ ... (105 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L392-L427` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L186-L189) · [Before (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L392-L427)

```diff
-       const ws = ss.attributes.map((ss => {
-           var ws, Gs;
-           let {
-             kind: us,
-             accessor: ns
-           } = ss;
-           const {
-             bufferView: cs,
-             numComponents: Es
-           } = ns;
-           if (!cs) {
-             return {
-               kind: us,
-               data: Ws(ns, (() => new Float32Array(Es * ns.count))),
-               offset: 0,
-               stride: 4 * Es,
- ... (20 more removed lines; see GitHub link above)
+       if (0 === rr) return dr;
+       const Wr = new Vr.e(mr.kc);
+       for (let or = 0; or < mr.kc; or++) Wr[or] = rr >>> 8 * or & 255;
+       return Wr
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L429` → after: `L191-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L191-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L191-L238) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L429)

```diff
-     const vs = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
+     class gr {
+       constructor(rr, Wr) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Zr(Wr, {
+           ptr: () => rr.iS(),
+           capacity: () => rr.Qrr(),
+           reserve: Wr => rr.jrr(Wr)
+         }), this.net = new Zr(Wr, {
+           ptr: () => rr.trr(),
+           capacity: () => rr.Grr(),
+           reserve: Wr => rr.rWr(Wr)
+         }), this.worker = new Zr(Wr, {
+           ptr: () => rr.fWr(),
+           capacity: () => rr.AWr(),
+           reserve: Wr => rr.WWr(Wr)
+         }), this.cmd = new Zr(Wr, {
+           ptr: () => rr.Zrr(),
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L432-L448` → after: `L241-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L241-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L241-L251) · [Before (L432-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L432-L448)

```diff
-       const Gs = ws.attributes.map((ss => {
-         let {
-           kind: ws,
-           data: Gs,
-           size: us,
-           byteOffset: ns,
-           byteStride: cs,
-           normalized: Es
-         } = ss;
-         return {
-           kind: ws,
-           data: Gs,
-           offset: ns,
-           stride: cs,
-           components: us,
-           glType: 5120 + vs.indexOf(Gs.constructor),
- ... (1 more removed lines; see GitHub link above)
+       rr.forEachWorkerOut(((or, xr, Vr) => {
+         if ((0, mr.ue)(or)) try {
+           var Zr;
+           null === (Zr = Wr.worldgen) || void 0 === Zr || Zr.take(or, Vr)
+         } catch (Rr) {
+           rr.crash(Fr, Rr)
+         } else try {
+           var dr;
+           null === (dr = Wr.mesh) || void 0 === dr || dr.take(or, xr, Vr)
+         } catch (Rr) {
+           rr.crash(cr, Rr)
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L450-L456` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L253) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L450-L456)

```diff
-       }));
-       return new Bs.g(Gs, ws.indices, ws.totalVertices, ...Ls(ss.position, Gs))
-     }
- 
-     function as(ss) {
-       const ws = ss.lastIndexOf("/");
-       return ws < 0 ? ss : ss.substring(ws + 1)
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L459-L461` → after: `L257-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L257-L264) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L459-L461)

```diff
-     function fs(ss) {
-       const ws = ss.lastIndexOf("/");
-       return ws < 0 ? "" : ss.substring(0, ws + 1)
+     function tr(rr, Wr) {
+       let or = !1;
+       const mr = () => {
+         or = !1, Wr()
+       };
+       return () => {
+         !or && rr.cursor >= Gr && (or = !0, queueMicrotask(mr))
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L465-L470` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L269-L276) · [Before (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L465-L470)

```diff
-       return ss.name || `node${ss.index}`
-     }
-     const Xs = {
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
-       },
+       return kr.has(rr.site) ? rr.error instanceof WebAssembly.RuntimeError || (0, xr.k)(rr.error) : !er.has(rr.site) && rr.error instanceof Error
+     }
+     const vr = "events",
+       Mr = [],
+       Jr = "debugLog",
+       qr = "terrainTextures",
+       Hr = "sunShadowTextures",
+       ur = "joinWarm",
```

#### 19. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L472-L476` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L278-L280) · [Before (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L472-L476)

```diff
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
+         Home: 0,
+         Play: 1,
+         Joined: 2
```

#### 20. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L478-L514` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L282) · [Before (L478-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L478-L514)

```diff
-       ds = {
-         9728: 1,
-         9729: 7,
-         9984: 4,
-         9985: 5,
-         9986: 8,
-         9987: 6
-       };
- 
-     function is(ss) {
-       var ws, Gs, us, ns;
-       const cs = null !== (ws = ss.minFilter) && void 0 !== ws ? ws : 9987;
-       return 9729 === (null !== (Gs = ss.magFilter) && void 0 !== Gs ? Gs : 9729) ? null !== (us = As[cs]) && void 0 !== us ? us : 3 : null !== (ns = ds[cs]) && void 0 !== ns ? ns : 4
-     }
-     const sw = {
-       33071: 0,
- ... (21 more removed lines; see GitHub link above)
+       Yr = new TextDecoder;
```

#### 21. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L517-L523` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L285-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L285-L298) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L517-L523)

```diff
-       let {
-         translation: Gs,
-         rotation: us,
-         scale: ns
-       } = ss;
-       const cs = new Float32Array(16);
-       return (0, es.b)(ns, 0, us, 0, Gs, 0, cs), ws && (0, es.k)(cs, ws, 0, cs), cs
+       const {
+         site: or,
+         error: xr,
+         header: Vr
+       } = rr, Zr = Vr ? (0, mr.ne)(Vr.lastError) : "noFrame", dr = `CORE-${or===zr?Zr:or}`, Rr = null === xr || void 0 === xr ? "" : ` ${(0,nr.j)(xr)}`, gr = {
+         site: or,
+         wasmBuild: Wr.wasm,
+         clientVersion: Wr.client
+       };
+       return Vr && (gr.status = String(Vr.status), gr.lastError = Zr, gr.lastErrorCode = String(Vr.lastError), gr.lastErrorDetail = String(Vr.lastErrorDetail), gr.errorCount = String(Vr.errorCount), gr.frameIndex = String(Vr.frameIndex), gr.tickIndex = String(Vr.tickIndex)), {
+         code: dr,
+         message: `core ${or}, last error ${Zr};${Rr}`,
+         details: gr
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L526-L567` → after: `L301-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L301-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L301-L326) · [Before (L526-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L526-L567)

```diff
-       constructor(ss, ws, Gs, us) {
-         this.model = ss, this.decode = ws, this.fileInfo = Gs, this.uniqueRootUrl = us, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const ns = new Set,
-           cs = (ws, Gs) => {
-             const us = ss.nodes[ws];
-             if (this.parents.has(us)) throw new Hs.n(`/nodes/${ws}: Invalid recursive node hierarchy`);
-             this.parents.set(us, Gs);
-             const Es = null === us.mesh ? [] : ss.meshes[us.mesh].primitives,
-               Ks = Es.map((ss => {
-                 const ws = Es.length > 1;
-                 return {
-                   name: ws ? `${Ns(us)}_primitive${ss.index}` : Ns(us),
-                   node: us,
-                   primitive: ss,
-                   part: ws,
-                   geometry: null
- ... (26 more removed lines; see GitHub link above)
+       constructor(rr, Wr, or) {
+         let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this.core = rr, this.memory = Wr, this.handlers = or, this.webGpu = mr, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
+           ptr: 0,
+           len: 0,
+           net: Mr,
+           netOffsets: this.netOffsets,
+           kind: "none"
+         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new gr(rr, Wr)
+       }
+       get netKeptFrames() {
+         return this.keptFrames
+       }
+       get netWrittenSinceFrame() {
+         return this.rings.net.cursor - this.netKept
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L569-L574` → after: `L328-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L328-L333) · [Before (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L569-L574)

```diff
-       meshesUnder(ss) {
-         const ws = this.model.nodes.filter((ss => this.uses.has(ss)));
-         for (const us of ws) {
-           const ws = this.uses.get(us),
-             Gs = ws.find((ws => ws.name === ss));
-           if (Gs) return 1 === ws.length ? this.subtree(us) : this.own.get(us).includes(Gs) ? [Gs] : []
+       renderMid(rr) {
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return mr.$b.Refused;
+         try {
+           return this.core.mE(rr, this.rings.input.cursor)
+         } catch (Wr) {
+           return this.crash(Ur, Wr), mr.$b.Refused
```

#### 24. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L579-L580` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L336-L342) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L579-L580)

```diff
-       subtree(ss) {
-         return [...this.own.get(ss), ...ss.children.flatMap((ss => this.subtree(this.model.nodes[ss])))]
+       midRefusal(rr) {
+         if (this.stopped || this.drawsHeld || void 0 === this.core.hrr) return Nr;
+         try {
+           return this.core.hrr(rr)
+         } catch (Wr) {
+           return this.crash(Ur, Wr), Nr
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L582-L588` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L344-L345) · [Before (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L582-L588)

```diff
-       worldMatrix(ss, ws, Gs) {
-         let us = nw(uw(ws ? Xs : {}), null);
-         const ns = [];
-         for (let Es = ss.part ? ss.node : this.parentOf(ss.node); Es; Es = this.parentOf(Es)) ns.unshift(Es);
-         for (const Es of ns) us = nw(uw(Es), us);
-         const cs = uw(ss.part ? {} : ss.node);
-         return void 0 !== Gs && cs.scale.fill(Gs), nw(cs, us)
+       get isStopped() {
+         return this.stopped
```

#### 26. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L590-L605` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L347) · [Before (L590-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L590-L605)

```diff
-       floats(ss) {
-         const {
-           vertexAttributes: ws,
-           vertexCount: Gs
-         } = ss.geometry;
-         return new Map(ws.map((ss => [ss.kind, (0, Bs.j)(ss, Gs)])))
-       }
-       imageUrl(ss) {
-         return function(ss, ws, Gs) {
-           let {
-             name: us
-           } = ws;
-           return `data:${ss}${us}#image${Gs}`
-         }(this.uniqueRootUrl, this.fileInfo, ss)
-       }
-       textureDesc(ss, ws) {
+       frame(rr, Wr) {
```

#### 27. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L607-L610` → after: `L349-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L349-L351) · [Before (L607-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L607-L610)

```diff
-         let {
-           texture: us,
-           transform: ns
-         } = ss;
+         let Vr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+         if (!this.writePendingInput()) return !1;
```

#### 28. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L612-L649` → after: `L353-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L353-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L353-L377) · [Before (L612-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L612-L649)

```diff
-           sampler: cs,
-           image: Es
-         } = this.model.textures[us], {
-           bufferView: Ks,
-           mimeType: bs,
-           name: os
-         } = this.model.images[Es], Zs = ns && {
-           ...ns.offset ? {
-             uOffset: ns.offset[0],
-             vOffset: ns.offset[1]
-           } : {},
-           uRotationCenter: 0,
-           vRotationCenter: 0,
-           ...ns.rotation ? {
-             wAng: -ns.rotation
-           } : {},
- ... (22 more removed lines; see GitHub link above)
+           input: Zr,
+           net: dr,
+           worker: Rr,
+           cmd: gr
+         } = this.rings, Xr = dr.cursor, nr = Wr && !this.drawsHeld;
+         let Sr = mr.Q.Fatal;
+         const Nr = Zr.cursor,
+           Dr = Rr.cursor,
+           pr = gr.cursor;
+         let Lr, lr = null;
+         const Qr = this.handlers.onSends;
+         try {
+           const Wr = (nr ? mr.ob.Draws : 0) | (Vr ? mr.ob.NetAll : 0) | (Qr ? mr.ob.StopForSends : 0);
+           Sr = (0, Br.d)((() => {
+             let or = this.core.frame(rr, Nr, dr.cursor, Dr, Wr, pr);
+             for (; or === mr.Bd && Qr;) {
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L652-L676` → after: `L380-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L380-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L380-L414) · [Before (L652-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L652-L676)

```diff
-       }
-     }
-     async function Jw(ss, ws, Gs, us, ns, cs) {
-       let Es = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const Ks = function(ss, ws, Gs) {
-           return "string" !== typeof ws ? {
-             url: "",
-             rootUrl: ss,
-             name: Gs()
-           } : ws ? ws.startsWith("data:") ? {
-             url: ws,
-             rootUrl: ss,
-             name: ""
-           } : ss ? {
-             url: ss + ws,
-             rootUrl: ss,
- ... (9 more removed lines; see GitHub link above)
+         this.coreReturnedMs = performance.now(), Lr ??= null === (or = this.gameHost) || void 0 === or ? void 0 : or.takeFault();
+         const Fr = this.stopped || null !== lr || void 0 !== Lr;
+         this.rings.reset(Fr ? Zr.cursor : Nr, Fr ? Rr.cursor : Dr, Fr ? gr.cursor : pr);
+         const Ar = null === lr && void 0 === Lr,
+           fr = Ar && !this.stopped && Sr === mr.Q.Fatal && 0 === this.core.CN(),
+           wr = Ar && !fr ? this.headerView() : null,
+           Or = fr ? {
+             ...null !== (kr = this.lastHeader) && void 0 !== kr ? kr : (0, mr.Ke)(new Uint32Array(mr.tb)),
+             status: mr.Q.Fatal,
+             lastError: mr.N.CoreBusy,
+             lastErrorDetail: 0
+           } : null === wr ? null : (0, mr.Ke)(wr);
+         var kr;
+         null !== Or && (this.lastHeader = Or);
+         const hr = null !== Or && Sr !== mr.Q.Fatal,
+           cr = hr && null !== wr ? wr[mr.wb.NetInKept] : 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L678-L715` → after: `L416-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L416-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L416-L427) · [Before (L678-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L678-L715)

```diff
-         }(Gs, ss, ns),
-         bs = {};
-       ws.addPendingData(bs);
-       try {
-         const Gs = Ss(await async function(ss, ws) {
-             return "string" !== typeof ws ? ws : ss.url.startsWith("data:") ? (0, Hs.B)(ss.url) : await (0, Hs.E)(ss.url)
-           }(Ks, ss)),
-           bs = new Ew(Gs, us, Ks, function(ss, ws) {
-             let {
-               rootUrl: Gs,
-               name: us
-             } = ss;
-             return !Gs.startsWith("file:") && us ? Gs : `${Gs}${ws()}/`
-           }(Ks, ns));
-         return await cs(bs), ws.importedMeshesFiles && (ws.loadingPluginName = "iL", Es && ws.importedMeshesFiles.push(Ks.url)), bs
-       } finally {
- ... (22 more removed lines; see GitHub link above)
+           return this.handEnvEvents()
+         }
+         for (const mr of er) {
+           if (this.stopped) return !1;
+           try {
+             var vr, Jr;
+             null === (vr = (Jr = this.handlers).onNetEvent) || void 0 === vr || vr.call(Jr, mr)
+           } catch (qr) {
+             return this.crashOn(Cr, qr), !1
+           }
+         }
+         return this.handEnvEvents()
```

#### 31. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L717-L719` → after: `L429-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L429-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L429-L448) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L717-L719)

```diff
-       viewBytes(ss) {
-         let ws = this.viewData.get(ss.index);
-         return ws || (ws = this.bufferData.then((() => ss.bytes)), this.viewData.set(ss.index, ws)), ws
+       handEnvEvents() {
+         for (const Vr of this.graceEvents) {
+           if (this.stopped) return !1;
+           try {
+             var rr, Wr;
+             null === (rr = (Wr = this.handlers).onReconnectGrace) || void 0 === rr || rr.call(Wr, Vr)
+           } catch (xr) {
+             return this.crashOn(Cr, xr), !1
+           }
+         }
+         for (const Vr of this.envEvents) {
+           if (this.stopped) return !1;
+           try {
+             var or, mr;
+             null === (or = (mr = this.handlers).onEnvEvent) || void 0 === or || or.call(mr, Vr)
+           } catch (xr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L721-L723` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L450-L451) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L721-L723)

```diff
-       viewBuffer(ss) {
-         let ws = this.viewBuffers.get(ss.index);
-         return ws || (ws = this.viewBytes(ss).then((ss => new((0, Kw.b)().oo)(this.Zq.NP(), ss, !1))), this.viewBuffers.set(ss.index, ws)), ws
+       setEventWalker(rr) {
+         this.eventWalker = rr
```

#### 33. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L725` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L453-L454) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L725)

```diff
-       vertexBuffer(ss, ws) {
+       writePendingInput() {
+         if (this.stopped) return !1;
```

#### 34. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L727-L763` → after: `L456-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L456-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L456-L468) · [Before (L727-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L727-L763)

```diff
-           kind: Gs,
-           data: us
-         } = ws, ns = `${ss.index}:${Gs}`;
-         let cs = this.vertexBuffers.get(ns);
-         if (!cs) {
-           const Es = ss.bufferView;
-           cs = Es ? this.viewBuffer(Es).then((ss => this.layoutVertexBuffer(ss, ws))) : Promise.resolve(us).then((ss => new((0, Kw.b)().VertexBuffer)(this.Zq.NP(), ss, Gs, !1))), this.vertexBuffers.set(ns, cs)
-         }
-         return cs
-       }
-       layoutVertexBuffer(ss, ws) {
-         let {
-           kind: Gs,
-           offset: us,
-           stride: ns,
-           components: cs,
- ... (21 more removed lines; see GitHub link above)
+           input: rr
+         } = this.rings;
+         try {
+           const Wr = this.unsentUiPrefs;
+           Wr && rr.writeRecord(mr.Ib.UiPrefs, 0, Wr.nametagCutDistance, 0, (0, mr.Oe)(Wr)) && (this.unsentUiPrefs = null);
+           const or = this.unsentEnvPrefs;
+           or && rr.writeRecord(mr.Ib.EnvPrefs, (0, mr.qe)(or), or.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
+           const xr = this.unsentLookPrefs;
+           xr && rr.writeRecord(mr.Ib.Sensitivity, 0, xr.mouse, xr.touch, (0, Sr.g)(xr.fovPercent)) && (this.unsentLookPrefs = null);
+           let Vr = 0;
+           for (const {
+               aux: mr,
+               payload: Zr
```

#### 35. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L765-L790` → after: `L470-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L470-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L470-L475) · [Before (L765-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L765-L790)

```diff
-             const cs = Ys(ws, ns);
-             if (us) return cs;
-             const Es = ow(ws.position),
-               Ks = new((0, Kw.b)().MirroredGeometry)(Gs.name, this.Zq);
-             Es && (Ks._boundingInfo = Es, Ks.useBoundingInfoFromGeometry = !0), cs.indexData && Ks.setIndices(cs.indexData);
-             for (const ss of cs.vertexAttributes) Ks.setVerticesBuffer(this.layoutVertexBuffer(ss.data, ss), cs.vertexCount);
-             return Ks.link(cs), Ks
-           })), this.dracoGeometry.set(cs.bufferView.index, Es)), Es
-         }
-         const Es = [],
-           Ks = ps(ws);
-         if (us) return Gs.isUnIndexed = !Ks.indexData, Gs.hasVertexAlpha = (0, bw.g)(ws), Promise.resolve(Ks);
-         const bs = new((0, Kw.b)().MirroredGeometry)(Gs.name, this.Zq),
-           {
-             indexData: os
-           } = Ks;
- ... (10 more removed lines; see GitHub link above)
+             of this.unsentOptions) {
+             if (!rr.writeOptions(mr, Zr)) {
+               if (rr.cursor > 0) break;
+               this.optionsDropped++
+             }
+             Vr++
```

#### 36. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L792-L794` → after: `L477-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L477-L481) · [Before (L792-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L792-L794)

```diff
-           bs.setVerticesBuffer(ss, Ks.vertexCount)
-         })));
-         return (0, bw.g)(ws) && (Gs.hasVertexAlpha = !0), Promise.all(Es).then((() => (bs.link(Ks), bs)))
+           Vr > 0 && this.unsentOptions.splice(0, Vr)
+         } catch (Wr) {
+           return this.crash(pr, Wr), !1
+         }
+         return !0
```

#### 37. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L796-L815` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L483-L484) · [Before (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L796-L815)

```diff
-     }
-     var Pw, xw = Gs(41273),
-       qw = Gs(41090),
-       kw = Gs(41899),
-       Qw = Gs(41183),
-       Mw = Gs(41250),
-       lw = Gs(2998),
-       Cw = Gs(41214);
- 
-     function mw(ss, ws) {
-       ss.metadata = ss.metadata || {};
-       const Gs = ss._internalMetadata = ss._internalMetadata || {},
-         us = Gs.iL = Gs.iL || {};
-       (us.pointers = us.pointers || []).push(ws)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       setHoldDraws(rr) {
+         this.drawsHeld = rr
```

#### 38. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L817-L834` → after: `L486-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L486-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L486-L488) · [Before (L817-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L817-L834)

```diff
-     }
- 
-     function rw(ss, ws) {
-       ws.position = ss.translation ? qw.AP.FromArray(ss.translation) : qw.AP.Zero(), ws.rotationQuaternion = ss.rotation ? qw.Quaternion.FromArray(ss.rotation) : qw.Quaternion.Identity(), ws.Ro = ss.scale ? qw.AP.FromArray(ss.scale) : qw.AP.One()
-     }
-     class Dw {
-       constructor(ss, ws) {
-         if (this.Zq = ss, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, ws) {
-           const ws = ss.NP(),
-             Gs = ss.VY.add((() => {
-               this.dispose()
-             })),
-             us = ws.fP.add((() => {
-               for (const ss of [...this.geometries, ...this.meshes, ...this.textures]) ss._rebuild()
-             }));
-           this.release = () => {
- ... (2 more removed lines; see GitHub link above)
+       setUiPrefs(rr) {
+         this.unsentUiPrefs = {
+           ...rr
```

#### 39. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L837-L847` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L491-L493) · [Before (L837-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L837-L847)

```diff
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
-       }
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const ss of this.meshes) this.Zq.xJs(ss);
-           for (const ss of this.materials) this.Zq.addMaterial(ss);
-           for (const ss of this.geometries) this.Zq.addGeometry(ss);
-           for (const ss of this.transformNodes) this.Zq.addTransformNode(ss);
-           for (const ss of this.textures) this.Zq.addTexture(ss)
+       setEnvPrefs(rr) {
+         this.unsentEnvPrefs = {
+           ...rr
```

#### 40. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L850-L854` → after: `L496-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L496-L498) · [Before (L850-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L850-L854)

```diff
-       dispose() {
-         var ss;
-         for (const ws of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const ss of ws.slice()) ss.dispose();
-           ws.length = 0
+       setLookPrefs(rr) {
+         this.unsentLookPrefs = {
+           ...rr
```

#### 41. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L858-L861` → after: `L501-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L501-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L501-L505) · [Before (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L858-L861)

```diff
-     }
-     class yw {
-       constructor(ss, ws, Gs, us, ns, cs, Es) {
-         this.asset = ss, this.Zq = ws, this.tree = Gs, this.geometryData = ns, this.materials = cs, this.lite = Es, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = us ? Gs : null
+       queueOptions(rr, Wr) {
+         return !this.isStopped && (Wr.byteLength > mr.tc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
+           aux: rr,
+           payload: Wr
+         }), !0))
```

#### 42. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L863-L872` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L507-L508) · [Before (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L863-L872)

```diff
-       create(ss) {
-         if (this.lite) return ss();
-         const ws = this.Zq;
-         ws._blockEntityCollection = !!this.container;
-         try {
-           const ws = ss();
-           return this.container && (ws._parentContainer = this.container), ws
-         } finally {
-           ws._blockEntityCollection = !1
-         }
+       setChunkCap(rr) {
+         return this.callCore("setChunkCap", null, (Wr => Wr.XWr(rr)))
```

#### 43. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L874-L875` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L510-L512) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L874-L875)

```diff
-       node(ss, ws) {
-         return this.create((() => this.lite ? ws ? (0, kw.f)(this.lite, ss) : (0, kw.x)(this.lite, ss) : ws ? new((0, Kw.b)().Mesh)(ss, this.Zq) : new((0, Kw.b)().TransformNode)(ss, this.Zq)))
+       shedMemory(rr) {
+         const Wr = this.callCore("shedMemory", null, (Wr => Wr.LWr(rr)));
+         return 0 === Wr ? null : Wr
```

#### 44. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L877-L883` → after: `L514-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L514-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L514-L615) · [Before (L877-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L877-L883)

```diff
-       async load() {
-         var ss;
-         this.asset.model.json.nodes && this.createRoot();
-         const ws = this.lite ? null : this.Zq,
-           Gs = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.blockMaterialDirtyMechanism) && void 0 !== ss && ss;
-         let us;
-         ws && (ws.blockMaterialDirtyMechanism = !0);
+       releaseLeftGame() {
+         this.callCore("releaseLeftGame", void 0, (rr => {
+           rr.urr()
+         }))
+       }
+       addDistanceInUse() {
+         const rr = this.callCore("addDistanceInUse", null, (rr => rr.B3()));
+         return 0 === rr ? null : rr
+       }
+       setChunkAddDistance(rr, Wr) {
+         return this.callCore("setChunkAddDistance", !1, (or => or.gWr(rr, Wr)))
+       }
+       setGameHost(rr) {
+         return this.callCore("setGameHost", !1, (Wr => (Wr.Krr(rr), this.gameHost = rr, !0)))
+       }
+       setAntiCheatProbes(rr) {
+ ... (86 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L885-L887` → after: `L617-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L617-L619) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L885-L887)

```diff
-           us = this.loadScene()
-         } finally {
-           null === ws || void 0 === ws || ws._forceBlockMaterialDirtyMechanism(Gs)
+           return or(this.core)
+         } catch (mr) {
+           return this.crash(rr, mr), Wr
```

#### 46. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L889-L902` → after: `L621-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L621-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L621-L723) · [Before (L889-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L889-L902)

```diff
-         await us;
-         const {
-           root: ns,
-           tree: cs
-         } = this;
-         ns && (ns.Rm(!0), cs.meshes.push(ns), cs.rootNodes.push(ns));
-         for (const Ks of this.asset.model.nodes) {
-           const ss = this.nodeObjects.get(Ks.index);
-           ss && ["TransformNode", "LiteNode"].includes(ss.getClassName()) && cs.transformNodes.push(ss);
-           for (const ws of null !== (Es = this.nodePrimitives.get(Ks.index)) && void 0 !== Es ? Es : []) {
-             var Es;
-             cs.meshes.push(ws);
-             const ss = ws.geometry;
-             ss && !cs.geometries.includes(ss) && cs.geometries.push(ss)
+       }
+       readEvents(rr) {
+         this.netOffsets.length = 0;
+         const Wr = this.headerView(),
+           or = Wr[mr.wb.EventsPtr],
+           xr = Wr[mr.wb.EventsLen];
+         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === xr) return Mr;
+         const Vr = [],
+           Zr = this.memory().buffer;
+         if (or % 4 !== 0 || or + xr > Zr.byteLength) return this.crash(vr, `events of ${xr} bytes at ${or} outside ${Zr.byteLength} bytes of memory`), Mr;
+         const dr = new DataView(Zr, or, xr),
+           Rr = this.rings.net,
+           gr = (Wr, or) => Wr + or <= rr ? Rr.copyWritten(Wr, or) : null;
+         let Xr = 0;
+         for (; Xr < xr;) {
+           const rr = Xr + mr.bb,
+ ... (87 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L906-L939` → after: `L729-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L729-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L729-L736) · [Before (L906-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L906-L939)

```diff
-       createRoot() {
-         const ss = this.node("__root__", !0);
-         this.root = ss, ss.Rm(!1), this.Zq.useRightHandedSystem || rw(Xs, ss)
-       }
-       loadScene() {
-         const ss = [];
-         for (const ws of this.asset.model.rootNodes) ss.push(this.loadNode(this.asset.model.nodes[ws], (ss => {
-           ss.parent = this.root
-         })));
-         return ss.push(Promise.resolve()), Promise.all(ss).then((() => {}))
-       }
-       loadNode(ss, ws) {
-         const Gs = `/nodes/${ss.index}`,
-           us = [],
-           ns = ns => {
-             if (mw(ns, Gs), rw(ss, ns), ss.hasCamera && !this.Zq.useRightHandedSystem) {
- ... (18 more removed lines; see GitHub link above)
+       takeSends(rr) {
+         this.atSendsStop = !0;
+         try {
+           rr()
+         } catch (Wr) {
+           this.crashOn(Or, Wr)
+         } finally {
+           this.atSendsStop = !1
```

#### 48. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L941-L946` → after: `L738-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L738-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L738-L743) · [Before (L941-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L941-L946)

```diff
-         return Promise.all(us).then((() => {
-           for (const Gs of null !== (ws = this.nodePrimitives.get(ss.index)) && void 0 !== ws ? ws : []) {
-             var ws;
-             Zw(Gs)
-           }
-           return this.nodeObjects.get(ss.index)
+         return !this.stopped
+       }
+       forEachNetOut(rr) {
+         this.forEachOut(lr, "net-out", mr.wb.NetOutPtr, mr.wb.NetOutLen, mr.nc, 0, ((Wr, or, xr, Vr) => {
+           const Zr = (0, mr.Ce)(or);
+           Zr === mr.oc.Frame ? rr((0, mr.ye)(or), xr) : this.crash(lr, `net-out record at ${Vr} is kind ${Zr}, not a frame`)
```

#### 49. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L949-L967` → after: `L746-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L746-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L746-L751) · [Before (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L949-L967)

```diff
-       loadMesh(ss, ws, Gs, us) {
-         const ns = [],
-           cs = Ns(ws);
-         if (1 === Gs.primitives.length) {
-           const us = Gs.primitives[0];
-           ns.push(this.loadPrimitive(`${ss}/primitives/${us.index}`, cs, us, (ss => {
-             this.nodeObjects.set(ws.index, ss), this.nodePrimitives.set(ws.index, [ss])
-           })))
-         } else {
-           const us = this.node(cs, !1);
-           this.nodeObjects.set(ws.index, us);
-           const Es = [];
-           this.nodePrimitives.set(ws.index, Es);
-           for (const ws of Gs.primitives) ns.push(this.loadPrimitive(`${ss}/primitives/${ws.index}`, `${cs}_primitive${ws.index}`, ws, (ss => {
-             ss.parent = us, Es.push(ss)
-           })))
- ... (3 more removed lines; see GitHub link above)
+       forEachWorkerOut(rr) {
+         this.forEachOut(Qr, "worker-out", mr.wb.WorkerOutPtr, mr.wb.WorkerOutLen, mr.Td, 4, ((Wr, or, xr, Vr) => {
+           const Zr = 255 & Wr,
+             dr = Zr === mr.ge.Init ? this.initOf(xr, Vr) : xr;
+           null !== dr && rr(Zr, Wr >>> 8 & 16777215, dr)
+         }))
```

#### 50. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L969-L983` → after: `L753-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L753-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L753-L776) · [Before (L969-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L969-L983)

```diff
-       loadPrimitive(ss, ws, Gs, us) {
-         const ns = [],
-           cs = this.node(ws, !0);
-         if (cs.sideOrientation = this.Zq.useRightHandedSystem ? Qw.b.CounterClockWiseSideOrientation : Qw.b.ClockWiseSideOrientation, ns.push(this.geometryData.load(ss, Gs, cs).then((ss => {
-             if ((0, jw.g)(cs)) {
-               var ws, Gs;
-               const us = ss;
-               cs.replaceModel(us, Int32Array.of(0, null !== (ws = null === (Gs = us.indexData) || void 0 === Gs ? void 0 : Gs.length) && void 0 !== ws ? ws : us.vertexCount, 0, us.vertexCount))
-             } else this.create((() => (ss.applyToMesh(cs), ss)))
-           }))), this.materials) {
-           const ss = 0 === Gs.mode ? Qw.b.PointListDrawMode : Qw.b.TriangleFillMode,
-             ws = null === Gs.material ? null : this.asset.model.materials[Gs.material];
-           ns.push(this.loadMaterial(ws, ss, (ss => {
-             cs.material = ss
-           })))
+       initOf(rr, Wr) {
+         const or = this.memory().buffer;
+         if (rr.byteLength !== mr.Ab) return this.crash(Qr, `worker-out Init record at ${Wr} is ${rr.byteLength} bytes, not a view`), null;
+         const xr = new DataView(rr.buffer, rr.byteOffset, mr.Ab),
+           Vr = xr.getUint32(0, !0),
+           Zr = xr.getUint32(4, !0);
+         return Vr + Zr > or.byteLength ? (this.crash(Qr, `worker-out Init record at ${Wr} names ${Zr} bytes at ${Vr} outside ${or.byteLength} bytes of memory`), null) : new Uint8Array(or, Vr, Zr)
+       }
+       forEachOut(rr, Wr, or, xr, Vr, Zr, dr) {
+         if (!this.headerReadable()) return;
+         const Rr = this.headerView(),
+           gr = Rr[or],
+           Xr = Rr[xr];
+         if (0 === Xr) return;
+         const nr = this.memory().buffer;
+         if (gr % 4 !== 0 || gr + Xr > nr.byteLength) return void this.crash(rr, `${Wr} of ${Xr} bytes at ${gr} outside ${nr.byteLength} bytes of memory`);
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L987-L1025` → after: `L779-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L779-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L779-L794) · [Before (L987-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L987-L1025)

```diff
-       loadMaterial(ss, ws, Gs) {
-         var us;
-         const ns = `${null!==(us=null===ss||void 0===ss?void 0:ss.index)&&void 0!==us?us:"default"}:${ws}`;
-         let cs = this.materialData.get(ns);
-         return cs || (cs = this.createMaterial(ss, ws), this.materialData.set(ns, cs)), Gs(cs.material), cs.promise
-       }
-       createMaterial(ss, ws) {
-         const Gs = ss ? ss.name || `material${ss.index}` : "__GLTFLoader._default",
-           {
-             style: us,
-             unlit: ns
-           } = this.materials;
-         let cs;
-         const Es = this.create((() => {
-           const Es = (0, Cw.c)({
-             name: Gs,
- ... (23 more removed lines; see GitHub link above)
+       forEachEvent(rr) {
+         if (this.stopped || null === this.lastHeader) return;
+         const Wr = this.headerView(),
+           or = Wr[mr.wb.EventsPtr],
+           xr = Wr[mr.wb.EventsLen];
+         if (0 === xr) return;
+         const Vr = this.memory().buffer;
+         if (or % 4 !== 0 || or + xr > Vr.byteLength) return void this.crash(vr, `events of ${xr} bytes at ${or} outside ${Vr.byteLength} bytes of memory`);
+         const Zr = new DataView(Vr, or, xr);
+         let dr = 0;
+         for (; dr < xr;) {
+           const Wr = dr + mr.bb,
+             or = Wr <= xr ? Zr.getUint32(dr, !0) : -1,
+             Vr = or >>> 16;
+           if (or < 0 || Vr > xr - Wr) return void this.crash(vr, `event record at ${dr} overruns its ${xr} bytes`);
+           rr(65535 & or, Zr, Wr, Vr), dr = Wr + (0, mr.Je)(Vr)
```

#### 52. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1030-L1033` → after: `L850-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L850-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L850-L853) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1030-L1033)

```diff
-     function Fw() {
-       xw.h.dracoDecodes = rs.decodes, xw.h.dracoWorkersStarted = rs.workersStarted, xw.h.dracoMostWorkers = rs.mostWorkers
-     }
-     async function zw(ss, ws, Gs, ns, cs) {
+     function Vr(rr) {
+       xr = {
+         scanned: !1
+       };
```

#### 53. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1035-L1042` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L855) · [Before (L1035-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1035-L1042)

```diff
-         return await async function(ss, ws, Gs, ns, cs, Es) {
-           var Ks;
-           let bs;
-           const os = null === (Ks = (0, lw.i)()) || void 0 === Ks ? void 0 : Ks.Vo,
-             Zs = null !== os && void 0 !== os && os.Mx && ws === os.RY() ? os : null,
-             Us = cs && !Zs;
-           return await Jw(ss, ws, Gs, ns, us.e, (ss => (bs = new Dw(ws, Us), new yw(ss, ws, bs, Us, new Uw(ws, ns), Es, Zs).load())), !cs), bs
-         }(ss, ws, Gs, Is, ns, cs)
+         return rr()
```

#### 54. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1044` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L857) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1044)

```diff
-         Fw()
+         xr = null
```

#### 55. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1047-L1052` → after: `L860-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L860-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L860-L884) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1047-L1052)

```diff
-     async function Ow(ss, ws, Gs, ns) {
-       try {
-         return await Jw(ss, ws, Gs, Is, us.e, (ss => ns(ss, new Uw(ws, Is))))
-       } finally {
-         Fw()
-       }
+ 
+     function Zr() {
+       const rr = xr;
+       if (null === rr) return (0, mr.d)();
+       const Wr = (0, mr.d)(!rr.scanned);
+       return rr.scanned = !0, Wr
+     }
+   },
+   39964: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr
+     });
+     const mr = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+ ... (9 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1054-L1056` → after: `L886-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L886-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L886-L893) · [Before (L1054-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1054-L1056)

```diff
-     Pw = Ks, Ms || (Ms = {
-       scriptUrl: new URL(Pw.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(Pw.wasmBinaryUrl, location.href).href
+ 
+     function Vr(rr) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
+     }
+     or.d(Wr, {
+       c: () => Vr,
+       d: () => mr,
+       g: () => xr
```

#### 57. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1059-L1061` → after: `L896-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L896-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L896-L926) · [Before (L1059-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1059-L1061)

```diff
-   39478: ss => {
-     ss.exports = function(ss, ws, Gs, us) {
-       var ns = self || window;
+   39539: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       g: () => Vr,
+       j: () => gr
+     });
+     var mr = or(8);
+     const xr = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function Vr(rr) {
+       if (rr instanceof WebAssembly.RuntimeError) return !0;
+       const Wr = rr instanceof Error ? rr.stack : void 0;
+       return "string" === typeof Wr && xr.test(Wr)
+     }
+     const Zr = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1063-L1079` → after: `L928-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L928-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L928-L935) · [Before (L1063-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1063-L1079)

```diff
-         try {
-           var cs;
-           try {
-             cs = new ns.Blob([ss])
-           } catch (os) {
-             (cs = new(ns.BlobBuilder || ns.WebKitBlobBuilder || ns.MozBlobBuilder || ns.MSBlobBuilder)).append(ss), cs = cs.getBlob()
-           }
-           var Es = ns.URL || ns.webkitURL,
-             Ks = Es.createObjectURL(cs),
-             bs = new ns[ws](Ks, Gs);
-           return Es.revokeObjectURL(Ks), bs
-         } catch (os) {
-           return new ns[ws]("data:application/javascript,".concat(encodeURIComponent(ss)), Gs)
-         }
-       } catch (os) {
-         if (!us) throw Error("Inline worker is not supported");
- ... (1 more removed lines; see GitHub link above)
+         Wr = String(rr)
+       } catch {}
+       if ("[object Object]" !== Wr) return Wr;
+       try {
+         var or, mr;
+         return null !== (or = null === (mr = JSON.stringify(rr)) || void 0 === mr ? void 0 : mr.slice(0, Rr)) && void 0 !== or ? or : Wr
+       } catch {
+         return Wr
```

#### 59. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1083-L1084` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L939-L940) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1083-L1084)

```diff
-   57407: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+   39691: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 60. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L1086-L1087` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/272.js#L942-L943) · [Before (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/272.js#L1086-L1087)

```diff
-   57404: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+   39699: (rr, Wr, or) => {
+     rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   57413: (ss, ws, Gs) => {
+   39555: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/273.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/273.js#L6)

```diff
-       default: () => cs
+       ITEM_FILES_WITHOUT_SPRITE: () => dr,
+       ITEM_SPRITES: () => Vr,
+       ITEM_SPRITES_WITHOUT_FILE: () => Zr,
+       ITEM_SPRITE_RUNS: () => xr,
+       MAX_SPRITE_ITEM_ID: () => mr
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8-L37` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/273.js#L12-L16) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/273.js#L8-L37)

```diff
-     var us = Gs(39478),
-       ns = Gs.n(us);
- 
-     function cs() {
-       return ns()('/*! For license information please see usu52f.procGen.worker.e80b586e.worker.js.LICENSE.txt */\n(()=>{var ss={59:ss=>{const ws="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Gs=()=>ws.now(),us=ss=>ss===1/0||(ss= … [truncated]
-     }
-   },
-   39478: ss => {
-     ss.exports = function(ss, ws, Gs, us) {
-       var ns = self || window;
-       try {
-         try {
-           var cs;
-           try {
-             cs = new ns.Blob([ss])
-           } catch (os) {
- ... (14 more removed lines; see GitHub link above)
+     const mr = 10217,
+       xr = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Vr = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Zr = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       dr = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/274.js#L4)

```diff
-   57421: (ss, ws, Gs) => {
+   39599: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/274.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/274.js#L6)

```diff
-       default: () => cs
+       rasterNametag: () => Zr
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L12` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/274.js#L8-L34) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/274.js#L8-L12)

```diff
-     var us = Gs(39478),
-       ns = Gs.n(us);
- 
-     function cs() {
-       return ns()('(()=>{var ss={14:(ss,ws,Gs)=>{ss.exports=Gs.p+"static/media/bloxd_wasm_bg.5ddcb1db782658b6da39.wasm"},19:(ss,ws,Gs)=>{ss.exports=Gs.p+"static/media/bloxd_wasm_textures_bg.d99ab6fb43a4de6a1b63.wasm"},9:(ss,ws,Gs)=>{ss.exports=Gs.p+"static/media/zstdDecodeWorker. … [truncated]
+     var mr = or(39603),
+       xr = or(39607),
+       Vr = or(39682);
+     async function Zr(rr) {
+       var Wr;
+       await Vr.m.load();
+       const or = {
+           name: rr.name,
+           info: null,
+           colour: null !== (Wr = rr.nameColour) && void 0 !== Wr ? Wr : "default",
+           ranks: rr.ranks,
+           effects: [],
+           health: null,
+           Cg: null,
+           hideNameSeed: null,
+           player: !rr.isYou && void 0 === rr.relation
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L15-L19` → after: `L37-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L37-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/274.js#L37-L128) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/274.js#L15-L19)

```diff
-   39478: ss => {
-     ss.exports = function(ss, ws, Gs, us) {
-       var ns = self || window;
-       try {
-         try {
+   39563: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       capturePreviewPicture: () => ar,
+       holdPreviewsLow: () => Vr.d,
+       openLiveFigure: () => Fr,
+       pageRenderBackend: () => Kr.L,
+       rasterNametag: () => pr.rasterNametag,
+       yoursOnly: () => Lr
+     });
+     var mr = or(37486),
+       xr = or(37476),
+       Vr = or(39570),
+       Zr = or(39574),
+       dr = or(5110),
+       Rr = or(5793);
+     var gr = or(39577),
+ ... (76 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L21-L31` → after: `L130-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L130-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/274.js#L130-L189) · [Before (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/274.js#L21-L31)

```diff
-           try {
-             cs = new ns.Blob([ss])
-           } catch (os) {
-             (cs = new(ns.BlobBuilder || ns.WebKitBlobBuilder || ns.MozBlobBuilder || ns.MSBlobBuilder)).append(ss), cs = cs.getBlob()
-           }
-           var Es = ns.URL || ns.webkitURL,
-             Ks = Es.createObjectURL(cs),
-             bs = new ns[ws](Ks, Gs);
-           return Es.revokeObjectURL(Ks), bs
-         } catch (os) {
-           return new ns[ws]("data:application/javascript,".concat(encodeURIComponent(ss)), Gs)
+           rr.setCosmetic(Zr, null !== (mr = Wr.cosmetics[Zr]) && void 0 !== mr ? mr : (0, Ur.b)(Zr))
+         }
+         const xr = Promise.all(Nr.p.map((Wr => rr.untilDrawn(Wr)))).then((() => !0)),
+           Vr = new Promise((rr => {
+             setTimeout((() => {
+               or((() => {
+                 rr(!1)
+               }))
+             }), Dr)
+           }));
+         return Promise.race([xr, Vr])
+       }(Er, Wr, Vr.b))).then((async rr => {
+         if (!pr && Er.isReady() && await Ar() && rr) return (0, gr.h)(Er.dev.canvas(), (() => !pr && Er.isReady()), Rr, zr)
+       })).catch((rr => {
+         console.warn("[loading-character] a figure couldn't draw", rr)
+       })), {
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L4)

```diff
-   39924: (ss, ws, Gs) => {
+   42200: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L6)

```diff
-       b: () => Ks
+       b: () => Zr,
+       c: () => Vr
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L11` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L9-L10) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L8-L11)

```diff
-     const us = 1 << 20,
-       ns = 1 << 21,
-       cs = 1024,
-       Es = 2048;
+     var mr = or(2670),
+       xr = or(707);
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L13-L17` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L12-L13) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L13-L17)

```diff
-     function Ks(ss, ws, Gs) {
-       const Ks = ss + us,
-         bs = ws + cs,
-         os = Gs + us;
-       return Ks < 0 || Ks >= ns || os < 0 || os >= ns || bs < 0 || bs >= Es ? -1 : (Ks * ns + os) * Es + bs
+     function Vr(rr, Wr) {
+       return null !== rr.gameSource && (0, mr.m)(Wr, rr.gameSource)
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L34-L48` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L16-L20) · [Before (L34-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L34-L48)

```diff
-     function us(ss) {}
- 
-     function ns(ss) {}
- 
-     function cs(ss) {}
- 
-     function Es(ss) {}
- 
-     function Ks(ss) {}
- 
-     function bs(ss, ws, Gs) {}
- 
-     function os(ss) {}
- 
-     function Zs(ss) {}
+     function Zr(rr, Wr) {
+       if (null === rr.gameSource || "" === rr.gameSource || null === Wr) return !0;
+       const or = (0, xr.l)(Wr) ? (0, xr.n)(Wr) : null;
+       return null !== or && Vr(rr, or)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L50` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L22) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L50)

```diff
-   39904: (ss, ws, Gs) => {
+   42154: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L52-L68` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L24) · [Before (L52-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L52-L68)

```diff
-       d: () => gs,
-       h: () => Qs,
-       l: () => ds,
-       m: () => es,
-       o: () => Ns,
-       p: () => Ts,
-       r: () => hs,
-       u: () => ms,
-       v: () => ls,
-       z: () => Cs,
-       B: () => Is,
-       D: () => Ys,
-       G: () => ys,
-       H: () => Vs,
-       J: () => As,
-       L: () => Ss,
- ... (1 more removed lines; see GitHub link above)
+       c: () => dr
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L70-L174` → after: `L26-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L26-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L26-L41) · [Before (L70-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L70-L174)

```diff
-     var us = Gs(7073),
-       ns = Gs(39913),
-       cs = (Gs(39922), Gs(10));
-     class Es {
-       constructor(ss, ws) {
-         this.memory = ss, this.access = ws, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new cs.k(0), this.f32 = new cs.f(0), this.u8 = new cs.d(0), this.dataView = new cs.h(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, cs.G)(this.memory()), this.u32 = new cs.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new cs.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new cs.d(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, cs.G)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (89 more removed lines; see GitHub link above)
+     var mr = or(691),
+       xr = or(42157),
+       Vr = or(39946);
+     async function Zr(rr) {
+       const Wr = await (0, xr.h)({
+         Helmet: or(42162),
+         Chestplate: or(42164),
+         Gauntlets: or(42169),
+         Leggings: or(42175),
+         Boots: or(42184)
+       } [mr.c[rr]]);
+       try {
+         return (0, Vr.q)(Wr)
+       } finally {
+         Wr.close()
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L176-L194` → after: `L43-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L43-L52) · [Before (L176-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L176-L194)

```diff
-     class os {
-       constructor(ss, ws) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Es(ws, {
-           ptr: () => ss.yZ(),
-           capacity: () => ss.nKs(),
-           reserve: ws => ss.zKs(ws)
-         }), this.net = new Es(ws, {
-           ptr: () => ss.xKs(),
-           capacity: () => ss.PKs(),
-           reserve: ws => ss.IKs(ws)
-         }), this.worker = new Es(ws, {
-           ptr: () => ss.njs(),
-           capacity: () => ss.ujs(),
-           reserve: ws => ss.eKs(ws)
-         }), this.cmd = new Es(ws, {
-           ptr: () => ss.VJs(),
- ... (3 more removed lines; see GitHub link above)
+     const dr = new class {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr.p;
+         this.decode = rr, this.register = Wr, this.decoded = new Map
+       }
+       warm() {
+         for (let rr = 0; rr < mr.c.length; rr++) this.part(rr).catch((Wr => {
+           console.warn(`The grayscale armour ${mr.c[rr]} image didn't decode ahead of use`, Wr)
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L196-L234` → after: `L54-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L54-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L54-L71) · [Before (L196-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L196-L234)

```diff
-       reset(ss, ws, Gs) {
-         this.input.consume(ss), this.worker.consume(ws), this.cmd.consume(Gs)
-       }
-     }
-     var Zs = Gs(5344),
-       Us = Gs(39503),
-       Ps = Gs(3858),
-       xs = Gs(7064),
-       qs = Gs(39932);
-     const ks = 1 << 24,
-       Qs = "coreFrame",
-       Ms = "fatalStatus",
-       ls = "otherCall",
-       Cs = "coreRings",
-       ms = "netIn",
-       gs = "abi",
- ... (23 more removed lines; see GitHub link above)
+       async load(rr, Wr) {
+         const {
+           width: or,
+           height: Vr,
+           pixels: Zr
+         } = await this.part(rr), dr = new ImageData(function(rr, Wr) {
+           const or = new Uint8ClampedArray(rr.length);
+           for (let mr = 0; mr < rr.length; mr += 4) or[mr] = Math.round(rr[mr] * Wr[0] / 255), or[mr + 1] = Math.round(rr[mr + 1] * Wr[1] / 255), or[mr + 2] = Math.round(rr[mr + 2] * Wr[2] / 255), or[mr + 3] = rr[mr + 3];
+           return or
+         }(Zr, function(rr) {
+           return [rr >>> 16 & 255, rr >>> 8 & 255, 255 & rr]
+         }(Wr)), or, Vr);
+         let Rr;
+         try {
+           Rr = await createImageBitmap(dr, {
+             premultiplyAlpha: "none",
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L236` → after: `L73-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L73-L80) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L236)

```diff
-           ss.crash(hs, bs)
+           throw new xr.b("decode", `grayscale armour ${mr.c[rr]}`, {
+             cause: gr
+           })
+         }
+         return {
+           id: this.register(Rr),
+           width: or,
+           height: Vr
```

#### 12. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L238-L248` → after: `L82-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L82-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L82-L91) · [Before (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L238-L248)

```diff
-       }))
-     }
-     const ts = 1048576;
- 
-     function Rs(ss, ws) {
-       let Gs = !1;
-       const us = () => {
-         Gs = !1, ws()
-       };
-       return () => {
-         !Gs && ss.cursor >= ts && (Gs = !0, queueMicrotask(us))
+       }
+       part(rr) {
+         const Wr = this.decoded.get(rr);
+         if (void 0 !== Wr) return Wr;
+         const or = this.decode(rr).catch((Wr => {
+           throw this.decoded.delete(rr), Wr instanceof xr.b ? Wr : new xr.b("decode", `grayscale armour ${mr.c[rr]}`, {
+             cause: Wr
+           })
+         }));
+         return this.decoded.set(rr, or), or
```

#### 13. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L251-L261` → after: `L94-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L94-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L94-L120) · [Before (L251-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L251-L261)

```diff
-     const Ws = new Set([Ms, ls, ys, hs]);
- 
-     function Vs(ss) {
-       return Hs.has(ss.site) ? ss.error instanceof WebAssembly.RuntimeError || (0, ns.m)(ss.error) : !Ws.has(ss.site) && ss.error instanceof Error
-     }
-     const Ls = "events",
-       ps = [],
-       vs = "debugLog",
-       Ys = "terrainTextures",
-       as = "sunShadowTextures",
-       fs = "joinWarm",
+   },
+   42149: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Zr,
+       d: () => Ur,
+       h: () => Xr,
+       l: () => nr,
+       m: () => Nr
+     });
+     var mr = or(39934),
+       xr = or(42154),
+       Vr = or(42157);
+     const Zr = 396,
+       dr = 1,
+       Rr = 2,
+       gr = 3,
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L263-L265` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L122-L123) · [Before (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L263-L265)

```diff
-         Home: 0,
-         Play: 1,
-         Joined: 2
+         File: 0,
+         Item: 1
```

#### 15. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L267` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L125-L127) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L267)

```diff
-       Xs = new TextDecoder;
+       Sr = 0,
+       Er = 1,
+       Br = 2;
```

#### 16. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L269-L282` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L129-L144) · [Before (L269-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L269-L282)

```diff
-     function As(ss, ws) {
-       const {
-         site: Gs,
-         error: ns,
-         header: cs
-       } = ss, Es = cs ? (0, us.je)(cs.lastError) : "noFrame", Ks = `CORE-${Gs===Ms?Es:Gs}`, bs = null === ns || void 0 === ns ? "" : ` ${(0,Us.k)(ns)}`, os = {
-         site: Gs,
-         wasmBuild: ws.wasm,
-         clientVersion: ws.client
-       };
-       return cs && (os.status = String(cs.status), os.lastError = Es, os.lastErrorCode = String(cs.lastError), os.lastErrorDetail = String(cs.lastErrorDetail), os.errorCount = String(cs.errorCount), os.frameIndex = String(cs.frameIndex), os.tickIndex = String(cs.tickIndex)), {
-         code: Ks,
-         message: `core ${Gs}, last error ${Es};${bs}`,
-         details: os
+     function Nr(rr) {
+       const Wr = (0, mr.o)();
+       Wr.catch((() => {}));
+       let xr = null;
+       return {
+         glbUrl: rr,
+         lifeformAtlasUrl: async rr => (await Wr).lifeformAtlasUrl(rr),
+         armourAtlasUrl: async () => (await or.e(10).then((() => or(37635)))).armourAtlasUrl,
+         capeUrl: async rr => (await Wr).capeUrl(rr),
+         attachmentImageUrl: async rr => (await Wr).attachmentImageUrl(rr),
+         blockImageUrl: async rr => (await Wr).blockImageUrl(rr),
+         groupAtlasUrl: async rr => (await Wr).groupAtlasUrl(rr),
+         particleTextureUrl: async rr => (await Wr).particleTextureUrl(rr),
+         particleItemUrl: async rr => (xr ??= or.e(50).then((() => or(54300))).catch((rr => {
+           throw xr = null, rr
+         })), (await xr).particleItemUrl(rr))
```

#### 17. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L286-L311` → after: `L148-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L148-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L148-L153) · [Before (L286-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L286-L311)

```diff
-       constructor(ss, ws, Gs) {
-         let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = ss, this.memory = ws, this.handlers = Gs, this.webGpu = us, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
-           ptr: 0,
-           len: 0,
-           net: ps,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new os(ss, ws)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
-       }
- ... (10 more removed lines; see GitHub link above)
+       constructor(rr, Wr) {
+         var or, Zr, dr, Rr;
+         let gr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = rr, this.onFailure = Wr, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, Vr.t)(this, rr)
+         }, this.fetchFile = null !== (dr = gr.fetchFile) && void 0 !== dr ? dr : rr => (0, mr.k)(rr), this.greyscaleArmour = null !== (Rr = gr.greyscaleArmour) && void 0 !== Rr ? Rr : xr.c
```

#### 18. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L313-L319` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L155-L156) · [Before (L313-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L313-L319)

```diff
-       renderMid(ss) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return us.Ub.Refused;
-         try {
-           return this.core.Mk(ss, this.rings.input.cursor)
-         } catch (ws) {
-           return this.crash(Qs, ws), us.Ub.Refused
-         }
+       get waiting() {
+         return this.ready.length
```

#### 19. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L321-L327` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L158-L159) · [Before (L321-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L321-L327)

```diff
-       midRefusal(ss) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.UKs) return ks;
-         try {
-           return this.core.UKs(ss)
-         } catch (ws) {
-           return this.crash(Qs, ws), ks
-         }
+       get inFlight() {
+         return this.loading.size
```

#### 20. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L329-L330` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L161-L162) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L329-L330)

```diff
-       get isStopped() {
-         return this.stopped
+       glbWritten(rr, Wr) {
+         this.glbWrittenImages.set(rr, Qr(Wr))
```

#### 21. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L332-L376` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L164-L168) · [Before (L332-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L332-L376)

```diff
-       frame(ss, ws) {
-         var Gs;
-         let cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: Es,
-           net: Ks,
-           worker: bs,
-           cmd: os
-         } = this.rings, Zs = Ks.cursor, Us = ws && !this.drawsHeld;
-         let Ps = us.P.Fatal;
-         const ks = Es.cursor,
-           ls = bs.cursor,
-           Cs = os.cursor;
-         let gs, rs = null;
- ... (29 more removed lines; see GitHub link above)
+       glbTaken(rr, Wr) {
+         const or = this.glbWrittenImages.get(rr);
+         this.glbWrittenImages.delete(rr), Wr && this.setGlbImages(rr, void 0 !== or && or.length > 0 ? or : void 0)
+       }
+       setGlbImages(rr, Wr) {
```

#### 22. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L378-L399` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L170-L173) · [Before (L378-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L378-L399)

```diff
-         null !== Bs && (this.lastHeader = Bs);
-         const Ts = null !== Bs && Ps !== us.P.Fatal,
-           hs = Ts && null !== es ? es[us.pb.NetInKept] : 0,
-           Ss = Ts && hs <= Zs && hs % 4 === 0 ? hs : null;
-         var ts, Rs;
-         null !== Bs && null !== Ss && Ps === us.P.Errors && (null === (ts = (Rs = this.handlers).onErrors) || void 0 === ts || ts.call(Rs, Bs));
-         const Ws = null === Ss ? ps : this.readEvents(Zs);
-         if (Ks.consume(Zs - (null !== Ss && void 0 !== Ss ? Ss : 0)), this.netKept = null !== Ss && void 0 !== Ss ? Ss : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== rs) return this.crash(Qs, void 0 === gs || gs instanceof ns.d ? rs.error : gs), !1;
-         if (void 0 !== gs || null === Bs) return this.crashOn(Qs, gs), !1;
-         if (Is) return this.crash(Ms, null), !1;
-         const Vs = this.headerView()[us.pb.FrameDraw];
-         if (this.lastFrameKind = (0, xs.h)(Us, Vs), Ps === us.P.Fatal) return this.crash(Ms, null), !1;
-         if (null === Ss) return this.crash(ms, `the core kept ${hs} of ${Zs} net-in bytes`), !1;
-         if (this.eventWalker) {
-           if (this.stopped) return !1;
-           const ss = this.frameEvents,
- ... (6 more removed lines; see GitHub link above)
+         this.glbTakenCount.set(rr, (null !== (or = this.glbTakenCount.get(rr)) && void 0 !== or ? or : 0) + 1), void 0 === Wr ? this.glbImages.delete(rr) : this.glbImages.set(rr, Wr);
+         const mr = [];
+         for (const {
+             key: xr
```

#### 23. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L401` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L175-L181) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L401)

```diff
-           return this.handEnvEvents()
+           of this.loading.values()) xr.kind === Xr.Glb && xr.word === rr && mr.push(xr);
+         for (let xr = this.ready.length - 1; xr >= 0; xr--) {
+           const {
+             key: Wr,
+             id: or
+           } = this.ready[xr];
+           Wr.kind === Xr.Glb && Wr.word === rr && (this.ready.splice(xr, 1), null !== or && (this.answered.delete(or), this.release(or)), mr.push(Wr))
```

#### 24. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L403-L409` → after: `L183-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L183-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L183-L193) · [Before (L403-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L403-L409)

```diff
-         for (const us of Ws) {
-           if (this.stopped) return !1;
-           try {
-             var Ls, vs;
-             null === (Ls = (vs = this.handlers).onNetEvent) || void 0 === Ls || Ls.call(vs, us)
-           } catch (Ys) {
-             return this.crashOn(zs, Ys), !1
+         this.loadAgain(mr)
+       }
+       onEvent(rr) {
+         if (this.wE) return;
+         const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
+         for (let or = 0; or + 8 <= rr.byteLength; or += 8) {
+           const rr = Wr.getUint8(or),
+             mr = Wr.getUint32(or + 4, !0);
+           if (rr === gr) {
+             this.answered.delete(mr), this.release(mr);
+             continue
```

#### 25. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L414-L430` → after: `L203-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L203-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L203-L219) · [Before (L414-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L414-L430)

```diff
-       handEnvEvents() {
-         for (const cs of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var ss, ws;
-             null === (ss = (ws = this.handlers).onReconnectGrace) || void 0 === ss || ss.call(ws, cs)
-           } catch (ns) {
-             return this.crashOn(zs, ns), !1
-           }
-         }
-         for (const cs of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var Gs, us;
-             null === (Gs = (us = this.handlers).onEnvEvent) || void 0 === Gs || Gs.call(us, cs)
-           } catch (ns) {
- ... (1 more removed lines; see GitHub link above)
+       reload(rr, Wr) {
+         const or = or => rr.includes(or.kind) && (void 0 === Wr || Wr(or)),
+           mr = new Map;
+         for (const xr of this.answered.values()) or(xr) && mr.set(zr(xr), xr);
+         for (const [xr, {
+             key: Vr
+           }] of this.loading) or(Vr) && mr.set(xr, Vr);
+         this.loadAgain(mr.values())
+       }
+       loadAgain(rr) {
+         for (const Wr of rr) this.loading.delete(zr(Wr)), this.want(Wr)
+       }
+       drain(rr) {
+         if (null !== rr)
+           for (; this.ready.length > 0;) {
+             if (!rr(Zr, 0, this.ready[0].record)) return;
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L435-L436` → after: `L222-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L222-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L222-L251) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L435-L436)

```diff
-       setEventWalker(ss) {
-         this.eventWalker = ss
+       dispose() {
+         this.wE = !0, this.loading.clear(), this.ready.length = 0;
+         for (const rr of this.answered.keys()) this.release(rr);
+         this.answered.clear()
+       }
+       want(rr) {
+         const Wr = zr(rr);
+         if (this.loading.has(Wr)) return;
+         const or = {
+           key: rr
+         };
+         this.loading.set(Wr, or), this.loadKey(rr).then((mr => {
+           this.wE || this.loading.get(Wr) !== or ? this.release(mr.id) : (this.loading.delete(Wr), this.answered.set(mr.id, rr), this.ready.push({
+             record: pr(rr, Sr, mr),
+             key: rr,
+             id: mr.id
+ ... (14 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L438-L460` → after: `L253-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L253-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L253-L271) · [Before (L438-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L438-L460)

```diff
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: ss
-         } = this.rings;
-         try {
-           const ws = this.unsentUiPrefs;
-           ws && ss.writeRecord(us.zb.UiPrefs, 0, ws.nametagCutDistance, 0, (0, us.Me)(ws)) && (this.unsentUiPrefs = null);
-           const Gs = this.unsentEnvPrefs;
-           Gs && ss.writeRecord(us.zb.EnvPrefs, (0, us.ke)(Gs), Gs.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const ns = this.unsentLookPrefs;
-           ns && ss.writeRecord(us.zb.Sensitivity, 0, ns.mouse, ns.touch, (0, Ps.l)(ns.fovPercent)) && (this.unsentLookPrefs = null);
-           let cs = 0;
-           for (const {
-               aux: us,
-               payload: Es
- ... (7 more removed lines; see GitHub link above)
+       async loadKey(rr) {
+         switch (rr.kind) {
+           case Xr.Glb:
+             return this.load(await this.glbImage(rr), "none");
+           case Xr.LifeformAtlas:
+             return this.load(Dr(await this.sources.lifeformAtlasUrl(rr.word), rr), "none", !0);
+           case Xr.ArmourAtlas:
+             return this.load(Dr(await this.sources.armourAtlasUrl(), rr), "none");
+           case Xr.Cape:
+             return this.load(Dr(await this.sources.capeUrl(rr.word), rr), "none");
+           case Xr.AttachmentImage:
+             return this.load(Dr(await this.sources.attachmentImageUrl(rr.word), rr), "none");
+           case Xr.GroupAtlas:
+             return this.load(Dr(await this.sources.groupAtlasUrl(rr.word), rr), "none");
+           case Xr.BlockImage:
+             return this.load(Dr(await this.sources.blockImageUrl(rr.word), rr), "none");
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L462-L478` → after: `L273-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L273-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L273-L278) · [Before (L462-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L462-L478)

```diff
-           cs > 0 && this.unsentOptions.splice(0, cs)
-         } catch (ws) {
-           return this.crash(Cs, ws), !1
-         }
-         return !0
-       }
-       setHoldDraws(ss) {
-         this.drawsHeld = ss
-       }
-       setUiPrefs(ss) {
-         this.unsentUiPrefs = {
-           ...ss
-         }
-       }
-       setEnvPrefs(ss) {
-         this.unsentEnvPrefs = {
- ... (1 more removed lines; see GitHub link above)
+           case Xr.GreyscaleArmour:
+             return this.greyscaleArmour.load(rr.index, rr.word);
+           default:
+             throw new Vr.b("fetch", `image kind ${rr.kind}`, {
+               cause: null
+             })
```

#### 29. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L481-L483` → after: `L281-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L281-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L281-L294) · [Before (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L481-L483)

```diff
-       setLookPrefs(ss) {
-         this.unsentLookPrefs = {
-           ...ss
+       async glbImage(rr) {
+         var Wr;
+         let or = this.glbImages.get(rr.word);
+         if (void 0 === or) {
+           const Wr = this.glbTakenCount.get(rr.word),
+             mr = Dr(await this.sources.glbUrl(rr.word), rr);
+           try {
+             or = Qr(await this.fetchFile(mr))
+           } catch (xr) {
+             throw new Vr.b("fetch", mr, {
+               cause: xr
+             })
+           }
+           this.glbTakenCount.get(rr.word) === Wr && this.glbImages.set(rr.word, or)
```

#### 30. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L486-L529` → after: `L302-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L302-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L302-L372) · [Before (L486-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L486-L529)

```diff
-       queueOptions(ss, ws) {
-         return !this.isStopped && (ws.byteLength > us.qc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: ss,
-           payload: ws
-         }), !0))
-       }
-       setChunkCap(ss) {
-         return this.callCore("setChunkCap", null, (ws => ws.WKs(ss)))
-       }
-       shedMemory(ss) {
-         const ws = this.callCore("shedMemory", null, (ws => ws.AKs(ss)));
-         return 0 === ws ? null : ws
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (ss => {
-           ss.mKs()
- ... (28 more removed lines; see GitHub link above)
+     }
+ 
+     function zr(rr) {
+       let {
+         kind: Wr,
+         index: or,
+         word: mr
+       } = rr;
+       return `${Wr}:${or}:${mr}`
+     }
+ 
+     function Dr(rr, Wr) {
+       if (null === rr) throw new Vr.b("fetch", `no URL for image ${zr(Wr)}`, {
+         cause: null
+       });
+       return rr
+ ... (55 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L532-L536` → after: `L375-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L375-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L375-L380) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L532-L536)

```diff
-       takeDebugLog(ss) {
-         return this.callCore(vs, [], (ws => ws.mk(ss)))
-       }
-       setTextureLayers(ss) {
-         return this.callCore("setTextureLayers", !1, (ws => ws.XKs(ss)))
+       setSessionFiles(rr) {
+         const Wr = void 0 !== this.session && void 0 === rr;
+         if (this.change((() => {
+             this.session = rr
+           })), Wr)
+           for (const or of [...this.pageListeners]) or()
```

#### 32. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L538-L544` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L382-L383) · [Before (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L538-L544)

```diff
-       setBlockColours(ss) {
-         let {
-           blocks: ws,
-           counts: Gs,
-           values: us
-         } = ss;
-         return this.callCore("setBlockColours", !1, (ss => ss.dEs(ws, Gs, us)))
+       showsPage() {
+         return void 0 === this.session
```

#### 33. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L546-L547` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L385-L388) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L546-L547)

```diff
-       terrainTextureNames() {
-         return this.callCore(Ys, [], (ss => ss.Gjs()))
+       onPageShown(rr) {
+         return this.pageListeners.add(rr), () => {
+           this.pageListeners.delete(rr)
+         }
```

#### 34. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L549-L550` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L390-L391) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L549-L550)

```diff
-       setTerrainTextures(ss, ws, Gs, us) {
-         return this.callCore(Ys, !1, (ns => ns.NKs(ss, Gs, ws, us)))
+       setFollower(rr) {
+         this.follower = rr, this.startFollower()
```

#### 35. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L552-L556` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L393-L396) · [Before (L552-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L552-L556)

```diff
-       setShaderPack(ss, ws, Gs, us, ns, cs) {
-         return this.callCore("setShaderPack", !1, (Es => {
-           var Ks, bs;
-           return null !== (Ks = null === (bs = Es.aKs) || void 0 === bs ? void 0 : bs.call(Es, ss, ws, Gs, us, ns, cs)) && void 0 !== Ks && Ks
-         }))
+       wanted() {
+         this.isWanted = !0;
+         for (const rr of [...this.wantedListeners]) rr();
+         this.startFollower()
```

#### 36. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L558-L562` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L398-L401) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L558-L562)

```diff
-       warmBeforeJoin(ss, ws) {
-         ws !== Ns.Joined && (0, Zs.g)(this.webGpu) || this.callCore(fs, void 0, (Gs => {
-           var us;
-           null === (us = Gs.iJs) || void 0 === us || us.call(Gs, ss, ws)
-         }))
+       onWanted(rr) {
+         return this.wantedListeners.add(rr), () => {
+           this.wantedListeners.delete(rr)
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L564-L568` → after: `L403-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L403-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L403-L406) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L564-L568)

```diff
-       firstViewTerrainCodes() {
-         return this.callCore(fs, null, (ss => {
-           var ws, Gs;
-           return null !== (ws = null === (Gs = ss.sKs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : null
-         }))
+       onChange(rr) {
+         return this.listeners.add(rr), () => {
+           this.listeners.delete(rr)
+         }
```

#### 38. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L570-L574` → after: `L408-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L408-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L408-L412) · [Before (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L570-L574)

```diff
-       sunShadowWantedTextures() {
-         return this.callCore(as, null, (ss => {
-           var ws, Gs;
-           return null !== (ws = null === (Gs = ss.dKs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : null
-         }))
+       startFollower() {
+         const rr = this.follower;
+         this.isWanted && null !== rr && (this.follower = null, rr((() => {
+           this.follower = rr
+         })))
```

#### 39. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L576-L580` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L414-L417) · [Before (L576-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L576-L580)

```diff
-       setSunShadowTexture(ss, ws, Gs, us, ns) {
-         this.callCore(as, void 0, (cs => {
-           var Es;
-           null === (Es = cs.fKs) || void 0 === Es || Es.call(cs, ss, ws, Gs, us, ns)
-         }))
+       change(rr) {
+         const Wr = this.current;
+         if (rr(), this.current !== Wr)
+           for (const or of this.listeners) or()
```

#### 40. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L582-L583` → after: `L419-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L419-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L419-L424) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L582-L583)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(as, [], (ss => {
+     };
+ 
+     function Zr(rr, Wr) {
+       return {
+         ...rr,
+         armourAtlasUrl: () => {
```

#### 41. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L585-L589` → after: `L426-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L426-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L426-L434) · [Before (L585-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L585-L589)

```diff
-           return null !== (ws = null === (Gs = ss.sjs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : []
-         }))
-       }
-       sunShadowsHeld() {
-         return this.callCore(as, null, (ss => {
+           return null !== (or = null === (mr = Wr()) || void 0 === mr ? void 0 : mr.armourAtlasUrl()) && void 0 !== or ? or : rr.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: or => Rr(Wr(), (rr => rr.LIFEFORM_ATLAS_PATHS[or]), (() => rr.lifeformAtlasUrl(or))),
+         groupAtlasUrl: or => Rr(Wr(), (rr => rr.GROUP_ATLAS_PATHS[or]), (() => rr.groupAtlasUrl(or))),
+         particleItemUrl: mr => gr(Wr(), (async () => {
+           const rr = await or.e(50).then((() => or(54300))).catch((() => null));
+           return (null === rr || void 0 === rr ? void 0 : rr.particleItemSprite(mr)) || null
+         }), (() => rr.particleItemUrl(mr))),
+         blockImageUrl: or => gr(Wr(), (async () => {
```

#### 42. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L591-L592` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L436-L437) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L591-L592)

```diff
-           return null !== (ws = null === (Gs = ss.iKs) || void 0 === Gs ? void 0 : Gs.call(ss)) && void 0 !== ws ? ws : null
-         }))
+           return null !== (rr = null === (Wr = await dr()) || void 0 === Wr ? void 0 : Wr.blockImageName(or)) && void 0 !== rr ? rr : null
+         }), (() => rr.blockImageUrl(or)))
```

#### 43. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L594-L600` → after: `L439-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L439-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L439-L458) · [Before (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L594-L600)

```diff
-       callCore(ss, ws, Gs) {
-         if (this.stopped) return ws;
-         try {
-           return Gs(this.core)
-         } catch (us) {
-           return this.crash(ss, us), ws
-         }
+     }
+ 
+     function dr() {
+       return (0, xr.o)().catch((() => null))
+     }
+ 
+     function Rr(rr, Wr, or) {
+       return gr(rr, (async () => {
+         var rr;
+         const or = await dr(),
+           mr = null === or ? null : Wr(or),
+           xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.slice(mr.lastIndexOf("/") + 1)) && void 0 !== rr ? rr : null;
+         return "Player_Atlas" === xr ? null : xr
+       }), or)
+     }
+     async function gr(rr, Wr, or) {
+ ... (4 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L602-L705` → after: `L460-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L460-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L460-L473) · [Before (L602-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L602-L705)

```diff
-       readEvents(ss) {
-         this.netOffsets.length = 0;
-         const ws = this.headerView(),
-           Gs = ws[us.pb.EventsPtr],
-           ns = ws[us.pb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === ns) return ps;
-         const cs = [],
-           Es = this.memory().buffer;
-         if (Gs % 4 !== 0 || Gs + ns > Es.byteLength) return this.crash(Ls, `events of ${ns} bytes at ${Gs} outside ${Es.byteLength} bytes of memory`), ps;
-         const Ks = new DataView(Es, Gs, ns),
-           bs = this.rings.net,
-           os = (ws, Gs) => ws + Gs <= ss ? bs.copyWritten(ws, Gs) : null;
-         let Zs = 0;
-         for (; Zs < ns;) {
-           const ss = Zs + us._,
-             ws = ss <= ns ? Ks.getUint32(Zs, !0) : -1,
- ... (88 more removed lines; see GitHub link above)
+       return or()
+     }
+     const Xr = 0;
+ 
+     function nr(rr) {
+       const Wr = [mr.h.ArmourAtlas, mr.h.LifeformAtlas, mr.h.GroupAtlas, mr.h.BlockImage, mr.h.Particle];
+       rr.reload(Wr, (rr => {
+         switch (rr.kind) {
+           case mr.h.Particle:
+             return rr.index === mr.l.Item;
+           case mr.h.LifeformAtlas:
+             return rr.word !== Xr;
+           default:
+             return !0
```

#### 45. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L707-L710` → after: `L475-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L475-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L475-L518) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L707-L710)

```diff
-         return cs
-       }
-       takeSends(ss) {
-         this.atSendsStop = !0;
+       }))
+     }
+   },
+   42083: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => mr,
+       c: () => dr,
+       f: () => xr,
+       g: () => Vr
+     });
+     const mr = 1e3;
+ 
+     function xr() {
+       Rr((() => {
+         window.location.reload()
+       }))
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L714-L774` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L522) · [Before (L714-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L714-L774)

```diff
-           this.crashOn(Bs, ws)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(ss) {
-         this.forEachOut(rs, "net-out", us.pb.NetOutPtr, us.pb.NetOutLen, us.fc, 0, ((ws, Gs, ns, cs) => {
-           const Es = (0, us.ve)(Gs);
-           Es === us.ic.Frame ? ss((0, us.re)(Gs), ns) : this.crash(rs, `net-out record at ${cs} is kind ${Es}, not a frame`)
-         }))
-       }
-       forEachWorkerOut(ss) {
-         this.forEachOut(Ds, "worker-out", us.pb.WorkerOutPtr, us.pb.WorkerOutLen, us.Nd, 4, ((ws, Gs, ns, cs) => {
-           const Es = 255 & ws,
-             Ks = Es === us.ce.Init ? this.initOf(ns, cs) : ns;
- ... (45 more removed lines; see GitHub link above)
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", mr), window.onbeforeunload = null
```

#### 47. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L777-L804` → after: `L557-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L557-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L557-L567) · [Before (L777-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L777-L804)

```diff
-       crashOn(ss, ws) {
-         ws instanceof ns.d ? this.crash(Ls, ws.message) : this.crash(ss, ws)
-       }
-       crash(ss, ws) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: ss,
-           error: ws,
-           header: this.lastHeader
-         }))
-       }
-       headerWord(ss) {
-         return this.headerReadable() ? this.headerView()[ss] : 0
-       }
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
-       }
- ... (12 more removed lines; see GitHub link above)
+     }
+ 
+     function Sr() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr;
+       Vr + Zr.length === 0 && (dr = !1);
+       const Wr = {
+         fps: rr
+       };
+       return Zr.push(Wr), () => {
+         const rr = Zr.indexOf(Wr);
+         rr >= 0 && Zr.splice(rr, 1)
```

#### 48. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L806-L811` → after: `L569-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L569-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L569-L593) · [Before (L806-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L806-L811)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const ss = this.core.lk();
-         if (0 === ss) return null;
-         const ws = this.memory().buffer;
-         return ws !== this.loadCountsBuffer && (this.loadCountsBuffer = ws, this.loadCounts = new Uint32Array(ws, ss, us.Hb)), this.loadCounts
+     }
+ 
+     function Er(rr) {
+       rr && (Rr = !0)
+     }
+ 
+     function Br() {
+       return Rr
+     }
+ 
+     function Nr(rr) {
+       dr = rr
+     }
+ 
+     function Ur() {
+       return Vr > 0
+ ... (9 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L813-L815` → after: `L595-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L595-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L595-L604) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L813-L815)

```diff
-       headerView() {
-         const ss = this.memory().buffer;
-         return ss !== this.headerBuffer && (this.headerBuffer = ss, this.header = new Uint32Array(ss, this.core.AU(), us.nb)), this.header
+     }
+ 
+     function pr() {
+       if (0 === Xr.length) return;
+       const rr = Xr;
+       Xr = [];
+       for (const or of rr) try {
+         or()
+       } catch (Wr) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Wr)
```

#### 50. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L819` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L608) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L819)

```diff
-   39932: (ss, ws, Gs) => {
+   42093: (rr, Wr, or) => {
```

#### 51. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L822` → after: `L611-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L611-L615) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L822)

```diff
-       f: () => cs
+       i: () => Sr,
+       m: () => pr,
+       p: () => Lr,
+       s: () => Kr,
+       u: () => Qr
```

#### 52. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L824` → after: `L617-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L617-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L617-L641) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L824)

```diff
-     var us = Gs(6900);
+     var mr = or(832),
+       xr = or(20),
+       Vr = or(25),
+       Zr = or(5294),
+       dr = or(1443),
+       Rr = or(37293),
+       gr = or(922),
+       Xr = or(103),
+       nr = or(826);
+ 
+     function Sr() {
+       var rr;
+       const Wr = (0, Zr.C)(),
+         or = function(rr, Wr) {
+           return {
+             sampleCount: rr.antiAliasing ? 4 : 1,
+ ... (9 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L827-L835` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L644-L645) · [Before (L827-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L827-L835)

```diff
-     function cs(ss) {
-       ns = {
-         scanned: !1
-       };
-       try {
-         return ss()
-       } finally {
-         ns = null
-       }
+     function zr() {
+       for (const rr of Nr) rr()
```

#### 54. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L839-L842` → after: `L649-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L649-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L649-L687) · [Before (L839-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L839-L842)

```diff
-       const ss = ns;
-       if (null === ss) return (0, us.g)();
-       const ws = (0, us.g)(!ss.scanned);
-       return ss.scanned = !0, ws
+       if (null === Er) {
+         const rr = document.createElement("div");
+         rr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", rr.setAttribute("aria-hidden", "true"), document.body.append(rr), Br = rr, Er = new Zr.d(rr, zr)
+       }
+       return Er
+     }
+ 
+     function pr(rr) {
+       const Wr = (0, Zr.l)(),
+         [or, mr] = Dr().size(Wr);
+       return (0, Zr.h)(or, mr, Wr, rr.n)
+     }
+ 
+     function Kr(rr) {
+       var Wr, or, mr, xr;
+       const Vr = (0, Zr.l)(),
+ ... (23 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L845` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L690) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L845)

```diff
-   40047: (ss, ws, Gs) => {
+   42198: (rr, Wr, or) => {
```

#### 56. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L849-L853` → after: `L694-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L694-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L694-L739) · [Before (L849-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L849-L853)

```diff
-     const us = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
-     }
+     var mr = or(42200),
+       xr = or(42189);
+     const Vr = new class {
+       constructor(rr) {
+         this.pack = rr, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, rr.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(rr) {
+         if (void 0 === rr && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const Wr = this.inGame();
+         if (this.game = rr, this.update(), this.inGame() !== Wr)
+           for (const or of this.gameListeners) or()
+       }
+       inGame() {
+ ... (30 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L855` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L741) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L855)

```diff
-   39503: (ss, ws, Gs) => {
+   42157: (rr, Wr, or) => {
```

#### 58. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L860` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L746-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L746-L750) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L860)

```diff
-       k: () => Us
+       k: () => ar,
+       n: () => nr,
+       p: () => Fr,
+       t: () => Ar,
+       w: () => fr
```

#### 59. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L862-L864` → after: `L752-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L752-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L752-L776) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L862-L864)

```diff
-     var us = Gs(39489),
-       ns = Gs(10);
-     const cs = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     var mr = or(3050);
+     const xr = 8388608,
+       Vr = 1e3,
+       Zr = 3e4;
+     class dr extends Error {
+       constructor(rr, Wr, or) {
+         super(`${"fetch"===rr?"fetching":"decoding"} ${Wr} failed`, or), this.stage = rr, this.source = Wr, this.name = "ShellImageError"
+       }
+     }
+     async function Rr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.G,
+         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Sr(await gr(rr, Wr), "string" === typeof rr ? rr : null, or)
+     }
+     async function gr(rr, Wr) {
+       if ("string" !== typeof rr) return rr;
+ ... (9 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L867-L869` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L779) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L867-L869)

```diff
-       if (ss instanceof WebAssembly.RuntimeError) return !0;
-       const ws = ss instanceof Error ? ss.stack : void 0;
-       return "string" === typeof ws && cs.test(ws)
+       Xr = rr
```

#### 61. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L871-L879` → after: `L781-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L781-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L781-L813) · [Before (L871-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L871-L879)

```diff
- 
-     function Ks(ss, ws, Gs) {
-       var ns;
-       const Es = ss instanceof Error ? ss.name : "thrown",
-         Ks = (ss instanceof Error && null !== (ns = ss.stack) && void 0 !== ns ? ns : "").split("\n").filter((ss => cs.test(ss))).slice(0, 8).map((ss => ss.trim())),
-         bs = null === ws ? "wasm memory unknown" : `wasm memory ${Math.round(ws/2**20)} MB`,
-         os = null === Gs.panic ? "" : `, panic: ${(0,us.j)(Gs.panic)}`,
-         Zs = `${Es}: ${ss instanceof Error?ss.message:String(ss)}`;
-       return `${(0,us.n)(Gs.kind,Gs.refusedBytes)} ${Zs} (${bs})${os}${Ks.length>0?` | ${Ks.join(" < ")}`:""}`
+     async function Sr(rr, Wr, or) {
+       const mr = Xr,
+         xr = null === mr ? 0 : performance.now();
+       let Vr, Zr = 0;
+       try {
+         const Wr = new Blob([rr.slice()], {
+             type: "image/png"
+           }),
+           xr = createImageBitmap(Wr, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: or
+           });
+         Zr = null === mr ? 0 : performance.now(), Vr = await xr
+       } catch (Rr) {
+         throw new dr("decode", null !== Wr && void 0 !== Wr ? Wr : `${rr.byteLength} bytes`, {
+ ... (17 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L881` → after: `L815-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L815-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L815-L821) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L881)

```diff
-     const bs = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+     let Er = null;
+     const Br = new Map;
+     let Nr = 1;
+     const Ur = new Map,
+       zr = new Map,
+       Dr = new Map;
+     let pr = null;
```

#### 63. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L885-L891` → after: `L825-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L825-L828) · [Before (L885-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L885-L891)

```diff
-       let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(ss instanceof Error) || !bs.test(ss.message)) return {};
-       if (!("detached" in Gs)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, ns.R)(null === (ws = (0, ns.L)(Gs, "detached")) || void 0 === ws ? void 0 : ws.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       if (Er = rr, null !== rr) {
+         null === (Wr = rr.e_) || void 0 === Wr || Wr.call(rr, Qr);
+         for (const [Wr, or] of Br) Lr(rr, Wr, or);
+         Br.clear()
```

#### 64. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L896-L907` → after: `L832-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L832-L833) · [Before (L896-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L896-L907)

```diff
-     function Us(ss) {
-       let ws = "[object Object]";
-       try {
-         ws = String(ss)
-       } catch {}
-       if ("[object Object]" !== ws) return ws;
-       try {
-         var Gs, us;
-         return null !== (Gs = null === (us = JSON.stringify(ss)) || void 0 === us ? void 0 : us.slice(0, Zs)) && void 0 !== Gs ? Gs : ws
-       } catch {
-         return ws
-       }
+     function Lr(rr, Wr, or) {
+       Ur.has(Wr) && void 0 !== rr.J_ ? rr.J_(Wr, or) : rr.v_(Wr, or)
```

#### 65. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L921` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L837) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L921)

```diff
-       return cs(ss, ws) ? `trap=alloc_failed ${ws} bytes` : `trap=${ss}`
+       Er ? Lr(Er, rr, Wr) : Br.set(rr, Wr)
```

#### 66. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L924-L925` → after: `L840-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L840-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L840-L848) · [Before (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L924-L925)

```diff
-     function cs(ss, ws) {
-       return "unreachable" === ss && ws > 0
+     function Qr(rr) {
+       const Wr = Ur.get(rr);
+       void 0 === Wr || Wr.decoding || (Wr.decoding = !0, Sr(Wr.bytes, Wr.url, Wr.orientation).then((or => {
+         Wr.decoding = !1, Ur.get(rr) === Wr ? (Wr.failures = 0, lr(rr, or)) : or.close()
+       }), (or => {
+         Wr.decoding = !1, Wr.failures++, 1 === Wr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, or), setTimeout((() => {
+           Qr(rr)
+         }), Math.min(Vr * 2 ** (Wr.failures - 1), Zr))
+       })))
```

#### 67. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L928-L942` → after: `L851-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L851-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L851-L888) · [Before (L928-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L928-L942)

```diff
-     function Es(ss, ws, Gs) {
-       const us = function(ss) {
-         return ss instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ss.message) ? "unreachable" : /out of bounds/i.test(ss.message) ? "out_of_bounds" : "runtime_error" : (ss instanceof RangeError || ss instanceof Error && "InternalError" === ss.name) && /call stack|recurs … [truncated]
-       }(ss);
-       if ("unreachable" !== us) return {
-         kind: us,
-         panic: null,
-         refusedBytes: 0
-       };
-       const ns = ws(),
-         cs = Gs();
-       return {
-         kind: us,
-         panic: cs > 0 ? null : ns,
-         refusedBytes: cs
+     function Fr(rr) {
+       const Wr = Nr++;
+       return lr(Wr, rr), Wr
+     }
+     async function ar(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr.G,
+         xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (Vr && "string" === typeof Wr && function() {
+           if (null === pr) {
+             if ("undefined" === typeof window) return !1;
+             let rr = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === rr) try {
+               rr = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             pr = "off" !== rr
+ ... (22 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L948` → after: `L925-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L925-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/275.js#L925-L930) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/275.js#L948)

```diff
-       return ss.replace(/\s*\n\s*/g, " / ").slice(0, Ks)
+       var Wr;
+       const or = Dr.get(rr);
+       void 0 !== or && (Dr.delete(rr), zr.get(or.key) === or && zr.delete(or.key)), Ur.delete(rr);
+       const mr = Br.get(rr);
+       if (mr) return mr.close(), void Br.delete(rr);
+       null === (Wr = Er) || void 0 === Wr || Wr.q_(rr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   39573: (ss, ws, Gs) => {
+   39599: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/276.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/276.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => Ks,
-       ITEM_SPRITES: () => cs,
-       ITEM_SPRITES_WITHOUT_FILE: () => Es,
-       ITEM_SPRITE_RUNS: () => ns,
-       MAX_SPRITE_ITEM_ID: () => us
+       rasterNametag: () => Zr
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L12-L16` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/276.js#L8-L74) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/276.js#L12-L16)

```diff
-     const us = 10217,
-       ns = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       cs = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Es = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Ks = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var mr = or(39603),
+       xr = or(39607),
+       Vr = or(39682);
+     async function Zr(rr) {
+       var Wr;
+       await Vr.m.load();
+       const or = {
+           name: rr.name,
+           info: null,
+           colour: null !== (Wr = rr.nameColour) && void 0 !== Wr ? Wr : "default",
+           ranks: rr.ranks,
+           effects: [],
+           health: null,
+           Cg: null,
+           hideNameSeed: null,
+           player: !rr.isYou && void 0 === rr.relation
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 279];
+ export const ids = [277];
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L4-L7)

```diff
-   39614: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => os,
-       e: () => bs
+   42472: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       openMobLineupPreview: () => Hr,
+       openMobPreview: () => qr,
+       openPetPreview: () => ur
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L12` → after: `L10-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L10-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L10-L62) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L9-L12)

```diff
-     var us = Gs(39604),
-       ns = Gs(39601);
-     const cs = 16,
-       Es = 40;
+     var mr = or(41195),
+       xr = or(41502),
+       Vr = or(42477),
+       Zr = or(41782),
+       dr = or(41790),
+       Rr = or(41660),
+       gr = or(42484),
+       Xr = or(43342),
+       nr = or(43349),
+       Sr = or(40212),
+       Er = or(42486),
+       Br = or(42500),
+       Nr = or(42508),
+       Ur = or(42513),
+       zr = or(42648),
+       Dr = or(42527),
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L14-L16` → after: `L64-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L64-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L64-L84) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L14-L16)

```diff
- 
-     function bs(ss) {
-       const ws = Zs({
+     const cr = {},
+       br = new Map;
+ 
+     function Gr() {
+       if (null !== hr) return hr;
+       const rr = document.createElement("canvas");
+       rr.classList.add("MobPreviewCanvas");
+       const Wr = new mr.e(rr, !0, {
+         preserveDrawingBuffer: !0
+       });
+       Wr.K4 = (0, pr.f)().Yn.engine.K4;
+       const or = new xr.e(Wr);
+       or.clearColor = new Zr.f(0, 0, 0, 0), or.ambientColor = new Zr.d(1, 1, 1);
+       const gr = new Vr.b("XE", Math.PI / 2, Math.PI / 2, 1, dr.l.Zero(), or),
+         Xr = new Rr.c("light", new dr.l(-.1, 1, -.3), or);
+       return Xr.diffuse = new Zr.d(1, 1, 1), Xr.specular = new Zr.d(1, 1, 1), Xr.groundColor = new Zr.d(.5, .5, .5), or.onBeforeCameraRenderObservable.add((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L18-L36` → after: `L86-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L86-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L86-L104) · [Before (L18-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L18-L36)

```diff
-         x: 0,
-         width: ss.width
-       }, Es);
-       if (null === ws || !(0, us.c)(ws.pixels)) return null;
-       const Gs = new Uint8Array(ws.cols * ws.rows);
-       for (let us = 0; us < Gs.length; us++) Gs[us] = 0 !== ws.pixels[4 * us + 3] ? 1 : 0;
-       return {
-         cols: ws.cols,
-         rows: ws.rows,
-         drawn: Gs
-       }
-     }
- 
-     function os(ss) {
-       const ws = Zs((0, ns.b)(ss), cs);
-       return null !== ws && (0, us.c)(ws.pixels)
- ... (3 more removed lines; see GitHub link above)
+         camera: gr
+       }, hr
+     }
+ 
+     function tr(rr) {
+       return cr[rr] ??= (0, Ur.l)(rr, Gr().xx, !0).catch((Wr => {
+         throw delete cr[rr], Wr
+       })), cr[rr]
+     }
+ 
+     function er(rr) {
+       let Wr = br.get(rr);
+       return Wr || (Wr = Ar.n[rr].loadModel(Gr().xx, !1).then((rr => (rr.YF(!1), rr)), (Wr => {
+         throw br.delete(rr), Wr
+       })), br.set(rr, Wr)), Wr
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L38-L53` → after: `L106-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L106-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L106-L314) · [Before (L38-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L38-L53)

```diff
-         canvas: Gs,
-         x: us,
-         width: ns
-       } = ss;
-       if (0 === ns || 0 === Gs.height) return null;
-       if (Ks ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Ks) return null;
-       const cs = Ks.canvas;
-       cs.height = Math.min(Gs.height, ws), cs.width = Math.max(1, Math.round(ns * cs.height / Gs.height));
-       const Es = Ks;
-       return Es.imageSmoothingQuality = "high", Es.drawImage(Gs, us, 0, ns, Gs.height, 0, 0, cs.width, cs.height), {
-         cols: cs.width,
-         rows: cs.height,
-         pixels: Es.getImageData(0, 0, cs.width, cs.height).data
-       }
+         mobType: xr,
+         variation: Vr,
+         animation: Zr
+       } = rr, Rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, zr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lr = arguments.length > 3 ? arguments[3] : void 0;
+       const lr = null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.size) && void 0 !== Wr ? Wr : 1,
+         Or = null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.cosmetics) && void 0 !== or ? or : [],
+         kr = null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.eC) && void 0 !== mr ? mr : null;
+       let hr = !1,
+         cr = null,
+         br = null;
+       const {
+         engine: Ir,
+         xx: vr
+       } = Gr(), Mr = vr.onBeforeRenderObservable.add((() => {
+         var rr;
+         null === (rr = br) || void 0 === rr || rr.render(Ir.getDeltaTime())
+ ... (193 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L56-L228` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L317-L327) · [Before (L56-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L56-L228)

```diff
-   39621: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => cs,
-       g: () => Ks
-     });
-     var us = Gs(743),
-       ns = Gs(4176);
-     const cs = 30,
-       Es = 1e4;
- 
-     function Ks(ss, ws, Gs) {
-       for (const Es of us.r) {
-         var cs;
-         ss.setCosmetic(Es, null !== (cs = ws.cosmetics[Es]) && void 0 !== cs ? cs : (0, ns.c)(Es))
-       }
-       const Ks = Promise.all(us.r.map((ws => ss.untilDrawn(ws)))).then((() => !0)),
- ... (157 more removed lines; see GitHub link above)
+   39720: (rr, Wr, or) => {
+     function mr(rr) {
+       let Wr = Vr[rr];
+       const or = rr.split(" ");
+       if (or.splice(or.length - 2, 2), or.length > 0) {
+         const rr = or.join(" "),
+           mr = xr[rr];
+         mr && (Wr = mr)
+       }
+       return Wr
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L231` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L330) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L231)

```diff
-       h: () => cs
+       f: () => mr
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L233-L343` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/277.js#L332-L356) · [Before (L233-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/277.js#L233-L343)

```diff
-     const us = 4e5,
-       ns = 2;
- 
-     function cs(ss, ws, Gs) {
-       let [cs, Es] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ws], Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us, bs = Math.min(Number.isFinite(Gs) && Gs > 0 ? Gs : 1, ns);
-       const os = Math.max(0, cs, ss) * Math.max(0, Es, ws) * bs * bs;
-       return os > Ks && (bs *= Math.sqrt(Ks / os)), [Math.max(1, Math.floor(Math.max(0, ss) * bs)), Math.max(1, Math.floor(Math.max(0, ws) * bs))]
-     }
-   },
-   40043: (ss, ws, Gs) => {
-     function us(ss) {
-       return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
-     }
-     Gs.d(ws, {
-       A: () => cs,
-       c: () => ns,
- ... (95 more removed lines; see GitHub link above)
+     const xr = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [278];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   39614: (ss, ws, Gs) => {
+   41982: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L6-L289) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L6)

```diff
-       c: () => os,
+       d: () => mr,
+       h: () => xr
+     });
+     const mr = "The world isn't loaded, so no blocks can be seen.",
+       xr = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42003: (rr, Wr, or) => {
+     function mr(rr) {
+       return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
+     }
+     or.d(Wr, {
+       b: () => mr
+     })
+   },
+   41932: (rr, Wr, or) => {
+     or.d(Wr, {
+ ... (268 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L12` → after: `L292-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L292-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L292-L556) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L9-L12)

```diff
-     var us = Gs(39604),
-       ns = Gs(39601);
-     const cs = 16,
-       Es = 40;
+     var mr = or(41982),
+       xr = or(40599);
+ 
+     function Vr(rr) {
+       return {
+         current: () => rr,
+         watch: () => () => {}
+       }
+     }
+ 
+     function Zr() {}
+     const dr = Object.freeze([0, 0, 0]),
+       Rr = {
+         states: {
+           health: Vr({
+             health: null,
+ ... (249 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L16-L33` → after: `L560-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L560-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L560-L741) · [Before (L16-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L16-L33)

```diff
-       const ws = Zs({
-         canvas: ss,
-         x: 0,
-         width: ss.width
-       }, Es);
-       if (null === ws || !(0, us.c)(ws.pixels)) return null;
-       const Gs = new Uint8Array(ws.cols * ws.rows);
-       for (let us = 0; us < Gs.length; us++) Gs[us] = 0 !== ws.pixels[4 * us + 3] ? 1 : 0;
-       return {
-         cols: ws.cols,
-         rows: ws.rows,
-         drawn: Gs
-       }
-     }
- 
-     function os(ss) {
- ... (2 more removed lines; see GitHub link above)
+       const Wr = new Map,
+         or = or => {
+           if ("string" !== typeof or) return;
+           let mr = Wr.get(or);
+           return void 0 === mr && (mr = rr(or), void 0 !== mr && Wr.set(or, mr)), mr
+         };
+       return new Proxy({}, {
+         get: (rr, Wr) => or(Wr),
+         has: (rr, Wr) => void 0 !== or(Wr)
+       })
+     }
+ 
+     function Dr(rr) {
+       const Wr = (0, dr.e)(rr);
+       return void 0 !== Wr && (0, dr.g)(Wr) === rr
+     }
+ ... (166 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L37-L47` → after: `L745-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L745-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L745-L830) · [Before (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L37-L47)

```diff
-       let {
-         canvas: Gs,
-         x: us,
-         width: ns
-       } = ss;
-       if (0 === ns || 0 === Gs.height) return null;
-       if (Ks ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Ks) return null;
-       const cs = Ks.canvas;
-       cs.height = Math.min(Gs.height, ws), cs.width = Math.max(1, Math.round(ns * cs.height / Gs.height));
+       if (Zr(rr)) throw rr;
+       console.error(Wr, rr)
+     }
+ 
+     function Rr(rr, Wr, or, xr, Vr) {
+       if (Wr % xr !== 0 || Wr + or > rr.byteLength) throw new mr(`${Vr}: ${or} bytes at ${Wr}, ${xr}-aligned, outside ${rr.byteLength} bytes of memory`)
+     }
+ 
+     function gr(rr, Wr, or, mr, xr) {
+       return 0 === or ? null : (Rr(Wr, or, mr * rr.BYTES_PER_ELEMENT, rr.BYTES_PER_ELEMENT, xr), new rr(Wr, or, mr))
+     }
+ 
+     function Xr(rr, Wr, or, mr, xr) {
+       return 0 === Wr ? null : (Rr(rr, Wr, or, mr, xr), new DataView(rr, Wr, or))
+     }
+   },
+ ... (70 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L49-L132` → after: `L832-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L832-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L832-L840) · [Before (L49-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L49-L132)

```diff
-       return Es.imageSmoothingQuality = "high", Es.drawImage(Gs, us, 0, ns, Gs.height, 0, 0, cs.width, cs.height), {
-         cols: cs.width,
-         rows: cs.height,
-         pixels: Es.getImageData(0, 0, cs.width, cs.height).data
-       }
-     }
-   },
-   39621: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => cs,
-       g: () => Ks
-     });
-     var us = Gs(743),
-       ns = Gs(4176);
-     const cs = 30,
-       Es = 1e4;
- ... (68 more removed lines; see GitHub link above)
+       if ((null === Wr || void 0 === Wr ? void 0 : Wr.running) !== rr) throw new Error("the core's session has ended");
+       const or = await Sr(Wr.shell.audio).catch((rr => {
+         throw new mr(rr)
+       }));
+       if (null !== Zr) return Zr;
+       if (Vr !== Wr || rr.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (Zr = or.startGameHost(rr, Wr.shell), null === Zr) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return Zr
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L135-L232` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/278.js#L843) · [Before (L135-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/278.js#L135-L232)

```diff
-       return "js"
-     }
- 
-     function xs() {
-       return () => {}
-     }
- 
-     function qs() {
-       return new Promise((ss => {
-         requestAnimationFrame((() => {
-           ss()
-         }))
-       }))
-     }
-     const ks = {
-       resize: () => {},
- ... (82 more removed lines; see GitHub link above)
+       null !== Zr && (null !== Rr ? Rr.endGameHost(Zr) : Zr.closeGame()), Zr = null, Vr = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/279.js#L4)

```diff
-   39626: (ss, ws, Gs) => {
+   39988: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/279.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/279.js#L6)

```diff
-       rasterNametag: () => Es
+       default: () => Qr
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L11` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/279.js#L8-L48) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/279.js#L8-L11)

```diff
-     var us = Gs(39631),
-       ns = Gs(39638),
-       cs = Gs(39735);
-     async function Es(ss) {
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(1820),
+       Zr = or(1240),
+       dr = or(125),
+       Rr = or(1329),
+       gr = or(1733),
+       Xr = or(1806),
+       nr = or(5892),
+       Sr = or(1644),
+       Er = or(5832),
+       Br = or(1425);
+     const Nr = 2;
+ 
+     function Ur(rr) {
+       return "firstPartyGame" === rr.type ? {
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L13-L23` → after: `L50-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L50-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/279.js#L50-L61) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/279.js#L13-L23)

```diff
-       await cs.n.load();
-       const Gs = {
-           name: ss.name,
-           info: null,
-           colour: null !== (ws = ss.nameColour) && void 0 !== ws ? ws : "default",
-           ranks: ss.ranks,
-           effects: [],
-           health: null,
-           YE: null,
-           hideNameSeed: null,
-           player: !ss.isYou && void 0 === ss.relation
+       let {
+         category: or,
+         title: mr,
+         tintColour: xr,
+         layout: Vr,
+         gameCount: Zr,
+         games: dr,
+         landscape: Rr = !1
+       } = rr;
+       const gr = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.slice(0, Zr)) && void 0 !== Wr ? Wr : [],
+         nr = {
+           "--custom-game-place-tint": xr
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L25-L27` → after: `L63-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L63-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/279.js#L63-L167) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/279.js#L25-L27)

```diff
-         Es = document.createElement("canvas");
-       Es.getContext("2d", {
-         willReadFrequently: !0
+         Er = Vr.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
+         Ur = Vr.bigTiles ? 1 : Nr;
+       return (0, Br.jsxs)("div", {
+         className: "CustomGamePlacePanel AnimFadeIn",
+         style: nr,
+         children: [(0, Br.jsx)("h2", {
+           className: "CustomGamePlacePanelHeading",
+           children: (0, Br.jsxs)(Xr.LinkPreserveSearch, {
+             to: `/custom-games/${encodeURIComponent(or)}`,
+             className: "CustomGamePlacePanelTitle SmallTextBold",
+             children: [(0, Br.jsx)("span", {
+               children: mr
+             }), (0, Br.jsx)(Sr.e, {
+               name: "arrow-up"
+             })]
+           })
+ ... (89 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L29-L34` → after: `L169-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L169-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/279.js#L169-L212) · [Before (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/279.js#L29-L34)

```diff
-       const [Ks, bs] = (0, ns.c)((0, ns.e)(us.c.Nametag, Gs), Es, !0);
-       return 0 === Ks || 0 === bs ? null : {
-         src: Es.toDataURL("image/png"),
-         width: Ks,
-         height: bs
-       }
+       const Nr = dr.c[Er],
+         Ur = Zr.b[Er],
+         zr = null !== (rr = null === Sr || void 0 === Sr ? void 0 : Sr[Er]) && void 0 !== rr ? rr : null,
+         pr = Lr[Er],
+         Qr = Ur.map(((rr, or) => {
+           var mr;
+           return {
+             id: rr.id,
+             category: rr.category,
+             title: Wr(rr.displayTranslationKey),
+             tintColour: rr.tintColour,
+             layout: pr[or],
+             gameCount: rr.maxGames,
+             games: null !== (mr = null === zr || void 0 === zr ? void 0 : zr[rr.id]) && void 0 !== mr ? mr : null
+           }
+         }));
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39778: (ss, ws, Gs) => {
+   40013: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L59` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L6) · [Before (L6-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L6-L59)

```diff
-       c: () => Ks,
-       e: () => Es
-     });
-     var us = Gs(5632);
-     let ns = null,
-       cs = null;
- 
-     function Es() {
-       return cs ??= Gs.e(276).then((() => Gs(39573))).then((ss => {
-         let {
-           ITEM_SPRITES: ws,
-           ITEM_SPRITES_WITHOUT_FILE: Gs,
-           ITEM_FILES_WITHOUT_SPRITE: cs
-         } = ss;
-         ns = function(ss, ws, Gs) {
-           const ns = new Set,
- ... (38 more removed lines; see GitHub link above)
+       c: () => zr
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L61-L102` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L8-L18) · [Before (L61-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L61-L102)

```diff
-     var us = Gs(39683),
-       ns = Gs(9173),
-       cs = Gs(9266),
-       Es = Gs(39690),
-       Ks = Gs(39694),
-       bs = Gs(39700),
-       os = Gs(9616),
-       Zs = Gs(9744),
-       Us = Gs(39706),
-       Ps = Gs(9967),
-       xs = Gs(9030),
-       qs = Gs(10224),
-       ks = Gs(39710),
-       Qs = Gs(39712),
-       Ms = Gs(10241),
-       ls = Gs(39716),
- ... (26 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(40019),
+       dr = or(4122),
+       Rr = or(4129);
+     const gr = new Map([
+       [Rr.lb, () => or.e(320).then((() => or(52857))).then((rr => rr.default))]
+     ]);
+     var Xr = or(1644),
+       nr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L130` → after: `L23-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L23-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L23-L40) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L130)

```diff
-       return "string" === typeof ss && Fs && null !== (ws = ys.get(ss.toLowerCase())) && void 0 !== ws ? ws : null
+       const [or, xr] = (0, mr.useState)(null);
+       return (0, mr.useEffect)((() => {
+         if (null === rr || Sr.has(rr) || ! function(rr) {
+             return gr.has(rr)
+           }(rr)) return;
+         let Wr = !0;
+         return async function(rr) {
+           const Wr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gr).get(rr);
+           return Wr ? Wr().catch((Wr => (console.error(`Failed to load achievement art for ${rr}`, Wr), null))) : null
+         }(rr).then((or => {
+           null !== or && (Sr.set(rr, or), Wr && xr({
+             scope: rr,
+             art: or
+           }))
+         })), () => {
+           Wr = !1
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L134-L136` → after: `L46-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L46-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L46-L101) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L134-L136)

```diff
-       return zs.add(ss), () => {
-         zs.delete(ss)
-       }
+       let {
+         src: Wr,
+         silhouette: or
+       } = rr;
+       const [xr] = (0, mr.useState)((() => Nr++)), [Vr, Zr] = (0, mr.useState)(!1);
+       if (Vr) return null;
+       const dr = `AchievementArtOutline${xr}${or?"Silhouette":""}`;
+       return (0, nr.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, nr.jsxs)("filter", {
+           id: dr,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, nr.jsx)("feComponentTransfer", {
+             in: or ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L139` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L141) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L139)

```diff
-   39667: (ss, ws, Gs) => {
+   40026: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L141-L142` → after: `L143-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L143-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L143-L159) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L141-L142)

```diff
-       b: () => ns,
-       f: () => Es
+       B: () => Nr,
+       D: () => gr,
+       H: () => Sr,
+       L: () => Er,
+       P: () => nr,
+       T: () => Fr,
+       d: () => Kr,
+       e: () => Lr,
+       f: () => Rr,
+       h: () => zr,
+       j: () => Br,
+       l: () => Qr,
+       m: () => Dr,
+       n: () => pr,
+       r: () => Zr,
+       u: () => Ur,
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L144-L156` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L161-L163) · [Before (L144-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L144-L156)

```diff
-     var us = Gs(10334);
- 
-     function ns(ss) {
-       const [ws, Gs, , , us] = ss.icon;
-       return {
-         width: ws,
-         height: Gs,
-         path: "string" === typeof us ? us : us.join(" ")
-       }
-     }
-     const cs = new Map([
-       ["trophy", ns(us.d)]
-     ]);
+     var mr = or(4129),
+       xr = or(4122),
+       Vr = or(4692);
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L158-L160` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L165-L166) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L158-L160)

```diff
-     function Es(ss) {
-       var ws;
-       return null !== (ws = cs.get(ss)) && void 0 !== ws ? ws : null
+     function Zr(rr, Wr) {
+       return rr(`achievements:set_${Wr}`)
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L162-L173` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L168-L176) · [Before (L162-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L162-L173)

```diff
-   },
-   39744: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Zs,
-       g: () => bs,
-       k: () => Ks,
-       l: () => os
-     });
-     var us = Gs(2319);
-     let ns = null,
-       cs = 0;
-     const Es = new Set;
+     const dr = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
```

#### 11. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L175-L176` → after: `L178-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L178-L187) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L175-L176)

```diff
-     function Ks() {
-       return ns
+     function Rr(rr, Wr, or) {
+       let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Vr = rr(dr[Wr], {
+         game: Zr(rr, or),
+         minutes: mr.l
+       });
+       return null === xr ? Vr : rr("achievements:countsInWithMaxPerMinute", {
+         where: Vr,
+         max: xr
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L179-L180` → after: `L190-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L190-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L190-L204) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L179-L180)

```diff
-     function bs() {
-       return cs
+     function gr(rr, Wr, or, Vr) {
+       const dr = Vr.filter((rr => {
+         var Wr;
+         return (null === (Wr = (0, xr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope) === or
+       })).length;
+       if (or === mr.lb) return 1 === dr ? rr("achievements:toastBackfillAccountOne") : rr("achievements:toastBackfillAccountMany", {
+         count: dr.toLocaleString(Wr)
+       });
+       const Rr = Zr(rr, or);
+       return 1 === dr ? rr("achievements:toastBackfillOne", {
+         game: Rr
+       }) : rr("achievements:toastBackfillMany", {
+         count: dr.toLocaleString(Wr),
+         game: Rr
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L183-L185` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L207-L213) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L183-L185)

```diff
-     function os(ss) {
-       ns = ss, cs++, (0, us.e)();
-       for (const ws of Es) ws()
+     function Xr(rr, Wr, or) {
+       const mr = or.amount.toLocaleString(Wr);
+       return 1 === or.amount ? rr(`achievements:reward_${or.currency}_one`, {
+         count: mr
+       }) : rr(`achievements:reward_${or.currency}_many`, {
+         count: mr
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L188-L189` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L216-L220) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L188-L189)

```diff
-     function Zs(ss) {
-       Es.add(ss)
+     function nr(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
+       return or <= 0 || null === (0, Vr.e)(mr) ? null : rr("achievements:seasonPassXp", {
+         xp: or.toLocaleString(Wr)
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L201-L204` → after: `L223-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L223-L227) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L201-L204)

```diff
-     function Es() {
-       return ns ??= Gs.e(83).then((() => Gs(45640))).catch((ss => {
-         throw ns = null, ss
-       })), ns
+     function Sr(rr, Wr, or, mr) {
+       const xr = nr(rr, Wr, or),
+         Vr = null === xr ? [] : [xr];
+       for (const Zr of mr) Vr.push(Xr(rr, Wr, Zr));
+       return Vr
```

#### 16. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L207-L213` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L230-L240) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L207-L213)

```diff
-     function Ks() {
-       return cs ??= Promise.all([Es(), (0, us.e)()]).then((ss => {
-         let [ws] = ss;
-         return ws
-       }), (ss => {
-         throw cs = null, ss
-       })), cs
+     function Er(rr, Wr, or, mr, xr) {
+       const Vr = Sr(rr, Wr, or, mr);
+       if (0 === Vr.length) return null;
+       const dr = 1 === Vr.length ? Vr[0] : rr("achievements:claimAnd", {
+         first: Vr.slice(0, -1).join(", "),
+         last: Vr.at(-1)
+       });
+       return null === xr ? dr : rr("achievements:toastClaimIn", {
+         what: dr,
+         game: Zr(rr, xr)
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L242-L243` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L243-L244) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L242-L243)

```diff
-     function ks(ss) {
-       return "object" !== typeof ss || null === ss || Array.isArray(ss) ? void 0 : ss
+     function Br(rr, Wr) {
+       return rr(`achievements:difficulty_${Wr}`)
```

#### 18. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L248)

```diff
-       return "string" === typeof ss ? (0, bs.o)(ss, ws) : ws
+       return Wr.hidden ? rr("achievements:secretTitle") : Wr.definition.title
```

#### 19. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L251-L252` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L251-L254) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L251-L252)

```diff
-     function ls(ss) {
-       return Ms(ss.width, Zs)
+     function Ur(rr, Wr) {
+       return rr("achievements:tier", {
+         tier: `${Wr.index}/${Wr.count}`
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L256-L258` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L258-L260) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L256-L258)

```diff
-       var Gs;
-       const us = null !== (Gs = ss.applyTo) && void 0 !== Gs ? Gs : "both";
-       return "both" === us || us === ws
+       return Wr.hidden ? Wr.definition.hint ? rr("achievements:secretHint", {
+         hint: Wr.definition.hint
+       }) : "" : Wr.definition.description
```

#### 21. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L261-L263` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L263-L264) · [Before (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L261-L263)

```diff
-     function ms(ss) {
-       const ws = ls(ss);
-       return "glow" === ss.style ? ws * Us : Math.ceil(ws / 2) + 1
+     function Dr(rr, Wr) {
+       return null !== Wr.unlockedAt || Wr.hidden || null === Wr.progressLimit ? null : rr(`achievements:progressLimit_${Wr.progressLimit}`)
```

#### 22. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L267-L288` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L268-L270) · [Before (L267-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L267-L288)

```diff
-       var us, Zs;
-       const gs = null !== (us = ks(ss.info)) && void 0 !== us ? us : {},
-         rs = "string" === typeof ss.name ? ss.name : "",
-         Ds = gs.subtitle;
-       if (Array.isArray(gs.content) && 0 === gs.content.length && !(Array.isArray(Ds) && Ds.length > 0)) return null;
-       const ys = "number" === typeof ss.hideNameSeed ? ss.hideNameSeed : null,
-         Fs = "" === rs || !0 === ss.mesh ? rs : (0, ns.c)(rs, !Gs.canSeeRealPlayerNames, ys);
-       if (!Fs && !gs.content) return null;
-       const zs = "string" === typeof ss.colour ? ss.colour : "default",
-         Os = Object.hasOwn(cs.y, zs) ? cs.y[zs] : void 0,
-         Is = gs.content ? (0, bs.g)(gs.content, bs.c.DEFAULT_FONT_SIZE, Gs, Os) : [{
-           kind: "text",
-           text: Fs,
-           size: bs.c.DEFAULT_FONT_SIZE,
-           colour: Os
-         }],
- ... (6 more removed lines; see GitHub link above)
+       const mr = rr(`achievements:rarity_${or.tier}`);
+       if (or.percent > 0 && or.percent < .1) return rr("achievements:rarityUnderTenth", {
+         tier: mr
```

#### 23. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L290-L294` → after: `L272-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L272-L276) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L290-L294)

```diff
-       for (const ns of Array.isArray(ss.ranks) ? ss.ranks : []) {
-         const ss = (0, bs.p)(ns);
-         null !== ss && void 0 !== ss && ss.nameTag && ss.visible && es.push({
-           kind: "rank",
-           rank: ss
+       const xr = or.percent < 1 ? 1 : 0;
+       return rr("achievements:rarityLine", {
+         tier: mr,
+         percent: (Math.floor(or.percent * 10 ** xr) / 10 ** xr).toLocaleString(Wr, {
+           maximumFractionDigits: xr
```

#### 24. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L296-L456` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L278) · [Before (L296-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L296-L456)

```diff
-       }
-       es.push(...Is);
-       const Ts = Bs && "" !== rs ? Gs.socialBadge(rs) : null;
-       null !== Ts && es.push({
-         kind: "rank",
-         rank: Es.j[Ts]
-       }), "number" === typeof ss.YE && es.push({
-         kind: "text",
-         text: ` ${ss.YE}m`,
-         size: bs.c.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const hs = Ds ? (0, bs.g)(Ds, bs.c.DEFAULT_SUBTITLE_FONT_SIZE, Gs) : null,
-         Ss = "string" === typeof gs.backgroundColor ? gs.backgroundColor : "#22283b",
-         ts = "string" === typeof gs.subtitleBackgroundColor ? gs.subtitleBackgroundColor : "#1a1e2d",
-         Rs = ks(gs.healthbar),
- ... (145 more removed lines; see GitHub link above)
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L460-L525` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L282-L286) · [Before (L460-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L460-L525)

```diff
-       return "string" === typeof ss ? ss : Zs(ss) ? "string" === typeof ss.translationKey ? ws.translate(ss.translationKey, ss.params).map((ss => "string" === typeof ss ? ss : ss.icon)).join("") : "string" === typeof ss.entityName ? ws.shownPlayerName(ss.entityName) : "" : void 0 … [truncated]
-     }
- 
-     function ks(ss, ws, Gs, us) {
-       if (!Array.isArray(ss)) return [];
-       const cs = [];
-       for (const os of ss) {
-         var Es, bs;
-         if (Zs(os) && "chatTag" in os) {
-           cs.push({
-             kind: "rank",
-             rank: os
-           });
-           continue
-         }
-         if (Zs(os) && "icon" in os && !("mainRGB" in os)) {
- ... (50 more removed lines; see GitHub link above)
+       return new Date(1e3 * Wr).toLocaleDateString(rr, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L529-L535` → after: `L290-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L290-L294) · [Before (L529-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L529-L535)

```diff
-       const Gs = Qs(ss),
-         us = Qs(ws);
-       return void 0 === ss && !us || !Gs && void 0 === ws ? 0 : Gs !== us ? .5 * Ks.HORIZONTAL_PADDING : 0
-     }
- 
-     function ls(ss) {
-       return "rank" === ss.kind ? Ks.DEFAULT_FONT_SIZE : ss.size
+       return new Date(Wr).toLocaleDateString(rr, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L539-L542` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L298-L300) · [Before (L539-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L539-L542)

```diff
-       return "icon" === ss.kind ? ss.size : "rank" === ss.kind ? ss.rank.icon === us.o ? cs.d + Ks.HORIZONTAL_PADDING : function(ss, ws) {
-         const Gs = ws.rankIcon(ss.rank.icon);
-         return Gs ? bs * (Gs.width / Gs.height) : bs
-       }(ss, Gs) + Ks.HORIZONTAL_PADDING : (Gs.glyphsShown(ss.text), ws.font = os(ss.size), ws.measureText(ss.text).width)
+       return rr(`achievements:timeLeft_${or.unit}`, {
+         count: or.count.toLocaleString(Wr)
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L546-L640` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L304-L306) · [Before (L546-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L546-L640)

```diff
-       if (0 === ss.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let us = 0;
-       for (const Es of ss) us = Math.max(us, ls(Es));
-       const ns = [];
-       let cs = Ms(void 0, ss[0]);
-       for (let Es = 0; Es < ss.length; Es++) {
-         const us = cs;
-         cs += Cs(ss[Es], ws, Gs), cs += Ms(ss[Es], ss[Es + 1]), ns.push({
-           x: us,
-           width: cs - us
-         })
-       }
- ... (79 more removed lines; see GitHub link above)
+       return rr("achievements:endsIn", {
+         time: lr(rr, Wr, or)
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L643-L644` → after: `L309-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L309-L314) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L643-L644)

```diff
-     function Fs(ss, ws, Gs, us, ns, cs) {
-       ss.save(), ss.translate(Gs, us), ss.scale(ns, ns), ss.fillStyle = cs, ss.fill(ws), ss.restore()
+     function Fr(rr, Wr, or) {
+       return rr("achievements:levelProgress", {
+         value: or.xpIntoLevel.toLocaleString(Wr),
+         target: or.xpForNextLevel.toLocaleString(Wr),
+         next: (or.level + 1).toLocaleString(Wr)
+       })
```

#### 30. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L647` → after: `L317-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L317-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L317-L321) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L647)

```diff
-   39735: (ss, ws, Gs) => {
+   39999: (rr, Wr, or) => {
+     const mr = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, or(1329).b)(mr)
+   },
+   40036: (rr, Wr, or) => {
```

#### 31. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L650-L657` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L325) · [Before (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L650-L657)

```diff
-       h: () => bw,
-       l: () => ds,
-       n: () => sw,
-       p: () => ww,
-       q: () => Gw,
-       u: () => Uw,
-       w: () => is,
-       A: () => Xs
+       h: () => lr
```

#### 32. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L659-L694` → after: `L327-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L327-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L327-L340) · [Before (L659-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L659-L694)

```diff
-     var us = Gs(6278),
-       ns = Gs(6302),
-       cs = Gs(37345),
-       Es = Gs(5624),
-       Ks = Gs(5616),
-       bs = Gs(1667),
-       os = Gs(39644),
-       Zs = Gs(100),
-       Us = Gs(1449),
-       Ps = Gs(39681),
-       xs = Gs(39744),
-       qs = Gs(418),
-       ks = Gs(39748);
-     const Qs = "Jetbrains Mono",
-       Ms = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       ls = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
- ... (20 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1952),
+       Vr = or.n(xr),
+       Zr = or(684),
+       dr = or(699),
+       Rr = or(2136),
+       gr = or(1793),
+       Xr = or(1972),
+       nr = or(1966),
+       Sr = or(1267);
+     const Er = new(Vr())({
+         ttl: 6e4,
+         max: 100
+       }),
```

#### 33. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L747` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L344) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L747)

```diff
-       fs++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (ys.clear(), Fs.clear(), zs = !1, Ns = "all") : "none" === Ns && (Ns = "notBoards");
+       Er.clear();
```

#### 34. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L821-L822` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L349-L350) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L821-L822)

```diff
-       if ("none" === Ns || null === ss) return;
-       ss(ps, "all" === Ns ? 0 : vs, new Uint8Array(0)) && (Ns = "none")
+       var Wr, or, mr;
+       return `${null!==(Wr=rr.playerUrlId)&&void 0!==Wr?Wr:""}|${null!==(or=rr.playerLowerCaseName)&&void 0!==or?or:""}|${null!==(mr=rr.achScope)&&void 0!==mr?mr:""}|${!0===rr.achAll}`
```

#### 35. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L824-L825` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L352-L354) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L824-L825)

```diff
-     const nw = new Map,
-       Ew = new Map;
+     const zr = new Set([420, 435]),
+       Dr = new WeakSet;
+     const pr = 1500;
```

#### 36. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L827-L829` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L356-L357) · [Before (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L827-L829)

```diff
-     function Jw(ss, ws, Gs) {
-       var us;
-       const ns = Gs ? `${ss}#${Gs.join(",")}` : ss,
+     function Kr(rr, Wr) {
+       const or = Ur(Wr),
```

#### 37. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L831-L840` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L359-L360) · [Before (L831-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L831-L840)

```diff
-       if (cs) return cs.image;
-       const Es = {
-         image: null !== (us = Ew.get(ns)) && void 0 !== us ? us : null
-       };
-       return nw.set(ns, Es), ws().then((async ss => {
-         if (null === ss) return null;
-         const ws = new Image;
-         ws.crossOrigin = "anonymous", ws.src = ss, await ws.decode();
-         const us = await createImageBitmap(ws);
-         if (!Gs) return us;
+       if ((null === mr || void 0 === mr ? void 0 : mr.userContext) === rr) return mr.response;
+       const xr = async function(rr, Wr) {
```

#### 38. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L842-L851` → after: `L362-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L362-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L362-L367) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L842-L851)

```diff
-           return function(ss, ws) {
-             let [Gs, us, ns] = ws;
-             const cs = (0, os.i)(ss.width, ss.height),
-               {
-                 canvas: Es
-               } = cs;
-             return cs.drawImage(ss, 0, 0), cs.globalCompositeOperation = "multiply", cs.fillStyle = `rgb(${Gs}, ${us}, ${ns})`, cs.fillRect(0, 0, Es.width, Es.height), cs.globalCompositeOperation = "destination-in", cs.drawImage(ss, 0, 0), Es
-           }(us, Gs)
-         } finally {
-           us.close()
+           return await rr()
+         } catch (mr) {
+           var or;
+           if (!(mr instanceof Zr.e) || 429 !== mr.httpCode) throw mr;
+           if (await (0, dr.L)((0, Xr.h)(Math.max(pr, null !== (or = mr.retryAfterMs) && void 0 !== or ? or : 0))), !Wr()) throw Dr.add(mr), mr;
+           return rr()
```

#### 39. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L853-L869` → after: `L369-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L369-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L369-L388) · [Before (L853-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L853-L869)

```diff
-       })).then((ss => {
-         nw.get(ns) === Es && Ew.delete(ns), ss !== Es.image && (Es.image = ss, is(!1))
-       }), (ws => {
-         console.warn(`[bloxd-wasm-client] text icon ${ss} did not load`, ws), nw.get(ns) === Es && (nw.delete(ns), Ew.delete(ns), null !== Es.image && is(!1))
-       })), Es.image
-     }(0, xs.c)((() => {
-       Ew.clear();
-       for (const [ss, {
-           image: ws
-         }] of nw) null !== ws && Ew.set(ss, ws);
-       nw.clear(), is(!1)
-     }));
-     const Kw = new Set(us.e),
-       jw = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
- 
-     function bw() {
- ... (1 more removed lines; see GitHub link above)
+       }((() => gr.e.makeSocialApiRequest("/social/get-player-achievements", rr, Wr)), (() => {
+         var rr;
+         return (null === (rr = Er.get(or)) || void 0 === rr ? void 0 : rr.response) === xr
+       })).then((rr => function(rr) {
+         var Wr, or;
+         return null === rr.achView ? rr : {
+           ...rr,
+           achReleasedScopes: null !== (Wr = rr.achReleasedScopes) && void 0 !== Wr ? Wr : [],
+           achOwnAll: null !== (or = rr.achOwnAll) && void 0 !== or ? or : null
+         }
+       }(rr)));
+       return Er.set(or, {
+         userContext: rr,
+         response: xr
+       }), xr.catch((rr => {
+         var Wr;
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L873-L934` → after: `L392-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L392-L395) · [Before (L873-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L873-L934)

```diff
-       return Kw.has(ss) ? Jw(`icon:${ss}`, (async () => {
-         var ws, Gs;
-         return null !== (ws = null === (Gs = (0, xs.k)()) || void 0 === Gs ? void 0 : Gs.textureUrl(ss)) && void 0 !== ws ? ws : (await (0, Os.b)()).ingameIconUrl(ss)
-       })) : null
-     }
-     let Zw = "unasked";
-     const Uw = {
-       get canSeeRealPlayerNames() {
-         return Zs.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return Zs.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return as
-       },
- ... (46 more removed lines; see GitHub link above)
+       return rr.urlId ? {
+         playerUrlId: rr.urlId
+       } : {
+         playerLowerCaseName: rr.name.toLowerCase()
```

#### 41. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L948` → after: `L400-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L400-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/280.js#L400-L453) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/280.js#L948)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
+       const {
+         userContext: Wr,
+         isUserContextUpdating: or
+       } = (0, Sr.d)(), xr = null === rr || void 0 === rr ? void 0 : rr.playerUrlId, Vr = null === rr || void 0 === rr ? void 0 : rr.playerLowerCaseName, Zr = null === rr || void 0 === rr ? void 0 : rr.achScope, dr = null === rr || void 0 === rr ? void 0 : rr.achAll, Rr = rr && Ur … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [nr, Er] = (0, mr.useState)(0);
+       return (0, mr.useEffect)((() => {
+         const rr = () => {
+           Er((rr => rr + 1))
+         };
+         return Br.add(rr), () => {
+           Br.delete(rr)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L8` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L4-L23) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L4-L8)

```diff
-   39644: (ss, ws, Gs) => {
-     function us(ss, ws, Gs) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, ws).getContext("2d", Gs);
-       const us = document.createElement("canvas");
-       return us.width = ss, us.height = ws, us.getContext("2d", Gs)
+   40021: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Xr,
+       c: () => Sr,
+       f: () => nr
+     });
+     var mr = or(4129);
+ 
+     function xr(rr) {
+       return Number.isInteger(rr) && rr > 0 && rr <= mr.p
+     }
+ 
+     function Vr(rr, Wr, or, Vr) {
+       const Rr = (0, mr.wb)(Wr);
+       return void 0 === Wr.reward || Vr && xr(Wr.reward) || Rr.push(`reward must be an integer 1-${mr.p}, in a set with a reward`), (0, mr.rb)(rr) || Rr.push(`id must match ${mr.f} and not be a prototype key`), Wr.progress && (Object.hasOwn(or, Wr.progress.counter) || Rr.push(`pr … [truncated]
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L12-L17` → after: `L27-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L27-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L27-L701) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L12-L17)

```diff
-       return ss.getContext("2d", ws)
-     }
-     Gs.d(ws, {
-       e: () => ns,
-       i: () => us
-     })
+       return void 0 === Wr || void 0 !== rr.retiresAt && Date.parse(rr.retiresAt) <= Date.parse(Wr) ? rr : {
+         ...rr,
+         retiresAt: Wr
+       }
+     }
+     const gr = function(rr) {
+         var Wr, or, gr, Xr, nr;
+         const Sr = null !== (Wr = rr.counters) && void 0 !== Wr ? Wr : {},
+           Er = function(rr) {
+             const Wr = [],
+               or = rr.scope === mr.lb;
+             (0, mr.rb)(rr.scope) || Wr.push(`scope must match ${mr.f} and not be a prototype key`), or !== (rr.games === mr.A) ? Wr.push(`games is "${mr.A}" exactly for the ${mr.lb} set`) : 0 === rr.games.length && Wr.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: xr = null
+             } = rr;
+             null === xr || Number.isInteger(xr) && xr > 0 || Wr.push("seedVersion must be a positive integer");
+ ... (659 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L19-L30` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L703) · [Before (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L19-L30)

```diff
-   39748: (ss, ws, Gs) => {
-     function us() {
-       return Gs(39755)
-     }
- 
-     function ns() {
-       return Gs(39764)
-     }
- 
-     function cs(ss) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
-     }
+   40043: (rr, Wr, or) => {
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L34-L35` → after: `L707-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L707-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L707-L770) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L34-L35)

```diff
-       i: () => ns
-     })
+       g: () => nr
+     });
+     var mr = or(37512);
+     const xr = !1,
+       Vr = 12e3,
+       Zr = 101,
+       dr = mr.d,
+       Rr = (() => {
+         const rr = (Vr / 1e3) ** (1 / (Zr - 2)),
+           Wr = 1e3 / dr,
+           or = [0, 0];
+         for (let mr = 2; mr <= Zr; mr++) or.push(or[mr - 1] + Math.round(Wr * rr ** (mr - 2)) * dr);
+         return or
+       })();
+ 
+     function gr(rr) {
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L37-L40` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L772) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L37-L40)

```diff
-   40043: (ss, ws, Gs) => {
-     function us(ss) {
-       return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
-     }
+   40032: (rr, Wr, or) => {
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L42-L49` → after: `L774-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L774-L778) · [Before (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L42-L49)

```diff
-       A: () => cs,
-       c: () => ns,
-       g: () => bs,
-       k: () => Zs,
-       o: () => Ks,
-       r: () => Es,
-       u: () => os,
-       y: () => us
+       b: () => Rr,
+       f: () => dr,
+       i: () => Sr,
+       l: () => gr,
+       o: () => Er
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L51-L112` → after: `L780-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L780-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L780-L789) · [Before (L51-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L51-L112)

```diff
-     const ns = "https://discord.gg/playbloxd";
- 
-     function cs(ss, ws) {
-       return "download" === ss ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === ss || "noContext" === ss || "graphicsLost" === ss ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ss}Title`,
-         help: `wasmUnsupported:${ss}Help${ws?"App":""}`,
-         helpValues: {},
- ... (46 more removed lines; see GitHub link above)
+     var mr = or(128),
+       xr = or(4122),
+       Vr = or(4129),
+       Zr = or(4119);
+     const dr = 3,
+       Rr = 64,
+       gr = 20,
+       Xr = 64,
+       nr = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L116-L137` → after: `L793-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L793-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L793-L814) · [Before (L116-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L116-L137)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
-     }
- 
-     function Zs(ss, ws, Gs) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Gs ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
- ... (6 more removed lines; see GitHub link above)
+         unlocks: (0, mr.j)(),
+         claims: (0, mr.j)(),
+         counters: (0, mr.j)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, mr.j)(),
+         companions: (0, mr.j)(),
+         announcedOutOfGame: [],
+         schema: nr,
+         unknownFields: (0, mr.j)()
+       }
+     }
+ 
+     function Er(rr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L140-L144` → after: `L817-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L817-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/281.js#L817-L880) · [Before (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/281.js#L140-L144)

```diff
-   39755: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   39764: (ss, ws, Gs) => {
-     ss.exports = Gs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   40019: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       h: () => dr
+     });
+     var mr = or(4122),
+       xr = or(4129),
+       Vr = or(40021);
+     class Zr {
+       constructor(rr) {
+         this.sets = rr, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const Wr = rr.filter((rr => rr.games === xr.A));
+         if (1 !== Wr.length) throw new Error(`Expected one global achievement set, got ${Wr.length}`);
+         this.globalSet = Wr[0];
+         for (const or of rr) this.add(or);
+         for (const or of this.setsByGame.values()) or.sort(((rr, Wr) => rr.games.length - Wr.games.length))
+ ... (48 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L48` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/282.js#L4-L48)

```diff
-   43912: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => us,
-       d: () => ns
-     });
-     const us = "The world isn't loaded, so no blocks can be seen.",
-       ns = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43153: (ss, ws, Gs) => {
-     function us(ss) {
-       return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
-     }
-     Gs.d(ws, {
-       c: () => us
-     })
-   },
- ... (29 more removed lines; see GitHub link above)
+   40066: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L55-L121` → after: `L12-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L12-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/282.js#L12-L41) · [Before (L55-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/282.js#L55-L121)

```diff
-     var us = Gs(25),
-       ns = Gs(45104),
-       cs = Gs(39956),
-       Es = Gs(45108),
-       Ks = Gs(45094),
-       bs = Gs(45112),
-       os = Gs(45123);
- 
-     function Zs(ss) {
-       var ws, Gs;
-       const us = (0, cs.h)();
-       return us ? null === (ws = (0, ns.e)(us.api, ss[0], ss[1], ss[2])) || void 0 === ws || null === (Gs = ws.persisted) || void 0 === Gs ? void 0 : Gs.shared : void 0
-     }
- 
-     function Us(ss) {
-       return `${ss[0]},${ss[1]},${ss[2]}`
- ... (51 more removed lines; see GitHub link above)
+     var mr = or(705),
+       xr = or(2106),
+       Vr = or(7003);
+     class Zr {
+       constructor(rr, Wr) {
+         this.width = rr, this.capacity = Wr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Wr)
+       }
+       push(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const or = this.data,
+           mr = this.next * this.width;
+         for (let xr = 0; xr < this.width; xr++) or[mr + xr] = rr[Wr + xr];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L123-L158` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/282.js#L43-L47) · [Before (L123-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/282.js#L123-L158)

```diff
-         key: Gs,
-         type: ws.Gn
-       }, null !== ws.nn && Ps.set(Gs, {
-         mj: [...ws.nn],
-         lastOpened: Date.now()
-       })
-     })), (0, os.i)((() => {
-       Ps.clear(), xs = null, qs++
-     })), (0, os.l)((() => {
-       null !== xs && (xs = null, qs++, us.j.bo("chestToggleFromServer", !1, !0))
-     }));
-     const ls = {
-         boardEditRequested: {
-           watch: ss => (0, us.n)("EditBoard", (ws => {
-             let {
-               pos: Gs
- ... (20 more removed lines; see GitHub link above)
+         idle: 0,
+         pn: 1,
+         ror: 2,
+         Wor: 3,
+         LE: 4
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L161` → after: `L50-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L50-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/282.js#L50-L264) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/282.js#L161)

```diff
-         writeOnBoard(ss) {
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
+       },
+       Xr = {
+         lockGained: 1,
+         lockLost: 2,
+         lockError: 3,
+         visible: 4,
+         hidden: 5,
+         focus: 6,
+         blur: 7,
+         jsClient: 8,
+         wasmClient: 9,
+         droppedCopies: 10,
+ ... (199 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L163-L215` → after: `L266-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L266-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/282.js#L266-L361) · [Before (L163-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/282.js#L163-L215)

```diff
-           let {
-             pos: Gs,
-             text: us,
-             Dj: ns,
-             textSize: Es
-           } = ss;
-           null === (ws = (0, cs.h)()) || void 0 === ws || ws.send(Ks.c.UpdateBoard, (0, Ks.X)({
-             gj: Gs,
-             rj: us,
-             Dj: ns,
-             yj: Es
-           }))
-         },
-         writeBook(ss) {
-           var ws;
-           let {
- ... (37 more removed lines; see GitHub link above)
+           const or = null !== document.pointerLockElement;
+           if (gr.n.mouseMove(rr, or), !this.topicOn) return;
+           const mr = this.tally,
+             {
+               movementX: xr,
+               movementY: Vr
+             } = rr;
+           mr.events++, mr.pointers.set(this.pointerType, (null !== (Wr = mr.pointers.get(this.pointerType)) && void 0 !== Wr ? Wr : 0) + 1);
+           const Zr = Math.max(Math.abs(xr), Math.abs(Vr));
+           mr.eventMax = Math.max(mr.eventMax, Zr), Zr > 0 && ("touch" !== this.pointerType || this.pointerMoved) && mr.pointerMoves++, Zr >= 200 && (mr.bigEvents++, this.eventOutlier(`big mousemove (${xr}, ${Vr}) at ${Sr(rr.timeStamp)} ms, lock ${or?"held":"free"}`))
+         }, this.onLockChange = () => {
+           const rr = document.pointerLockElement;
+           rr ? gr.n.lockGained() : gr.n.change(gr.b.lockLost), this.topicOn && (0, xr.k)("look", `pointer lock ${rr?`gained (${rr.tagName.toLowerCase()})`:"lost"} at ${Sr(performance.now())} ms`)
+         }, this.onLockError = () => {
+           gr.n.change(gr.b.lockError), this.topicOn && (0, xr.k)("look", `pointer lock request failed at ${Sr(performance.now())} ms`)
+         }, this.onVisibility = () => {
+ ... (80 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L219-L260` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/282.js#L365-L366) · [Before (L219-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/282.js#L219-L260)

```diff
-       const ws = null === (ss = (0, cs.h)()) || void 0 === ss ? void 0 : ss.api.localId;
-       return void 0 === ws || ws === us.Pc ? null : String(ws)
-     }
- 
-     function Ks(ss) {
-       const ws = (0, cs.h)();
-       if (null !== ws) return ss(ws);
-       let Gs = null;
-       const us = (0, ns.t)((() => {
-         const ws = (0, cs.h)();
-         null !== ws && null === Gs && (us(), Gs = ss(ws))
-       }));
-       return () => {
-         var ss;
-         us(), null === (ss = Gs) || void 0 === ss || ss()
-       }
- ... (26 more removed lines; see GitHub link above)
+       null === (rr = Nr) || void 0 === rr || rr.endTake()
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L263-L596` → after: `L369-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L369-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/282.js#L369-L381) · [Before (L263-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/282.js#L263-L596)

```diff
-       var ss, ws;
-       return null !== (ss = null === (ws = (0, us.h)()) || void 0 === ws ? void 0 : ws.itemBridgeSources) && void 0 !== ss ? ss : cs.e
-     }
- 
-     function Ks(ss) {
-       return {
-         current: () => Es().states[ss].current(),
-         watch: ws => (0, ns.g)((Gs => {
-           const us = Gs.itemBridgeSources.states[ss];
-           return ws(us.current()), us.watch(ws)
-         }))
-       }
-     }
- 
-     function bs(ss) {
-       return {
- ... (318 more removed lines; see GitHub link above)
+       var rr;
+       null === (rr = Nr) || void 0 === rr || rr.droppedCopy()
+     }
+     async function pr(rr) {
+       var Wr;
+       null === (Wr = Nr) || void 0 === Wr || Wr.takeRecords();
+       const {
+         clientHintsRead: mr,
+         debugDeviceLines: xr
+       } = await or.e(39).then((() => or(37090)));
+       await mr, gr.n.save({
+         ...rr,
+         device: xr()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   57488: (ss, ws, Gs) => {
+   40071: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L6-L9)

```diff
-       b: () => Qs,
-       c: () => Ks,
-       g: () => Es,
-       h: () => os
+       showInterestPopup: () => Rr
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L34` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L8-L13) · [Before (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L11-L34)

```diff
-     var us = Gs(41189),
-       ns = Gs(42765),
-       cs = Gs(42757);
- 
-     function Es(ss, ws, Gs, us) {
-       const ns = cs.p;
-       ws.fill(0), ss.gravity.toArray(ws, ns.gravity), ss.colorDead.toArray(ws, ns.colorDead), Gs[ns.ramp] = ss.useRampGradients ? 1 : 0;
-       const Es = ss.getColorGradients(),
-         Ks = Ps(ss, Es, "colour", us);
-       Gs[ns.colorCount] = Ks;
-       for (let cs = 0; cs < Ks; cs++) {
-         var bs;
-         const ss = Es[xs(Es, cs)];
-         ws[ns.colorPositions + cs] = ss.gradient, ss.color1.toArray(ws, ns.color1 + 4 * cs), (null !== (bs = ss.color2) && void 0 !== bs ? bs : ss.color1).toArray(ws, ns.color2 + 4 * cs)
-       }
-       const os = ss.getVelocityGradients(),
- ... (8 more removed lines; see GitHub link above)
+     or(6369);
+     var mr = or(68),
+       xr = or(1604),
+       Vr = or(6371),
+       Zr = or(6048),
+       dr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L128-L129` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L17) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L128-L129)

```diff
-         urls: [...ws],
-         built: Gs()
+         saved: !1
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L131-L439` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L19-L22) · [Before (L131-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L131-L439)

```diff
-       return Ks.push(os), os.built.catch((() => {
-         Ks.splice(Ks.indexOf(os), 1)
-       })), os.built
-     }
-   },
-   57485: (ss, ws, Gs) => {
-     function us() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
-       const ws = new Set;
-       return (Gs, us) => {
-         ws.has(Gs) || (ws.add(Gs), console.warn(ss + us))
-       }
-     }
-     Gs.d(ws, {
-       b: () => us
-     })
- ... (293 more removed lines; see GitHub link above)
+       return xr.NotificationProvider.showCustomPopup({
+         body: Wr => (0, dr.jsx)(gr, {
+           onSave: or => {
+             rr.saved = !0, (0, Zr.p)(or), Wr()
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L441-L443` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L24) · [Before (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L441-L443)

```diff
-           format: "rgba8unorm",
-           mipLevelCount: As(Gs, us),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
+           onSkip: Wr
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L445-L733` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L26-L30) · [Before (L445-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L445-L733)

```diff
-         Ks = (ws, Gs, us, cs) => {
-           ss.queue.writeTexture({
-             texture: Es,
-             mipLevel: Gs
-           }, ws, {
-             bytesPerRow: 4 * us,
-             rowsPerImage: cs
-           }, {
-             width: us,
-             height: cs,
-             depthOrArrayLayers: ns
-           })
-         };
-       Ks(ws, 0, Gs, us);
-       let bs = 1;
-       for (const os of function*(ss, ws, Gs, us) {
- ... (273 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           rr.saved || (0, Zr.r)("popup")
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L1703-L2390` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/283.js#L36-L46) · [Before (L1703-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/283.js#L1703-L2390)

```diff
-       return void 0 !== ss.uv
-     }
- 
-     function du(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const Gs = function(ss) {
-         if (!ss) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
-         if (Au(ss)) return function(ss) {
-           const {
-             texture: ws,
-             cells: Gs,
-             layers: us
-           } = ss, ns = `textureDimensions(${ws}, bloxdSpLevel)`, cs = Gs ? `max(vec2u(vec2f(${ns}) / ${Gs}), vec2u(1u))` : ns, Es = Gs ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${cs};\n\tlet bloxdSpIndex = u3 … [truncated]
-           let Ks;
-           if (Gs)
-             if (1 === us.length) Ks = `\treturn bloxdSpOwnTexel(${us[0]}, bloxdSpUv, bloxdSpLevel);\n`;
- ... (672 more removed lines; see GitHub link above)
+       let {
+         onSave: Wr,
+         onSkip: or
+       } = rr;
+       return (0, mr.useEffect)((() => {
+         (0, Zr.m)()
+       }), []), (0, dr.jsx)(Vr.d, {
+         onSave: Wr,
+         onSkip: or,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [66, 284];
+ export const ids = [284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L8672` → after: `L4-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L4-L140) · [Before (L4-L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L4-L8672)

```diff
-   42586: (ss, ws, Gs) => {
-     var us = {
-       "./combat_1.png": 42590,
-       "./dungeon_crumbling_crypt.png": 42596,
-       "./dungeon_frozen_hollow.png": 42598,
-       "./dungeon_wildwood_grove.png": 42602,
-       "./dungeons.png": 42604,
-       "./farming_1.png": 42610,
-       "./fishing_1.png": 42617,
-       "./hub.png": 42623,
-       "./island.png": 42631,
-       "./mining_1.png": 42637,
-       "./mining_1_bridge.png": 42644,
-       "./mining_1_gallery.png": 42650,
-       "./mining_1_hollow.png": 42657,
-       "./mining_1_village.png": 42659
- ... (8653 more removed lines; see GitHub link above)
+   40094: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => gW,
+       f: () => KW,
+       h: () => BW,
+       l: () => nW,
+       n: () => NW,
+       q: () => EW,
+       t: () => LW,
+       u: () => SW,
+       v: () => zW
+     });
+     const mr = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       xr = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       Vr = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       Zr = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+ ... (121 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8674-L8698` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L142) · [Before (L8674-L8698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8674-L8698)

```diff
-         }), (0, qn.jsxs)("div", {
-           className: "SkyblockPortalTransitTitle",
-           children: [(0, qn.jsx)("div", {
-             className: "SkyblockPortalTransitBand",
-             "aria-hidden": "true"
-           }), !ns && (0, qn.jsx)("span", {
-             className: "SkyblockPortalTransitEyebrow",
-             children: Gs("skyblockGame:portalTransitHeading")
-           }), (0, qn.jsx)("strong", {
-             className: "SkyblockPortalTransitZone",
-             children: Gs(us.zoneNameKey)
-           })]
-         })]
-       }, us.token)
-     }));
- 
- ... (9 more removed lines; see GitHub link above)
+         })
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8700` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L144-L147) · [Before (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8700)

```diff
-     }
+     const gW = new Map([...ZW].map((rr => {
+       const Wr = Object.keys(dW).filter((Wr => Wr.startsWith(rr) && /^[A-Z]/.test(Wr.slice(rr.length))));
+       return [rr, Wr]
+     })));
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8703-L8715` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L150-L152) · [Before (L8703-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8703-L8715)

```diff
-       return {
-         x: ss.left + ss.width / 2,
-         y: ss.top + ss.height / 2
-       }
-     }
- 
-     function pE() {
-       var ss;
-       const ws = null === (ss = document.querySelector(".HotBar")) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
-       return ws && ws.width > 0 ? LE(ws) : {
-         x: window.innerWidth / 2,
-         y: window.innerHeight - 40
-       }
+       const Wr = RW.get(rr);
+       if (void 0 === Wr) throw new Error(`Invalid sound name ${rr} (not in any sound group)`);
+       return Wr
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8719-L8753` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L156) · [Before (L8719-L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8719-L8753)

```diff
-       let {
-         items: ws,
-         origins: Gs,
-         target: us
-       } = ss;
-       return (0, qn.jsx)("div", {
-         className: "SkyblockDailyRewardFlyingItems",
-         children: ws.map(((ss, ws) => {
-           const ns = Gs[ws];
-           return (0, qn.jsx)("span", {
-             className: "SkyblockDailyRewardFlyingItem",
-             style: {
-               left: `${ns.x}px`,
-               top: `${ns.y}px`,
-               "--item-dx": us.x - ns.x + "px",
-               "--item-dy": us.y - ns.y + "px",
- ... (19 more removed lines; see GitHub link above)
+       return XW(rr).group
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8757-L8786` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L160) · [Before (L8757-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8757-L8786)

```diff
-       let {
-         origin: ws,
-         target: Gs,
-         count: us
-       } = ss;
-       const ns = [];
-       for (let cs = 0; cs < us; cs++) {
-         const ss = YE(cs, us);
-         ns.push((0, qn.jsx)("span", {
-           className: "SkyblockDailyRewardCoin",
-           style: {
-             left: `${ws.x}px`,
-             top: `${ws.y}px`,
-             "--coin-bx": `${ss.x}px`,
-             "--coin-by": `${ss.y}px`,
-             "--coin-dx": Gs.x - ws.x + "px",
- ... (14 more removed lines; see GitHub link above)
+       return XW(rr).file
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8790-L8808` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L164) · [Before (L8790-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8790-L8808)

```diff
-       let {
-         day: ws
-       } = ss;
-       const Gs = Fs[ws - 1];
-       return (0, qn.jsxs)(qn.Fragment, {
-         children: [(0, qn.jsxs)("span", {
-           className: "SkyblockDailyRewardFooterReward",
-           children: [(0, qn.jsx)(bn.e, {
-             itemName: "Gold Coin",
-             amount: 0
-           }), (0, Un.e)(Gs.dailyRewardCoins)]
-         }), Gs.dailyRewardItems.map((ss => (0, qn.jsxs)("span", {
-           className: "SkyblockDailyRewardFooterReward",
-           children: [(0, qn.jsx)(bn.e, {
-             itemName: ss.dailyRewardItemName,
-             amount: 0
- ... (3 more removed lines; see GitHub link above)
+       return RW.has(rr)
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8811-L8845` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L167-L168) · [Before (L8811-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8811-L8845)

```diff
-     function NE(ss) {
-       let {
-         day: ws
-       } = ss;
-       const Gs = Os(ws);
-       return (0, qn.jsx)("ol", {
-         className: "SkyblockDailyRewardStrip",
-         children: Fs.map(((ss, us) => {
-           const ns = us + 1;
-           return (0, qn.jsxs)("li", {
-             className: En()("SkyblockDailyRewardTile", {
-               Claimed: ns < ws && ns !== Gs,
-               Today: ns === ws,
-               Tomorrow: ns === Gs,
-               Jackpot: ns === zs
-             }),
- ... (19 more removed lines; see GitHub link above)
+     function BW(rr, Wr) {
+       return NW(rr).includes(Wr)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8849-L8946` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L172-L173) · [Before (L8849-L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8849-L8946)

```diff
-       let {
-         view: ws
-       } = ss;
-       const {
-         t: Gs
-       } = (0, Pn.B)(), us = (0, ys.useRef)(null), ns = (0, ys.useRef)(null), [cs, Es] = (0, ys.useState)(null);
-       (0, ys.useLayoutEffect)((() => {
-         var ss;
-         const ws = null === (ss = us.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
-         if (ws) {
-           var Gs, cs;
-           const ss = Array.from(null !== (Gs = null === (cs = ns.current) || void 0 === cs ? void 0 : cs.children) && void 0 !== Gs ? Gs : [], (ss => LE(ss.getBoundingClientRect())));
-           Es({
-             origin: LE(ws),
-             target: VE(),
-             itemOrigins: ss,
- ... (82 more removed lines; see GitHub link above)
+       if (!(rr in dW)) throw new Error(`Invalid sound group ${rr}`);
+       return Object.keys(dW[rr].sounds)
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8948-L8957` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L175) · [Before (L8948-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8948-L8957)

```diff
-     const AE = (0, ys.memo)((function(ss) {
-         let {
-           controller: ws
-         } = ss;
-         const Gs = (0, xn.k)(yG, ws.getSnapshot());
-         return Gs ? (0, qn.jsx)(XE, {
-           view: Gs
-         }, Gs.token) : null
-       })),
-       dE = "Gold Coin";
+     const UW = new Map;
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8960` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L178-L179) · [Before (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8960)

```diff
-       return 650 + 220 * ss
+       let Wr = UW.get(rr);
+       return void 0 === Wr && (Wr = [...RW.keys()].filter((Wr => Wr.startsWith(rr))), UW.set(rr, Wr)), Wr
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8964-L8966` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L185-L193) · [Before (L8964-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8964-L8966)

```diff
-       return {
-         "--letter-delay": `${iE(ss)}ms`,
-         "--letter-land": `${iE(ss)+300}ms`
+       const Wr = zW(rr),
+         or = Wr[Math.floor(Math.random() * Wr.length)];
+       if (Wr.length > 1) {
+         const Wr = function(rr, Wr) {
+           const or = `${Wr}\n${rr}`;
+           let mr = pW.get(or);
+           return void 0 === mr && (mr = zW(rr).filter((rr => RW.get(rr).group === Wr)), pW.set(or, mr)), mr
+         }(rr, RW.get(or).group);
+         Wr.length > 1 ? DW.set(or, Wr) : DW.delete(or)
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8971-L9920` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L199) · [Before (L8971-L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L8971-L9920)

```diff
-       let {
-         letterCount: ws
-       } = ss;
-       return (0, qn.jsxs)("div", {
-         className: "SkyblockMailboxArt",
-         "aria-hidden": "true",
-         children: [(0, qn.jsx)("img", {
-           className: "SkyblockMailboxFrame",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
-           alt: ""
-         }), (0, qn.jsx)("img", {
-           className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
-           alt: ""
-         }), (0, qn.jsx)("img", {
-           className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
- ... (934 more removed lines; see GitHub link above)
+       return DW.get(rr)
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L10426-L10447` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L202) · [Before (L10426-L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L10426-L10447)

```diff
-   42516: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => cs,
-       h: () => ns
-     });
-     var us = Gs(418);
-     const ns = (0, us.Jb)([0, 0, -1]),
-       cs = [{
-         name: "S",
-         bearing: (0, us.Jb)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, us.Jb)([-1, 0, 0])
-       }, {
-         name: "N",
-         bearing: ns
- ... (6 more removed lines; see GitHub link above)
+   40100: (rr, Wr, or) => {
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L10450-L10468` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L205) · [Before (L10450-L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L10450-L10468)

```diff
-       h: () => cs
-     });
-     var us = Gs(42516);
- 
-     function ns(ss, ws, Gs) {
-       return [100 * (Gs.mapMaxX - ss) / (Gs.mapMaxX - Gs.mapMinX), 100 * (ws - Gs.mapMinZ) / (Gs.mapMaxZ - Gs.mapMinZ)]
-     }
- 
-     function cs(ss, ws, Gs, cs) {
-       const [Es, Ks] = ns(ss, ws, cs), bs = us.h - Gs;
-       return {
-         rotation: bs,
-         transform: `rotate(${bs}rad) translate(-${Es}%, -${Ks}%)`
-       }
-     }
-   },
- ... (3 more removed lines; see GitHub link above)
+       g: () => Vr
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L10470-L10758` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L207-L208) · [Before (L10470-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L10470-L10758)

```diff
-     var us = Gs(884),
-       ns = Gs(100),
-       cs = Gs(3603),
-       Es = Gs(41768),
-       Ks = Gs(42532),
-       bs = Gs(838),
-       os = Gs(40179),
-       Zs = Gs(25);
-     const Us = [.5, .75],
-       Ps = [.9, 1.1],
-       xs = bs.i.ek * bs.i.playerEyeToHeightRatio;
-     class qs {
-       constructor(ss) {
-         let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qs;
-         this.localPlayerId = ss, this.ambientLoops = ws, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
-           [0, 0, 0],
- ... (273 more removed lines; see GitHub link above)
+     const mr = "__default",
+       xr = ["end", "stop", "playerror"];
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L10761-L10775` → after: `L211-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L211-L216) · [Before (L10761-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L10761-L10775)

```diff
-       let Gs;
-       const cs = new ps(ss, new qs(ss, ws));
-       return {
-         onCreate(ss) {
-           Gs = ss,
-             function() {
-               return "undefined" !== typeof window && (ss = (0, ns.isMobile)(), ws = (0, us.e)(), ss && null !== ws && as.has(ws));
-               var ss, ws
-             }() && cs.drawNoParticles()
-         },
-         onAfterRender(ss) {
-           cs.onAfterRender(Gs, ss)
-         },
-         onClose() {
-           cs.dispose()
+       const or = () => {
+         if (function(rr) {
+             return "loaded" === rr.state() && !rr.playing() && !rr._playLock
+           }(rr)) {
+           for (const Wr of xr) rr.off(Wr, or);
+           rr.unload(), null === Wr || void 0 === Wr || Wr()
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L10777` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/284.js#L218-L220) · [Before (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/284.js#L10777)

```diff
-       }
+       };
+       for (const mr of xr) rr.on(mr, or);
+       or()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   40074: (ss, ws, Gs) => {
+   40181: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L20` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/285.js#L6-L16) · [Before (L6-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/285.js#L6-L20)

```diff
-       default: () => Ds
-     });
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1826),
-       Es = Gs(1292),
-       Ks = Gs(123),
-       bs = Gs(1389),
-       os = Gs(1733),
-       Zs = Gs(1817),
-       Us = Gs(5907),
-       Ps = Gs(1656),
-       xs = Gs(5850),
-       qs = Gs(1481);
-     const ks = 2;
+       PartyStripFigures: () => Nr
+     });
+     var mr = or(68),
+       xr = or(6422),
+       Vr = or(37476),
+       Zr = or(40189),
+       dr = or(40216),
+       Rr = or(6405),
+       gr = or(39570),
+       Xr = or(39577),
+       nr = or(6413);
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L23-L32` → after: `L19-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/285.js#L19-L80) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/285.js#L23-L32)

```diff
-       return "firstPartyGame" === ss.type ? {
-         type: "game",
-         gameNameWithVariation: ss.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: ss.preview
-       }
-     }
- 
-     function Ms(ss) {
+       return (0, gr.b)(rr)
+     }
+     class Er {
+       constructor(rr, Wr, or) {
+         this.container = rr, this.onDone = or, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.yn = () => {
+           this.frame++;
+           let rr = !1,
+             Wr = 0;
+           if (this.keys.forEach(((or, mr) => {
+               var xr;
+               if (void 0 !== nr.e.current().still(or)) return;
+               Wr++;
+               const Vr = function(rr, Wr, or) {
+                 const mr = rr.getBoundingClientRect(),
+                   xr = mr.left + Wr * mr.width / or,
+                   Vr = mr.left + (Wr + 1) * mr.width / or,
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L34-L35` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/285.js#L82-L84) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/285.js#L34-L35)

```diff
-         game: ws,
-         showPlaceholder: Gs
+         people: Wr,
+         onShown: or,
+         onStills: gr
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L37-L45` → after: `L86-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L86-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/285.js#L86-L219) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/285.js#L37-L45)

```diff
-       return null !== ws ? (0, qs.jsx)(xs.h, {
-         source: Qs(ws),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : Gs ? (0, qs.jsx)(xs.e, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       const Xr = (0, mr.useRef)(null),
+         nr = (0, mr.useRef)(or);
+       nr.current = or;
+       const Sr = (0, mr.useRef)(!1),
+         Nr = (0, mr.useRef)(null),
+         Ur = Wr.map((rr => Object.entries((0, xr.j)(rr.cosmetics)))),
+         zr = JSON.stringify(Ur),
+         Dr = (0, mr.useMemo)((() => {
+           const rr = Ur.map(((rr, Wr) => ({
+             cosmetics: rr,
+             size: 0 === Wr ? Rr.h : Rr.k,
+             eC: null,
+             animation: Zr.h,
+             lift: Rr.e
+           })));
+           return {
+ ... (118 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L50-L212` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/285.js#L224) · [Before (L50-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/285.js#L50-L212)

```diff
-       let {
-         category: Gs,
-         title: us,
-         tintColour: ns,
-         layout: cs,
-         gameCount: Es,
-         games: Ks,
-         landscape: bs = !1
-       } = ss;
-       const os = null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.slice(0, Es)) && void 0 !== ws ? ws : [],
-         Us = {
-           "--custom-game-place-tint": ns
-         },
-         xs = cs.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         Qs = cs.bigTiles ? 1 : ks;
-       return (0, qs.jsxs)("div", {
- ... (147 more removed lines; see GitHub link above)
+       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   40099: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ms
+   53216: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       PostMatchWinners: () => Er
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L8-L9)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
+     var mr = or(68),
+       xr = or(1247),
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L11-L45` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L11-L19) · [Before (L11-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L11-L45)

```diff
-       Es = Gs(40108),
-       Ks = Gs(4079),
-       bs = Gs(4087);
-     const os = new Map([
-       [bs.db, () => Gs.e(355).then((() => Gs(55016))).then((ss => ss.default))]
-     ]);
-     var Zs = Gs(1656),
-       Us = Gs(1481);
-     const Ps = new Map;
- 
-     function xs(ss) {
-       var ws;
-       const [Gs, ns] = (0, us.useState)(null);
-       return (0, us.useEffect)((() => {
-         if (null === ss || Ps.has(ss) || ! function(ss) {
-             return os.has(ss)
- ... (19 more removed lines; see GitHub link above)
+       Zr = or(37476),
+       dr = or(40189),
+       Rr = or(40216),
+       gr = or(2376),
+       Xr = or(40499),
+       nr = or(40505),
+       Sr = or(1425);
+     const Er = (0, mr.memo)((function(rr) {
+       var Wr, or;
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L47-L48` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L21) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L47-L48)

```diff
-         src: ws,
-         silhouette: Gs
+         view: xr
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L50-L85` → after: `L23-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L23-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L23-L59) · [Before (L50-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L50-L85)

```diff
-       const [ns] = (0, us.useState)((() => ks++)), [cs, Es] = (0, us.useState)(!1);
-       if (cs) return null;
-       const Ks = `AchievementArtOutline${ns}${Gs?"Silhouette":""}`;
-       return (0, Us.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Us.jsxs)("filter", {
-           id: Ks,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Us.jsx)("feComponentTransfer", {
-             in: Gs ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, Us.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (20 more removed lines; see GitHub link above)
+       const Er = (0, gr.j)("players"),
+         Br = (0, mr.useRef)(null),
+         Nr = xr.winners.slice(0, (0, Xr.p)(xr)),
+         Ur = xr.winners.length - Nr.length,
+         zr = (0, mr.useMemo)((() => Nr.map((rr => ({
+           cosmetics: (0, Xr.c)(rr, Er.byId),
+           size: 1.15,
+           eC: null,
+           animation: dr.h
+         })))), [xr.Cn]),
+         Dr = (0, mr.useMemo)((() => ({
+           figures: zr,
+           shown: zr.map((() => !0))
+         })), [zr]);
+       return (0, Rr.d)(Br, Zr.f, Dr), (0, Sr.jsxs)("div", {
+         className: "PostMatchWinners",
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L87-L136` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L61-L64) · [Before (L87-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L87-L136)

```diff
-           }) : (0, Us.jsx)("feComposite", {
-             in: "art",
-             in2: "outline",
-             operator: "over"
-           })]
-         }, Ks), (0, Us.jsx)("image", {
-           href: ws,
-           width: qs,
-           height: qs,
-           filter: `url(#${Ks})`,
-           onError: () => {
-             Es(!0)
-           }
-         })]
-       })
-     }
- ... (34 more removed lines; see GitHub link above)
+           }, rr.index)))
+         }), Ur > 0 && (0, Sr.jsxs)("div", {
+           className: "PostMatchWinnersMore SmallTextBold",
+           children: ["+", Ur]
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L141` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L69) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L141)

```diff
-   40120: (ss, ws, Gs) => {
+   40216: (rr, Wr, or) => {
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L143-L151` → after: `L71-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L71-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L71-L95) · [Before (L143-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L143-L151)

```diff
-       A: () => Qs,
-       C: () => rs,
-       F: () => ks,
-       G: () => os,
-       J: () => Ps,
-       L: () => xs,
-       P: () => Us,
-       T: () => ys,
-       c: () => ms,
+       d: () => Vr
+     });
+     var mr = or(68),
+       xr = or(5164);
+ 
+     function Vr(rr, Wr, or) {
+       const Vr = (0, mr.useRef)(null),
+         {
+           width: Zr,
+           height: dr
+         } = (0, xr.d)(rr);
+       (0, mr.useEffect)((() => {
+         const or = Wr(rr.current);
+         return Vr.current = or, () => {
+           or.close(), Vr.current = null
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L153-L159` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L97-L98) · [Before (L153-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L153-L159)

```diff
-       i: () => bs,
-       m: () => Ms,
-       q: () => qs,
-       s: () => Ds,
-       u: () => ls,
-       x: () => Cs,
-       z: () => Es
+       g: () => nr,
+       h: () => Rr
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L161-L163` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L100-L101) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L161-L163)

```diff
-     var us = Gs(4087),
-       ns = Gs(4079),
-       cs = Gs(4604);
+     var mr = or(40200),
+       xr = or(40192);
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L166-L204` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L104-L111) · [Before (L166-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L166-L204)

```diff
-       return ss(`achievements:set_${ws}`)
-     }
-     const Ks = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function bs(ss, ws, Gs) {
-       let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const cs = ss(Ks[ws], {
-         game: Es(ss, Gs),
- ... (23 more removed lines; see GitHub link above)
+       let [or, mr, xr] = rr;
+       return [0, .5, 1].map((rr => ({
+         timeFraction: rr,
+         rotation: {
+           EZ: "catmull-rom-spline",
+           point: [or, mr, xr + (.5 === rr ? Wr : 0)]
+         }
+       })))
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L208-L213` → after: `L115-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L115-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L115-L144) · [Before (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L208-L213)

```diff
-       const us = Gs.amount.toLocaleString(ws);
-       return 1 === Gs.amount ? ss(`achievements:reward_${Gs.currency}_one`, {
-         count: us
-       }) : ss(`achievements:reward_${Gs.currency}_many`, {
-         count: us
-       })
+       return {
+         RZ: 3200,
+         loop: !0,
+         XZ: {
+           Root: {
+             timeline: [0, .5, 1].map((rr => ({
+               timeFraction: rr,
+               position: {
+                 EZ: "catmull-rom-spline",
+                 point: [0, .5 === rr ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((rr => ({
+               timeFraction: rr,
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L215-L241` → after: `L146-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L146-L158) · [Before (L215-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L215-L241)

```diff
- 
-     function Us(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return Gs <= 0 || null === (0, cs.e)(us) ? null : ss("achievements:seasonPassXp", {
-         xp: Gs.toLocaleString(ws)
-       })
-     }
- 
-     function Ps(ss, ws, Gs, us) {
-       const ns = Us(ss, ws, Gs),
-         cs = null === ns ? [] : [ns];
-       for (const Es of us) cs.push(Zs(ss, ws, Es));
-       return cs
-     }
- 
-     function xs(ss, ws, Gs, us, ns) {
- ... (11 more removed lines; see GitHub link above)
+     const dr = Zr([0, 0, 0], [0, 0, 0], .07),
+       Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
+       gr = Zr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Xr = Zr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
+       Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
+   },
+   40192: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr,
+       f: () => Vr
+     });
+     const mr = new WeakMap;
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L244-L345` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L161) · [Before (L244-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L244-L345)

```diff
-       return ss(`achievements:difficulty_${ws}`)
-     }
- 
-     function ks(ss, ws) {
-       return ws.hidden ? ss("achievements:secretTitle") : ws.definition.title
-     }
- 
-     function Qs(ss, ws) {
-       return ss("achievements:tier", {
-         tier: `${ws.index}/${ws.count}`
-       })
-     }
- 
-     function Ms(ss, ws) {
-       return ws.hidden ? ws.definition.hint ? ss("achievements:secretHint", {
-         hint: ws.definition.hint
- ... (86 more removed lines; see GitHub link above)
+       return mr.set(rr, Wr), rr
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L349-L453` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/286.js#L165-L166) · [Before (L349-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/286.js#L349-L453)

```diff
-       var ws, Gs, us;
-       return `${null!==(ws=ss.playerUrlId)&&void 0!==ws?ws:""}|${null!==(Gs=ss.playerLowerCaseName)&&void 0!==Gs?Gs:""}|${null!==(us=ss.achScope)&&void 0!==us?us:""}|${!0===ss.achAll}`
-     }
-     const Ms = new Set([420, 435]),
-       ls = new WeakSet;
-     const Cs = 1500;
- 
-     function ms(ss, ws) {
-       const Gs = Qs(ws),
-         us = xs.get(Gs);
-       if ((null === us || void 0 === us ? void 0 : us.userContext) === ss) return us.response;
-       const ns = async function(ss, ws) {
-         try {
-           return await ss()
-         } catch (us) {
-           var Gs;
- ... (89 more removed lines; see GitHub link above)
+       var Wr;
+       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   40112: (ss, ws, Gs) => {
+   40203: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L7-L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L8)

```diff
-       h: () => Us
+       i: () => Zr,
+       m: () => xr
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L10-L23` → after: `L10-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L10-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L10-L64) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L10-L23)

```diff
-     var us = Gs(4087);
- 
-     function ns(ss) {
-       return Number.isInteger(ss) && ss > 0 && ss <= us.r
-     }
- 
-     function cs(ss, ws, Gs, cs) {
-       const bs = (0, us.lb)(ws);
-       return void 0 === ws.reward || cs && ns(ws.reward) || bs.push(`reward must be an integer 1-${us.r}, in a set with a reward`), (0, us.jb)(ss) || bs.push(`id must match ${us.h} and not be a prototype key`), ws.progress && (Object.hasOwn(Gs, ws.progress.counter) || bs.push(`pr … [truncated]
-     }
-     const Es = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function Ks(ss) {
-       return void 0 === ss || /(Z|[+-]\d\d:\d\d)$/.test(ss) && !Number.isNaN(Date.parse(ss))
+     const mr = 1024,
+       xr = 16,
+       Vr = 36e4;
+     class Zr {
+       constructor(rr) {
+         this.boneCount = rr, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scale = new Float64Array(3 * rr).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let rr = 0; rr < this.boneCount; rr++)
+           if (0 !== this.touched[rr])
+             for (let Wr = 3 * rr; Wr < 3 * rr + 3; Wr++) {
+               const rr = this.rotation[Wr],
+                 or = this.position[Wr],
+                 Zr = this.scale[Wr];
+               rr >= -36e4 && rr <= Vr || (this.rotation[Wr] = Rr(rr, Vr)), or >= -1024 && or <= mr || (this.position[Wr] = Rr(or, mr)), Zr >= -xr && Zr <= xr || (this.scale[Wr] = Rr(Zr, xr, 1))
+             }
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L27-L700` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L68-L69) · [Before (L27-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L27-L700)

```diff
-       return void 0 === ws || void 0 !== ss.retiresAt && Date.parse(ss.retiresAt) <= Date.parse(ws) ? ss : {
-         ...ss,
-         retiresAt: ws
-       }
-     }
-     const os = function(ss) {
-         var ws, Gs, os, Zs, Us;
-         const Ps = null !== (ws = ss.counters) && void 0 !== ws ? ws : {},
-           xs = function(ss) {
-             const ws = [],
-               Gs = ss.scope === us.db;
-             (0, us.jb)(ss.scope) || ws.push(`scope must match ${us.h} and not be a prototype key`), Gs !== (ss.games === us.v) ? ws.push(`games is "${us.v}" exactly for the ${us.db} set`) : 0 === ss.games.length && ws.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: ns = null
-             } = ss;
-             null === ns || Number.isInteger(ns) && ns > 0 || ws.push("seedVersion must be a positive integer");
- ... (658 more removed lines; see GitHub link above)
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(rr) ? or : Math.min(Wr, Math.max(-Wr, rr))
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L703` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L72) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L703)

```diff
-   40134: (ss, ws, Gs) => {
+   40200: (rr, Wr, or) => {
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L705-L706` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L74) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L705-L706)

```diff
-       c: () => ns,
-       d: () => qs,
+       b: () => Rr,
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L709-L718` → after: `L77-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L77-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L77-L121) · [Before (L709-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L709-L718)

```diff
-     var us = Gs(37437);
-     const ns = !1,
-       cs = 12e3,
-       Es = 101,
-       Ks = us.d,
-       bs = (() => {
-         const ss = (cs / 1e3) ** (1 / (Es - 2)),
-           ws = 1e3 / Ks,
-           Gs = [0, 0];
-         for (let us = 2; us <= Es; us++) Gs.push(Gs[us - 1] + Math.round(ws * ss ** (us - 2)) * Ks);
+     var mr = or(40212),
+       xr = or(423),
+       Vr = or(2280),
+       Zr = or(40203);
+ 
+     function dr(rr) {
+       if ("RZ" in rr) return ar.createAnimationScript(rr);
+       return new Xr(rr).createAnimationScript()
+     }
+ 
+     function Rr(rr, Wr, or, xr) {
+       const Vr = rr.RZ <= 0 ? 1 : Wr + or * Math.max(0, xr) / rr.RZ;
+       return rr.gZ === mr.l.LoopOnLastFrame ? Vr % 1 : rr.gZ === mr.l.NoLoop && Vr >= 1 ? null : Math.min(1, Vr)
+     }
+     class gr {
+       createAnimationScript(rr) {
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L720-L734` → after: `L123-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L123-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/287.js#L123-L301) · [Before (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/287.js#L720-L734)

```diff
-       })();
- 
-     function os(ss) {
-       return ss < Es ? bs[ss + 1] - bs[ss] : cs
-     }
- 
-     function Zs(ss) {
-       return ss <= Es ? bs[Math.max(ss, 1)] : bs[Es] + (ss - Es) * cs
-     }
- 
-     function Us(ss) {
-       let ws;
-       if (ss >= bs[Es]) ws = Es + Math.floor((ss - bs[Es]) / cs);
-       else
-         for (ws = 1; bs[ws + 1] <= ss;) ws++;
+       }
+       createNodeAnimationScript(rr) {
+         const {
+           timeline: Wr
+         } = rr, or = Wr.filter((rr => Number.isFinite(rr.timeFraction)));
+         return or.sort(((rr, Wr) => rr.timeFraction - Wr.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(or, "rotation", Er),
+           position: this.createTimelineFromKeyframes(or, "position", Nr),
+           scale: this.createTimelineFromKeyframes(or, "scale", Nr, zr)
+         }
+       }
+       createTimelineFromKeyframes(rr, Wr, or) {
+         let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr => rr;
+         const xr = [];
+         for (const gr of rr) {
+           const rr = gr[Wr];
+ ... (163 more added lines; see GitHub link above)
```
