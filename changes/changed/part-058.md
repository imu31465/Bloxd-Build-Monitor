# Changed — Bundle Modifications Report (Part 058 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `58 / 134` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 057](part-057.md) · [Part 059 →](part-059.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 77. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1265-L1275` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2233-L2234) · [Before (L1265-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1265-L1275)

```diff
-       placeVideoOverCanvas() {
-         const FF = this.replayer.iframe.contentDocument,
-           jF = null === FF ? null : function(FF, jF) {
-             for (const pF of jF) {
-               const jF = FF.querySelector(pF);
-               if (null !== jF) return jF
-             }
-             return null
-           }(FF, this.canvasSelectors),
-           pF = this.videoLayer.element;
-         null !== jF ? (pF.previousSibling !== jF && jF.after(pF), pF.style.display = "", pF.style.left = `${jF.offsetLeft}px`, pF.style.top = `${jF.offsetTop}px`, pF.style.width = `${jF.offsetWidth}px`, pF.style.height = `${jF.offsetHeight}px`) : pF.style.display = "none"
+       isReady(VV, XV) {
+         return !!VV && (!this._storeEffectOnSubMeshes || (!VV.YF || 0 === VV.YF.length || this.isReadyForSubMesh(VV, VV.YF[0], XV)))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1277-L1302` → after: `L2236-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2236-L2238) · [Before (L1277-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1277-L1302)

```diff
-     }
-     const Gj = {
-       width: 1280,
-       height: 720
-     };
-     class Sj {
-       constructor(FF, jF) {
-         this.root = FF, this.onViewportChanged = jF, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", FF.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(FF)
-       }
-       setViewport(FF) {
-         var jF;
-         null === FF || FF.width <= 0 || FF.height <= 0 || FF.width === (null === (jF = this.viewport) || void 0 === jF ? void 0 : jF.width) && FF.height === this.viewport.height || (this.viewport = FF, this.element.style.width = `${FF.width}px`, this.element.style.height = `${FF. … [truncated]
-       }
-       destroy() {
- ... (10 more removed lines; see GitHub link above)
+       _isReadyForSubMesh(VV) {
+         const XV = VV.materialDefines;
+         return !(this.checkReadyOnEveryCall || !VV.effect || !XV || XV._renderId !== this.xJ().getRenderId())
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1304-L1323` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2240-L2241) · [Before (L1304-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1304-L1323)

```diff
-     }
-     class wj {
-       constructor(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kF;
-         this.urls = void 0, this.urls = new NF(FF, "video URLs", jF, pF)
-       }
-       reset(FF) {
-         this.urls.reset(FF.flatMap((FF => {
-           var jF;
-           return null !== (jF = function(FF) {
-             return "url" in FF ? null === FF.url ? null : {
-               sequence: FF.sequence,
-               url: FF.url
-             } : void 0 === FF.partUrls ? null : {
-               sequence: FF.sequence,
- ... (4 more removed lines; see GitHub link above)
+       bindOnlyWorldMatrix(VV) {
+         this._activeEffect.setMatrix("world", VV)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1325-L1326` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2243-L2244) · [Before (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1325-L1326)

```diff
-       get(FF) {
-         return this.urls.get(FF)
+       bindOnlyNormalMatrix(VV) {
+         this._activeEffect.setMatrix("normalMatrix", VV)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1328-L1331` → after: `L2246-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2246-L2247) · [Before (L1328-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1328-L1331)

```diff
-       update(FF, jF, pF) {
-         this.urls.request(function(FF, jF, pF, HF) {
-           return FF.filter((FF => FF.endMs > jF && FF.startMs < jF + pF && HF(FF.sequence))).map((FF => FF.sequence))
-         }(FF, jF, 12e4 * Math.max(1, pF), (FF => this.urls.needs(FF))))
+       bind(VV, XV) {
+         XV && this.bindForSubMesh(VV, XV, XV.YF[0])
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1333-L1334` → after: `L2249-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2249-L2252) · [Before (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1333-L1334)

```diff
-       destroy() {
-         this.urls.destroy()
+       _afterBind(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           PV = arguments.length > 2 ? arguments[2] : void 0;
+         super._afterBind(VV, XV, PV), this.xJ()._cachedEffect = XV, PV ? PV._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1336-L1418` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2254-L2256) · [Before (L1336-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1336-L1418)

```diff
-     }
-     async function cj(FF, jF, pF) {
-       const HF = [];
-       let oF = FF.length,
-         vF = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, FF.length)
-       }, (() => (async () => {
-         for (; vF < oF;) {
-           const tF = vF++;
-           try {
-             HF[tF] = await jF(FF[tF], pF)
-           } catch (WF) {
-             if (pF.aborted) throw WF;
-             console.warn(`Replay video part ${tF} failed to load; playing the parts before it.`, WF), oF = Math.min(oF, tF)
-           }
- ... (67 more removed lines; see GitHub link above)
+       _mustRebind(VV, XV, PV) {
+         let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         return PV._drawWrapper._forceRebindOnNextCall || VV.isCachedMaterialInvalid(this, XV, tV)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1420-L1421` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2258-L2259) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1420-L1421)

```diff
-       remember(FF, jF) {
-         this.blobs.delete(FF), this.blobs.set(FF, jF), this.blobs.size > this.Nq && this.blobs.delete(this.blobs.keys().next().value)
+       dispose(VV, XV, PV) {
+         this._activeEffect = void 0, super.dispose(VV, XV, PV)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1424-L1427` → after: `L2262-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2262-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2262-L2268) · [Before (L1424-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1424-L1427)

```diff
- 
-     function Pj(FF, jF) {
-       return `${FF}/${jF}`
-     }
+   },
+   43678: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => fV,
+       e: () => pV
+     });
+     const tV = new WeakMap;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1430-L1451` → after: `L2271-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2271-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2271-L2294) · [Before (L1430-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1430-L1451)

```diff
-       const jF = function(FF) {
-         return FF.map(((jF, pF) => {
-           const HF = FF[pF + 1];
-           return void 0 === HF ? jF.endMs : Math.min(jF.endMs, HF.startMs)
-         }))
-       }(FF);
-       return FF.map(((FF, pF) => ({
-         ...FF,
-         endMs: jF[pF]
-       }))).filter((FF => FF.endMs > FF.startMs))
-     }
- 
-     function Fp(FF, jF) {
-       let pF = 0,
-         HF = FF.length - 1;
-       for (; pF <= HF;) {
- ... (6 more removed lines; see GitHub link above)
+       const XV = VV.getVertexBuffers();
+       if (!XV) return null;
+       let PV = tV.get(VV);
+       if (PV) {
+         let VV = !1;
+         for (const tV in XV)
+           if (!PV.has(tV)) {
+             VV = !0;
+             break
+           } if (!VV) return PV
+       } else PV = new Map, tV.set(VV, PV);
+       for (const tV in XV) {
+         const VV = XV[tV];
+         if (VV) {
+           const XV = VV.byteOffset,
+             pV = VV.byteStride,
+ ... (8 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1454` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2297) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1454)

```diff
-       return null
+       return PV
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1458-L1466` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2301-L2304) · [Before (L1458-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1458-L1466)

```diff
-       return (jF - FF.startMs) / 1e3
-     }
- 
-     function pp(FF) {
-       return Math.max(.4, .1 * FF)
-     }
- 
-     function Hp(FF) {
-       return Math.max(.0625, Math.min(16, FF))
+       XV.forEach(((XV, PV) => {
+         const tV = `vp_${PV}_info`;
+         VV.setFloat4(tV, XV.offset, XV.stride, XV.type, XV.normalized ? 1 : 0)
+       }))
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1468-L1624` → after: `L2306-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2306-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2306-L2325) · [Before (L1468-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1468-L1624)

```diff
-     class op {
-       constructor(FF, jF, pF, HF, oF, vF, WF) {
-         this.still = jF, this.clock = pF, this.frameDurationS = HF, this.wallNowMs = oF, this.onLoadFailed = WF, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new kj, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Nj(FF), this.segmentUrls = new wj(vF), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
-       get visible() {
-         return null !== this.shown || this.stillShown
-       }
-       getVideoSizeAt(FF) {
- ... (141 more removed lines; see GitHub link above)
+   },
+   43643: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => SV,
+       g: () => gV
+     });
+     var tV = PV(43335),
+       pV = PV(39969),
+       fV = PV(43343);
+     let IV = (() => {
+       var VV;
+       let XV, PV, pV = [];
+       return VV = class {
+         static extractMinAndMaxIndexed(VV, XV, PV, tV, pV, fV) {
+           for (let IV = PV; IV < PV + tV; IV++) {
+             const PV = 3 * XV[IV],
+ ... (4 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1626-L1677` → after: `L2327-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2327-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2327-L2333) · [Before (L1626-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1626-L1677)

```diff
-         })), oF.addEventListener("loadeddata", (() => {
-           this.slots.get(FF.sequence) === vF && this.failed.delete(FF.sequence)
-         })), oF.addEventListener("error", (() => {
-           this.slots.get(FF.sequence) === vF && (console.error(`Replay video segment ${FF.sequence} failed to load.`, oF.error), this.markFailed(FF))
-         })), this.watchFrames(vF), this.element.appendChild(oF), this.slots.set(FF.sequence, vF), vF
-       }
-       loadParts(FF, jF) {
-         this.blobs.load(FF.segment.sequence, jF, FF.abort.signal).then((jF => {
-           if (this.slots.get(FF.segment.sequence) === FF) return null === jF ? (console.error(`Replay video segment ${FF.segment.sequence} has no playable parts.`), void this.markFailed(FF.segment)) : void this.playBlob(FF, jF)
-         }), (jF => {
-           this.slots.get(FF.segment.sequence) === FF && (console.error(`Replay video segment ${FF.segment.sequence} failed to load.`, jF), this.markFailed(FF.segment))
-         }))
-       }
-       playBlob(FF, jF) {
-         FF.objectUrl = URL.createObjectURL(jF), FF.video.src = FF.objectUrl
-       }
- ... (36 more removed lines; see GitHub link above)
+         }
+         static extractMinAndMax(VV, XV, PV, tV, pV, fV) {
+           for (let IV = XV, SV = XV * tV; IV < XV + PV; IV++, SV += tV) {
+             const XV = VV[SV],
+               PV = VV[SV + 1],
+               tV = VV[SV + 2];
+             pV.minimizeInPlaceFromFloats(XV, PV, tV), fV.maximizeInPlaceFromFloats(XV, PV, tV)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1679-L1685` → after: `L2335-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2335-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2335-L2377) · [Before (L1679-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1679-L1685)

```diff
-           this.lastPresented = {
-             slot: FF,
-             mediaTimeS: oF.mediaTime,
-             clockMediaTimeS: tF
-           }, jF.requestVideoFrameCallback(pF)
-         };
-         jF.requestVideoFrameCallback(pF)
+         }
+       }, (() => {
+         const IV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [fV.j.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
+         }))], PV = [fV.j.filter((function() {
+           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
+         }))], (0, tV.j)(VV, null, XV, {
+           kind: "method",
+           name: "extractMinAndMaxIndexed",
+           static: !0,
+           private: !1,
+           access: {
+             has: VV => "extractMinAndMaxIndexed" in VV,
+             get: VV => VV.extractMinAndMaxIndexed
+           },
+ ... (27 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1688-L1689` → after: `L2380-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2380-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2380-L2401) · [Before (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1688-L1689)

```diff
-     const vp = 1 / 30,
-       Wp = ["#noa-canvas", "#noa-container"];
+ 
+     function gV(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         fV = arguments.length > 4 ? arguments[4] : void 0;
+       const SV = new pV.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         gV = new pV.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return fV || (fV = 3), IV.extractMinAndMax(VV, XV, PV, fV, SV, gV), tV && (SV.x -= SV.x * tV.x + tV.y, SV.y -= SV.y * tV.x + tV.y, SV.z -= SV.z * tV.x + tV.y, gV.x += gV.x * tV.x + tV.y, gV.y += gV.y * tV.x + tV.y, gV.z += gV.z * tV.x + tV.y), {
+         minimum: SV,
+         maximum: gV
+       }
+     }
+   },
+   43622: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => ZV
+     });
+ ... (6 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1691-L1727` → after: `L2403-L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2403-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2403-L2405) · [Before (L1691-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1691-L1727)

```diff
-       constructor(FF, jF) {
-         var pF, HF, oF, vF, WF, tF, KF, zF;
-         let CF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.Mq);
-           const FF = performance.now();
-           this.applySkips();
-           const jF = this.clock.timeMs();
-           this.annotations.update(jF, this.clock.speed), this.videoLayer.update(jF), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(jF)) : this.domLayer.update(jF, this.clock.playing, FF);
-           const pF = this.getState();
-           (null === this.lastState || function(FF, jF) {
-             return Object.keys(FF).some((pF => "positionMs" === pF ? Math.floor(FF.positionMs / 1e3) !== Math.floor(jF.positionMs / 1e3) : FF[pF] !== jF[pF]))
-           }(pF, this.lastState)) && this.emitState(pF)
-         };
-         const qF = () => performance.now();
-         this.lowFps = null !== (pF = CF.lowFps) && void 0 !== pF ? pF : 25;
- ... (21 more removed lines; see GitHub link above)
+       get materialDefines() {
+         const VV = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof VV ? null : VV
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1729-L1730` → after: `L2407-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2407-L2408) · [Before (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1729-L1730)

```diff
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
+       set materialDefines(VV) {
+         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = VV
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1732-L1736` → after: `L2410-L2414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2410-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2410-L2414) · [Before (L1732-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1732-L1736)

```diff
-       get videoGaps() {
-         return this.annotations.videoGaps
-       }
-       get frames() {
-         return this.annotations.frames
+       _getDrawWrapper(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         VV = VV ?? this._engine.currentRenderPassId;
+         let PV = this._drawWrappers[VV];
+         return !PV && XV && (this._drawWrappers[VV] = PV = new gV.e(this._mesh.xJ().QL())), PV
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1738-L1739` → after: `L2416-L2418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2416-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2416-L2418) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1738-L1739)

```diff
-       get input() {
-         return this.annotations.input
+       _removeDrawWrapper(VV) {
+         let XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[VV]?.dispose(XV), this._drawWrappers[VV] = void 0
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1741-L1744` → after: `L2420-L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2420-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2420-L2421) · [Before (L1741-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1741-L1744)

```diff
-       subscribe(FF) {
-         return this.listeners.add(FF), FF(this.getState()), () => {
-           this.listeners.delete(FF)
-         }
+       get effect() {
+         return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1746-L1757` → after: `L2423-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2423-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2423-L2424) · [Before (L1746-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1746-L1757)

```diff
-       getState() {
-         const FF = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(FF),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(FF),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
-         }
+       get _drawWrapper() {
+         return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1759-L1760` → after: `L2426-L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2426-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2426-L2427) · [Before (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1759-L1760)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+       get _drawWrapperOverride() {
+         return this._mainDrawWrapperOverride
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1762-L1763` → after: `L2429-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2429-L2430) · [Before (L1762-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1762-L1763)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+       _setMainDrawWrapperOverride(VV) {
+         this._mainDrawWrapperOverride = VV
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1765-L1766` → after: `L2432-L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2432-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2432-L2437) · [Before (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1765-L1766)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+       setEffect(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           PV = arguments.length > 2 ? arguments[2] : void 0,
+           tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const pV = this._drawWrapper;
+         pV.setEffect(VV, XV, tV), void 0 !== PV && (pV.materialContext = PV), VV || (pV.defines = null, pV.materialContext = void 0)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1768-L1769` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2439-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2439-L2445) · [Before (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1768-L1769)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       resetDrawCache(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._drawWrappers) {
+           if (void 0 !== VV) return void this._removeDrawWrapper(VV, !0, XV);
+           for (const VV of this._drawWrappers) VV?.dispose(XV)
+         }
+         this._drawWrappers = []
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1771-L1772` → after: `L2447-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2447-L2448) · [Before (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1771-L1772)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+       static AddToMesh(VV, XV, PV, tV, pV, fV, IV) {
+         return new ZV(VV, XV, PV, tV, pV, fV, IV, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1774-L1775` → after: `L2450-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2450-L2453) · [Before (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1774-L1775)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+       constructor(VV, XV, PV, tV, pV, fV, IV) {
+         let SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           gV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
+         this.materialIndex = VV, this.verticesStart = XV, this.verticesCount = PV, this.indexStart = tV, this.indexCount = pV, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1777-L1778` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2455-L2456) · [Before (L1777-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1777-L1778)

```diff
-       seekToPosition(FF) {
-         this.seekToTime(this.timeline.toTime(FF))
+       get IsGlobal() {
+         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1780-L1781` → after: `L2458-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2458-L2459) · [Before (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1780-L1781)

```diff
-       seekBy(FF) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + FF)
+       oR() {
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.oR() : this._boundingInfo
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1783-L1784` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2461-L2462) · [Before (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1783-L1784)

```diff
-       stepFrame(FF) {
-         this.clock.pause(), this.seekBy(FF * vp * 1e3)
+       setBoundingInfo(VV) {
+         return this._boundingInfo = VV, this
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1786-L1788` → after: `L2464-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2464-L2465) · [Before (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1786-L1788)

```diff
-       setSpeed(FF) {
-         var jF;
-         this.clock.setSpeed(FF), null === (jF = this.domLayer) || void 0 === jF || jF.setSpeed(FF), this.emit()
+       getMesh() {
+         return this._mesh
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1790-L1791` → after: `L2467-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2467-L2468) · [Before (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1790-L1791)

```diff
-       setSkipInactive(FF) {
-         this.skipInactive = FF, this.emit()
+       getRenderingMesh() {
+         return this._renderingMesh
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1793-L1796` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2470-L2471) · [Before (L1793-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1793-L1796)

```diff
-       goToChapter(FF) {
-         const jF = this.clock.timeMs(),
-           pF = 1 === FF ? this.chapters.find((FF => FF.startMs > jF + 500)) : this.chapters.findLast((FF => FF.startMs < jF - 2e3));
-         void 0 !== pF && this.seekToTime(pF.startMs)
+       getReplacementMesh() {
+         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1798-L1800` → after: `L2473-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2473-L2475) · [Before (L1798-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1798-L1800)

```diff
-       destroy() {
-         var FF;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (FF = this.domLayer) || void 0 === FF || FF.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       getEffectiveMesh() {
+         const VV = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
+         return VV || this._renderingMesh
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1802-L1803` → after: `L2477-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2477-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2477-L2485) · [Before (L1802-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1802-L1803)

```diff
-       getNotice(FF) {
-         return this.annotations.isHiddenAt(FF) ? "tabHidden" : this.videoLayer.failedAt(FF) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(FF) ? "videoGap" : null : "nothingToShow"
+       NL() {
+         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         const XV = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
+         if (!XV) return VV && this._mesh.xJ()._hasDefaultMaterial ? this._mesh.xJ().defaultMaterial : null;
+         if (this._isMultiMaterial(XV)) {
+           const VV = XV.getSubMaterial(this.materialIndex);
+           return this._currentMaterial !== VV && (this._currentMaterial = VV, this.resetDrawCache()), VV
+         }
+         return XV
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1805-L1813` → after: `L2487-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2487-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2487-L2564) · [Before (L1805-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1805-L1813)

```diff
-       applySkips() {
-         var FF;
-         if (!this.clock.playing) return;
-         const jF = this.clock.timeMs(),
-           pF = this.timeline.nextPlayableTime(jF);
-         if (null === pF) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const HF = this.skipInactive ? this.annotations.inactiveRanges.find((FF => pF >= FF.startMs && pF < FF.endMs - 500)) : void 0,
-           oF = null !== (FF = null === HF || void 0 === HF ? void 0 : HF.endMs) && void 0 !== FF ? FF : pF;
-         oF !== jF && this.seekToTime(oF)
+       _isMultiMaterial(VV) {
+         return void 0 !== VV.getSubMaterial
+       }
+       refreshBoundingInfo() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (VV || (VV = this._renderingMesh.getVerticesData(pV.k.PositionKind)), !VV) return this._boundingInfo = this._mesh.oR(), this;
+         const XV = this._renderingMesh.EfV();
+         let PV;
+         if (0 === this.indexStart && this.indexCount === XV.length) {
+           const VV = this._renderingMesh.oR();
+           PV = {
+             minimum: VV.minimum.clone(),
+             maximum: VV.maximum.clone()
+           }
+         } else PV = (0, SV.e)(VV, XV, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+ ... (62 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1815-L1816` → after: `L2566-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2566-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2566-L2574) · [Before (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1815-L1816)

```diff
-       seekToTime(FF) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, FF))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       _intersectUnIndexedLines(VV, XV, PV, tV, pV) {
+         let IV = null;
+         for (let SV = this.verticesStart; SV < this.verticesStart + this.verticesCount; SV += 2) {
+           const PV = XV[SV],
+             gV = XV[SV + 1],
+             jV = VV.intersectionSegment(PV, gV, tV);
+           if (!(jV < 0) && ((pV || !IV || jV < IV.distance) && (IV = new fV.c(null, null, jV), IV.faceId = SV / 2, pV))) break
+         }
+         return IV
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1818-L1820` → after: `L2576-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2576-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2576-L2599) · [Before (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1818-L1820)

```diff
-       syncDom() {
-         var FF;
-         null === (FF = this.domLayer) || void 0 === FF || FF.sync(this.clock.timeMs(), this.clock.playing)
+       _intersectTriangles(VV, XV, PV, tV, pV, fV, IV) {
+         let SV = null,
+           gV = -1;
+         for (let jV = this.indexStart; jV < this.indexStart + this.indexCount - (3 - tV); jV += tV) {
+           gV++;
+           const tV = PV[jV],
+             ZV = PV[jV + 1],
+             cV = PV[jV + 2];
+           if (pV && 4294967295 === cV) {
+             jV += 2;
+             continue
+           }
+           const bV = XV[tV],
+             kV = XV[ZV],
+             LV = XV[cV];
+           if (!bV || !kV || !LV) continue;
+ ... (8 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1822-L1823` → after: `L2601-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2601-L2614) · [Before (L1822-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1822-L1823)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _intersectUnIndexedTriangles(VV, XV, PV, tV, pV) {
+         let fV = null;
+         for (let IV = this.verticesStart; IV < this.verticesStart + this.verticesCount; IV += 3) {
+           const PV = XV[IV],
+             SV = XV[IV + 1],
+             gV = XV[IV + 2];
+           if (pV && !pV(PV, SV, gV, VV, -1, -1, -1)) continue;
+           const jV = VV.intersectsTriangle(PV, SV, gV);
+           if (jV) {
+             if (jV.distance < 0) continue;
+             if ((tV || !fV || jV.distance < fV.distance) && (fV = jV, fV.faceId = IV / 3, tV)) break
+           }
+         }
+         return fV
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1825-L1827` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2616-L2617) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1825-L1827)

```diff
-       emitState(FF) {
-         this.lastState = FF;
-         for (const jF of this.listeners) jF(FF)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1829-L1905` → after: `L2619-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2619-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2619-L2624) · [Before (L1829-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1829-L1905)

```diff
-     }
-     const Kp = 2500,
-       zp = 5;
- 
-     function Cp(FF) {
-       let {
-         label: jF,
-         dz: pF,
-         wide: HF = !1
-       } = FF;
-       return (0, ZF.jsx)("span", {
-         className: `brv-key${pF?" brv-key-held":""}${HF?" brv-key-wide":""}`,
-         children: jF
-       })
-     }
-     const qp = [{
- ... (61 more removed lines; see GitHub link above)
+       clone(VV, XV) {
+         const PV = new ZV(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, VV, XV, !1);
+         if (!this.IsGlobal) {
+           const VV = this.oR();
+           if (!VV) return PV;
+           PV._boundingInfo = new IV.e(VV.minimum, VV.maximum)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1907-L2315` → after: `L2626-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2626-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2626-L2644) · [Before (L1907-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L1907-L2315)

```diff
-       }), [FF]), jF
-     }
- 
-     function ip(FF) {
-       let {
-         controller: jF,
-         labels: pF
-       } = FF;
-       const {
-         bits: HF,
-         presses: oF
-       } = gp(jF), vF = FF => function(FF, jF) {
-         return 0 !== (FF & 1 << WF.indexOf(jF))
-       }(HF, FF);
-       return (0, ZF.jsxs)("div", {
-         className: "brv-input",
- ... (393 more removed lines; see GitHub link above)
+         return PV
+       }
+       dispose() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.xJ().QL()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const XV = this._mesh.YF.indexOf(this);
+         this._mesh.YF.splice(XV, 1), this.resetDrawCache(void 0, VV)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(VV, XV, PV, tV, pV) {
+         let fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           IV = Number.MAX_VALUE,
+           SV = -Number.MAX_VALUE;
+         const gV = (pV || tV).EfV();
+ ... (3 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2317-L2534` → after: `L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2646) · [Before (L2317-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L2317-L2534)

```diff
-       }(WF)), [WF]), gF = (0, HF.useMemo)((() => ({
-         resourceHosts: hp,
-         loadTelemetryChunk: MF.F,
-         refreshUrls: async () => (0, MF.v)(await Dp.c.getReplay(oF, jF, pF)),
-         segmentUrls: {
-           load: async FF => (await Dp.c.getReplaySegmentUrls(oF, jF, pF, FF, [])).videoSegments,
-           maxSequences: LF.d
-         },
-         telemetryUrls: {
-           load: async FF => (await Dp.c.getReplaySegmentUrls(oF, jF, pF, [], FF)).telemetrySegments,
-           maxSequences: LF.h
-         }
-       })), [jF, pF]);
-       return (0, HF.useEffect)((() => {
-         let FF = !1;
-         return KF({
- ... (202 more removed lines; see GitHub link above)
+         return new ZV(VV, IV, SV - IV + 1, XV, PV, tV, pV, fV)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L2536-L2637` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/313.js#L2648) · [Before (L2536-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/313.js#L2536-L2637)

```diff
- 
-       function fF(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         yF !== JF && (LF.current = yF), CF((pF => {
-           (0, XF.h)(pF, Yp, yF), (0, XF.h)(pF, Xp, (0, MF.h)(FF)), jF && (0, XF.h)(pF, Qp, null)
-         }))
-       }
-       if ((0, HF.useEffect)((() => {
-           null !== iF && iF !== LF.current && RF(iF)
-         }), [iF]), (0, HF.useEffect)((() => {
-           OF.current && null !== bF.current && (OF.current = !1, bF.current.scrollIntoView({
-             block: "nearest",
-             behavior: "smooth"
-           }))
-         }), [JF, KF.status]), "loading" === KF.status) return (0, ZF.jsx)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
- ... (86 more removed lines; see GitHub link above)
+     }(tV = ZV.prototype).projectToRef ?? (tV.projectToRef = (0, jV.j)("SubMesh", "projectToRef"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L5)

```diff
-   43265: (FF, jF, pF) => {
+   55377: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L7-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L7-L9)

```diff
-       c: () => TW,
-       f: () => LW,
-       h: () => qK
+       c: () => tV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11-L8523` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L26) · [Before (L11-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11-L8523)

```diff
-     var HF, oF = Object.defineProperty,
-       vF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? oF(FF, jF, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: pF
-       }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF),
-       WF = Object.defineProperty,
-       tF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? WF(FF, jF, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: pF
-       }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF),
-       KF = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(KF || {});
-     const zF = {
- ... (8497 more removed lines; see GitHub link above)
+     class tV {}
+     tV.AUTOSAMPLERSUFFIX = "Sampler", tV.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", tV.ALPHA_DISABLE = 0, tV.ALPHA_ADD = 1, tV.ALPHA_COMBINE = 2, tV.ALPHA_SUBTRACT = 3, tV.ALPHA_MULTIPLY = 4, tV.ALPHA_MAXIMIZED = 5, tV.ALPHA_ONEONE = 6, tV.ALPHA_PREMULTIPLIED = 7, tV.ALPH … [truncated]
+   },
+   55363: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => gV
+     });
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(39969),
+       IV = PV(43582),
+       SV = PV(43552);
+     let gV = (() => {
+       var VV;
+       let XV, PV, gV, jV, ZV = IV.e,
+         cV = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8525-L8650` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L28-L29) · [Before (L8525-L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L8525-L8650)

```diff
-       return WF
-     }
-     const Rt = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt … [truncated]
-       Dt = "undefined" !== typeof self && self.Blob && new Blob([Rt], {
-         type: "text/javascript;charset=utf-8"
-       });
- 
-     function ht(FF) {
-       let jF;
-       try {
-         if (jF = Dt && (self.URL || self.webkitURL).createObjectURL(Dt), !jF) throw "";
-         const pF = new Worker(jF, {
-           name: null == FF ? void 0 : FF.name
-         });
-         return pF.addEventListener("error", (() => {
-           (self.URL || self.webkitURL).revokeObjectURL(jF)
- ... (110 more removed lines; see GitHub link above)
+         _setPosition(VV) {
+           this._position = VV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8652-L8699` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L31-L32) · [Before (L8652-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L8652-L8699)

```diff
-       }
-       initCanvasMutationObserver(FF, jF, pF) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const HF = yt(FF, jF, pF, !1),
-           oF = function(FF, jF, pF, HF) {
-             const oF = [],
-               vF = Object.getOwnPropertyNames(jF.CanvasRenderingContext2D.prototype);
-             for (const WF of vF) try {
-               if ("function" !== typeof jF.CanvasRenderingContext2D.prototype[WF]) continue;
-               const vF = Nv(jF.CanvasRenderingContext2D.prototype, WF, (function(oF) {
-                 return function() {
-                   for (var vF = arguments.length, tF = new Array(vF), KF = 0; KF < vF; KF++) tF[KF] = arguments[KF];
-                   return CW(this.canvas, pF, HF, !0) || setTimeout((() => {
-                     const pF = st(tF, jF, this);
-                     FF(this.canvas, {
-                       type: aW["2D"],
- ... (32 more removed lines; see GitHub link above)
+         get position() {
+           return this._position
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8701-L8771` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L34-L35) · [Before (L8701-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L8701-L8771)

```diff
-       }
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       startRAFTimestamping() {
-         const FF = jF => {
-           this.rafStamps.latestId = jF, requestAnimationFrame(FF)
-         };
-         requestAnimationFrame(FF)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((FF, jF) => {
-           const pF = this.mirror.getId(jF);
-           this.flushPendingCanvasMutationFor(jF, pF)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
- ... (55 more removed lines; see GitHub link above)
+         set position(VV) {
+           this._setPosition(VV)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8773-L8891` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L37-L38) · [Before (L8773-L8891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L8773-L8891)

```diff
-         HF.length > 0 && (pF.styles = HF), this.adoptedStyleSheetCb(pF)
-       }
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
-       }
-       trackStylesheetInLinkElement(FF) {}
-     }
-     class Yt {
-       constructor() {
-         vF(this, "nodeMap", new WeakMap), vF(this, "active", !1)
-       }
-       inOtherBuffer(FF, jF) {
-         const pF = this.nodeMap.get(FF);
-         return pF && Array.from(pF).some((FF => FF !== jF))
-       }
-       add(FF, jF) {
- ... (103 more removed lines; see GitHub link above)
+         _setDirection(VV) {
+           this._direction = VV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8893-L8899` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L40-L41) · [Before (L8893-L8899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L8893-L8899)

```diff
-         if (WF.type === TW.FullSnapshot) dF = WF, nF = 0;
-         else if (WF.type === TW.IncrementalSnapshot) {
-           if (WF.data.source === LW.Mutation && WF.data.isAttachIframe) return;
-           nF++;
-           const FF = HF && nF >= HF,
-             jF = pF && WF.timestamp - dF.timestamp > pF;
-           (FF || jF) && Qt(!0)
+         get direction() {
+           return this._direction
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8901-L9244` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L43-L44) · [Before (L8901-L9244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L8901-L9244)

```diff
-       };
-       const AF = FF => {
-           Xt({
-             type: TW.IncrementalSnapshot,
-             data: {
-               source: LW.Mutation,
-               ...FF
-             }
-           })
-         },
-         UF = FF => Xt({
-           type: TW.IncrementalSnapshot,
-           data: {
-             source: LW.Scroll,
-             ...FF
-           }
- ... (328 more removed lines; see GitHub link above)
+         set direction(VV) {
+           this._setDirection(VV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9246-L9318` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L46-L47) · [Before (L9246-L9318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9246-L9318)

```diff
-       } catch (rF) {
-         console.warn(rF)
-       }
-     }
- 
-     function Lt() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in jF.documentElement.style && !0 !== FF.__forceSmoothScrollPolyfill__) return;
-       const pF = FF.HTMLElement || FF.Element,
-         HF = {
-           scroll: FF.scroll || FF.scrollTo,
-           scrollBy: FF.scrollBy,
-           elementScroll: pF.prototype.scroll || tF,
-           scrollIntoView: pF.prototype.scrollIntoView
-         },
- ... (57 more removed lines; see GitHub link above)
+         get shadowMinZ() {
+           return this._shadowMinZ
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9320-L9354` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L49-L50) · [Before (L9320-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9320-L9354)

```diff
-         const FF = arguments[0].left,
-           jF = arguments[0].top;
-         iF.call(this, this, "undefined" === typeof FF ? this.scrollLeft : ~~FF, "undefined" === typeof jF ? this.scrollTop : ~~jF)
-       }, pF.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== KF(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
-           top: ~~arguments[0].top + this.scrollTop,
-           behavior: arguments[0].behavior
-         }) : HF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
-       }, pF.prototype.scrollIntoView = function() {
-         if (!0 === KF(arguments[0])) return void HF.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
-         const pF = function(FF) {
-             for (; FF !== jF.body && !1 === qF(FF);) FF = FF.parentNode || FF.host;
-             return FF
-           }(this),
-           oF = pF.getBoundingClientRect(),
- ... (19 more removed lines; see GitHub link above)
+         set shadowMinZ(VV) {
+           this._shadowMinZ = VV, this.forceProjectionMatrixCompute()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9356-L9374` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L52-L53) · [Before (L9356-L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9356-L9374)

```diff
-       })
-     }, Tt.freezePage = () => {
-       wW.forEach((FF => FF.freeze()))
-     }, Tt.takeFullSnapshot = FF => {
-       if (!It) throw new Error("please take full snapshot after start recording");
-       Qt(FF)
-     }, Tt.mirror = Mt;
-     class xt {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
-           jF = arguments.length > 1 ? arguments[1] : void 0;
-         vF(this, "timeOffset", 0), vF(this, "speed"), vF(this, "actions"), vF(this, "raf", null), vF(this, "lastTimestamp"), this.actions = FF, this.speed = jF.speed
-       }
-       addAction(FF) {
-         const jF = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= FF.delay) this.actions.push(FF);
- ... (3 more removed lines; see GitHub link above)
+         get shadowMaxZ() {
+           return this._shadowMaxZ
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9376-L9389` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L55-L56) · [Before (L9376-L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9376-L9389)

```diff
-         jF && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
-       }
-       start() {
-         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
-       }
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
-       }
-       rafCheck() {
-         const FF = performance.now();
-         for (this.timeOffset += (FF - this.lastTimestamp) * this.speed, this.lastTimestamp = FF; this.actions.length;) {
-           const FF = this.actions[0];
-           if (!(this.timeOffset >= FF.delay)) break;
-           this.actions.shift(), FF.doAction()
+         set shadowMaxZ(VV) {
+           this._shadowMaxZ = VV, this.forceProjectionMatrixCompute()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9391-L9411` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L58-L59) · [Before (L9391-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9391-L9411)

```diff
-         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
-       }
-       clear() {
-         this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
-       }
-       setSpeed(FF) {
-         this.speed = FF
-       }
-       isActive() {
-         return null !== this.raf
-       }
-       findActionIndex(FF) {
-         let jF = 0,
-           pF = this.actions.length - 1;
-         for (; jF <= pF;) {
-           const HF = Math.floor((jF + pF) / 2);
- ... (5 more removed lines; see GitHub link above)
+         computeTransformedInformation() {
+           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = fV.o.Zero()), fV.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9413-L9436` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L61-L62) · [Before (L9413-L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9413-L9436)

```diff
-         return jF
-       }
-     }
- 
-     function ft(FF, jF) {
-       if (FF.type === TW.IncrementalSnapshot && FF.data.source === LW.MouseMove && FF.data.positions && FF.data.positions.length) {
-         const pF = FF.data.positions[0].timeOffset,
-           HF = FF.timestamp + pF;
-         return FF.delay = HF - jF, HF - jF
-       }
-       return FF.delay = FF.timestamp - jF, FF.delay
-     }
- 
-     function Vt(FF, jF) {
-       var pF = "function" == typeof Symbol && FF[Symbol.iterator];
-       if (!pF) return FF;
- ... (8 more removed lines; see GitHub link above)
+         getDepthScale() {
+           return 50
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9438-L9442` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L64-L65) · [Before (L9438-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9438-L9442)

```diff
-       } finally {
-         try {
-           HF && !HF.done && (pF = vF.return) && pF.call(vF)
-         } finally {
-           if (oF) throw oF.error
+         getShadowDirection(VV) {
+           return this.transformedDirection ? this.transformedDirection : this.direction
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9444-L9504` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L67-L68) · [Before (L9444-L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9444-L9504)

```diff
-       }
-       return WF
-     }
-     var Et, dt;
-     (dt = Et || (Et = {}))[dt.NotStarted = 0] = "NotStarted", dt[dt.Running = 1] = "Running", dt[dt.Stopped = 2] = "Stopped";
-     var nt = {
-       type: "xstate.init"
-     };
- 
-     function Bt(FF) {
-       return void 0 === FF ? [] : [].concat(FF)
-     }
- 
-     function At(FF) {
-       return {
-         type: "xstate.assign",
- ... (45 more removed lines; see GitHub link above)
+         getAbsolutePosition() {
+           return this.transformedPosition ? this.transformedPosition : this.position
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9506-L9719` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L70-L71) · [Before (L9506-L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9506-L9719)

```diff
-         return !0
-       })), HF, oF]
-     }
- 
-     function ct(FF, jF) {
-       void 0 === jF && (jF = {});
-       var pF = Vt(wt(Bt(FF.states[FF.initial].entry).map((function(FF) {
-           return Ut(FF, jF.actions)
-         })), FF.context, nt), 2),
-         HF = pF[0],
-         oF = pF[1],
-         vF = {
-           config: FF,
-           _options: jF,
-           initialState: {
-             value: FF.initial,
- ... (198 more removed lines; see GitHub link above)
+         setDirectionToTarget(VV) {
+           return this.direction = fV.o.Normalize(VV.subtract(this.position)), this.direction
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9721-L9811` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L73-L77) · [Before (L9721-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9721-L9811)

```diff
-       }, {
-         actions: {
-           castEvent: At({
-             lastPlayedEvent: (FF, jF) => "CAST_EVENT" === jF.type ? jF.payload.event : FF.lastPlayedEvent
-           }),
-           recordTimeOffset: At(((FF, jF) => {
-             let pF = FF.timeOffset;
-             return "payload" in jF && "timeOffset" in jF.payload && (pF = jF.payload.timeOffset), {
-               ...FF,
-               timeOffset: pF,
-               baselineTime: FF.events[0].timestamp + pF
-             }
-           })),
-           play(FF) {
-             var jF;
-             const {
- ... (75 more removed lines; see GitHub link above)
+         getRotation() {
+           this.direction.normalize();
+           const VV = fV.o.Cross(this.direction, SV.b.Y),
+             XV = fV.o.Cross(VV, this.direction);
+           return fV.o.RotationFromAxis(VV, XV, this.direction)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9813-L9869` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L79-L80) · [Before (L9813-L9869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9813-L9869)

```diff
-       }))
-     }
-     const Pt = new Map;
- 
-     function Nt(FF, jF) {
-       let pF = Pt.get(FF);
-       return pF || (pF = new Map, Pt.set(FF, pF)), pF.has(jF) || pF.set(jF, []), pF.get(jF)
-     }
- 
-     function FK(FF, jF, pF) {
-       return async HF => {
-         if (HF && "object" === typeof HF && "rr_type" in HF) {
-           if (pF && (pF.isUnchanged = !1), "ImageBitmap" === HF.rr_type && "args" in HF) {
-             const oF = await FK(FF, jF, pF)(HF.args);
-             return await createImageBitmap.apply(null, oF)
-           }
- ... (41 more removed lines; see GitHub link above)
+         needCube() {
+           return !1
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9871-L9931` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L82-L83) · [Before (L9871-L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9871-L9931)

```diff
-         return HF
-       }
-     }
-     const jK = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function pK(FF) {
-       let {
-         mutation: jF,
-         target: pF,
-         type: HF,
-         imageMap: oF,
-         errorHandler: vF
-       } = FF;
-       try {
-         const FF = function(FF, jF) {
-           try {
-             return jF === aW.WebGL ? FF.getContext("webgl") || FF.getContext("experimental-webgl") : FF.getContext("webgl2")
- ... (45 more removed lines; see GitHub link above)
+         needProjectionMatrixCompute() {
+           return this._needProjectionMatrixCompute
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9933-L10039` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L85-L86) · [Before (L9933-L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L9933-L10039)

```diff
-         await async function(FF) {
-           let {
-             event: jF,
-             mutations: pF,
-             target: HF,
-             imageMap: oF,
-             errorHandler: vF
-           } = FF;
-           const WF = HF.getContext("2d");
-           if (!WF) return void vF(pF[0], new Error("Canvas context is null"));
-           const tF = pF.map((async FF => Promise.all(FF.args.map(FK(oF, WF)))));
-           (await Promise.all(tF)).forEach(((FF, HF) => {
-             const tF = pF[HF];
-             try {
-               if (tF.setter) return void(WF[tF.property] = tF.args[0]);
-               const pF = WF[tF.property];
- ... (91 more removed lines; see GitHub link above)
+         forceProjectionMatrixCompute() {
+           this._needProjectionMatrixCompute = !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10041-L10058` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L88-L89) · [Before (L10041-L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10041-L10058)

```diff
-       }
-       syncTargetWithState(FF) {
-         const jF = this.mediaMap.get(FF);
-         if (!jF) return;
-         const {
-           muted: pF,
-           loop: HF,
-           volume: oF,
-           isPlaying: vF
-         } = jF, WF = this.service.state.matches("paused"), tF = jF.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: FF,
-             mediaState: jF
-           }), FF.volume !== oF && (FF.volume = oF), FF.muted = pF, FF.loop = HF, FF.playbackRate !== tF && (FF.playbackRate = tF), vF && !WF ? FF.play() : FF.pause()
- ... (2 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = fV.o.Zero()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10060-L10143` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L91-L92) · [Before (L10060-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10060-L10143)

```diff
-       }
-       addMediaElements(FF, jF, pF) {
-         if (!["AUDIO", "VIDEO"].includes(FF.nodeName)) return;
-         const HF = FF,
-           oF = pF.getMeta(HF);
-         if (!oF || !("attributes" in oF)) return;
-         const vF = this.service.state.matches("paused"),
-           WF = oF.attributes;
-         let tF = !1;
-         tF = WF.rr_mediaState ? "played" === WF.rr_mediaState : null !== HF.getAttribute("autoplay"), tF && vF && HF.pause();
-         let KF = 1;
-         "number" === typeof WF.rr_mediaPlaybackRate && (KF = WF.rr_mediaPlaybackRate);
-         let zF = !1;
-         zF = "boolean" === typeof WF.rr_mediaMuted ? WF.rr_mediaMuted : null !== HF.getAttribute("muted");
-         let CF = !1;
-         CF = "boolean" === typeof WF.rr_mediaLoop ? WF.rr_mediaLoop : null !== HF.getAttribute("loop");
- ... (68 more removed lines; see GitHub link above)
+         _isSynchronized() {
+           return !!this._cache.position.equals(this.position)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10145-L10405` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L94-L95) · [Before (L10145-L10405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10145-L10405)

```diff
-       },
-       KK = "[replayer]",
-       zK = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function CK(FF) {
-       return FF.type == TW.IncrementalSnapshot && (FF.data.source == LW.TouchMove || FF.data.source == LW.MouseInteraction && FF.data.type == xW.TouchStart)
-     }
-     class qK {
-       constructor(FF, jF) {
-         var pF = this;
-         if (vF(this, "wrapper"), vF(this, "iframe"), vF(this, "UNSAFE_replayCanvas", !1), vF(this, "service"), vF(this, "speedService"), vF(this, "config"), vF(this, "usingVirtualDom", !1), vF(this, "virtualDom", new Xv), vF(this, "mouse"), vF(this, "mouseTail", null), vF(this, " … [truncated]
- ... (245 more removed lines; see GitHub link above)
+         computeWorldMatrix(VV) {
+           return !VV && this.isSynchronized() ? (this._currentRenderId = this.xJ().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.oB(this.position), this._worldMatrix || (this._worldMatrix = fV.b.Identity()), fV.b.TranslationToRef(this.position.x,  … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10407-L10437` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L97-L98) · [Before (L10407-L10437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10407-L10437)

```diff
-         tF && setTimeout((() => {
-           var FF;
-           this.firstFullSnapshot || (this.firstFullSnapshot = tF, this.rebuildFullSnapshot(tF), null == (FF = this.iframe.contentWindow) || FF.scrollTo(tF.data.initialOffset))
-         }), 1), this.service.state.context.events.find(CK) && this.mouse.classList.add("touch-device")
-       }
-       get timer() {
-         return this.service.state.context.timer
-       }
-       on(FF, jF) {
-         return this.emitter.on(FF, jF), this
-       }
-       off(FF, jF) {
-         return this.emitter.off(FF, jF), this
-       }
-       setConfig(FF) {
-         Object.keys(FF).forEach((jF => {
- ... (15 more removed lines; see GitHub link above)
+         getDepthMinZ(VV) {
+           return void 0 !== this.shadowMinZ ? this.shadowMinZ : VV?.minZ || 0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10439-L10617` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L100-L101) · [Before (L10439-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10439-L10617)

```diff
-       }
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
-       }
-       getTimeOffset() {
-         const {
-           baselineTime: FF,
-           events: jF
-         } = this.service.state.context;
-         return FF - jF[0].timestamp
-       }
-       getMirror() {
-         return this.mirror
-       }
-       play() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (163 more removed lines; see GitHub link above)
+         getDepthMaxZ(VV) {
+           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : VV?.maxZ || 1e4
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10619-L10641` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L103-L104) · [Before (L10619-L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10619-L10641)

```diff
-       }
-       waitForStylesheetLoad() {
-         var FF;
-         const jF = null == (FF = this.iframe.contentDocument) ? void 0 : FF.head;
-         if (jF) {
-           const FF = new Set;
-           let pF, HF = this.service.state;
-           const oF = () => {
-             HF = this.service.state
-           };
-           this.emitter.on(EW.Start, oF), this.emitter.on(EW.Pause, oF);
-           const vF = () => {
-             this.emitter.off(EW.Start, oF), this.emitter.off(EW.Pause, oF)
-           };
-           jF.querySelectorAll('link[rel="stylesheet"]').forEach((jF => {
-             jF.sheet || (FF.add(jF), jF.addEventListener("load", (() => {
- ... (7 more removed lines; see GitHub link above)
+         setShadowProjectionMatrix(VV, XV, PV) {
+           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(XV, PV, VV) : this._setDefaultShadowProjectionMatrix(VV, XV, PV), this
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10643-L10659` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L106-L107) · [Before (L10643-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10643-L10659)

```diff
-       }
-       async preloadAllImages() {
-         const FF = [];
-         for (const jF of this.service.state.context.events)
-           if (jF.type === TW.IncrementalSnapshot && jF.data.source === LW.CanvasMutation) {
-             FF.push(this.deserializeAndPreloadCanvasEvents(jF.data, jF));
-             ("commands" in jF.data ? jF.data.commands : [jF.data]).forEach((FF => {
-               this.preloadImages(FF, jF)
-             }))
-           } return Promise.all(FF)
-       }
-       preloadImages(FF, jF) {
-         if ("drawImage" === FF.property && "string" === typeof FF.args[0] && !this.imageMap.has(jF)) {
-           const FF = document.createElement("canvas"),
-             jF = FF.getContext("2d"),
-             pF = null == jF ? void 0 : jF.createImageData(FF.width, FF.height);
- ... (1 more removed lines; see GitHub link above)
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10661-L10685` → after: `L109-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L109-L114) · [Before (L10661-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10661-L10685)

```diff
-       }
-       async deserializeAndPreloadCanvasEvents(FF, jF) {
-         if (!this.canvasEventMap.has(jF)) {
-           const pF = {
-             isUnchanged: !0
-           };
-           if ("commands" in FF) {
-             const HF = await Promise.all(FF.commands.map((async FF => {
-               const jF = await Promise.all(FF.args.map(FK(this.imageMap, null, pF)));
-               return {
-                 ...FF,
-                 args: jF
-               }
-             })));
-             !1 === pF.isUnchanged && this.canvasEventMap.set(jF, {
-               ...FF,
- ... (9 more removed lines; see GitHub link above)
+         getViewMatrix(VV) {
+           const XV = fV.l.hL[0];
+           let PV = this.position;
+           this.computeTransformedInformation() && (PV = this.transformedPosition), fV.o.NormalizeToRef(this.getShadowDirection(VV), XV), 1 === Math.abs(fV.o.Dot(XV, fV.o.Up())) && (XV.z = 1e-13);
+           const tV = fV.l.hL[1];
+           return PV.addToRef(XV, tV), fV.b.LookAtLHToRef(PV, tV, fV.o.Up(), this._viewMatrix), this._viewMatrix
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10687-L10848` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L116-L117) · [Before (L10687-L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10687-L10848)

```diff
-       }
-       applyIncremental(FF, jF) {
-         var pF, HF, oF;
-         const {
-           data: vF
-         } = FF;
-         switch (vF.source) {
-           case LW.Mutation:
-             try {
-               this.applyMutation(vF, jF)
-             } catch (WF) {
-               this.warn(`Exception in mutation ${WF.message||WF}`, vF)
-             }
-             break;
-           case LW.Drag:
-           case LW.TouchMove:
- ... (146 more removed lines; see GitHub link above)
+         getProjectionMatrix(VV, XV) {
+           return this.setShadowProjectionMatrix(this._projectionMatrix, VV ?? this._viewMatrix, XV ?? []), this._projectionMatrix
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10851-L10873` → after: `L263-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L263-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L263-L268) · [Before (L10851-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10851-L10873)

```diff
-       applyMutation(FF, jF) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && jF && (this.usingVirtualDom = !0, dv(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const KF in this.legacy_missingNodeRetryMap) try {
-             const FF = this.legacy_missingNodeRetryMap[KF],
-               jF = Ev(FF.node, this.virtualDom, this.mirror);
-             jF && (FF.node = jF)
-           } catch (tF) {
-             this.warn(tF)
-           }
-         const pF = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         FF.removes = FF.removes.filter((jF => !!pF.woF(jF.id) || (this.warnNodeNotFound(FF, jF.id), !1))), FF.removes.forEach((jF => {
-           var HF;
-           const oF = pF.woF(jF.id);
-           if (!oF) return;
-           let vF = pF.woF(jF.parentId);
-           if (!vF) return this.warnNodeNotFound(FF, jF.parentId);
- ... (7 more removed lines; see GitHub link above)
+       constructor(VV) {
+         let XV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           tV = arguments.length > 5 ? arguments[5] : void 0,
+           pV = arguments.length > 6 ? arguments[6] : void 0,
+           SV = arguments.length > 7 ? arguments[7] : void 0;
+         super(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, XV, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = tV, this.useVertexAlpha = pV, this.color = new  … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10875-L10931` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L270-L280) · [Before (L10875-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10875-L10931)

```diff
-             ...this.legacy_missingNodeRetryMap
-           },
-           oF = [],
-           vF = FF => {
-             var jF, vF;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let WF = pF.woF(FF.parentId);
-             if (!WF) return FF.node.type === dW.Document ? this.newDocumentQueue.push(FF) : oF.push(FF);
-             FF.node.isShadow && (hW(WF) || WF.attachShadow({
-               mode: "open"
-             }), WF = WF.shadowRoot);
-             let tF = null,
-               KF = null;
-             if (FF.previousId && (tF = pF.woF(FF.previousId)), FF.nextId && (KF = pF.woF(FF.nextId)), (FF => {
-                 let jF = null;
-                 return FF.nextId && (jF = pF.woF(FF.nextId)), null !== FF.nextId && void 0 !== FF.nextId && -1 !== FF.nextId && !jF
- ... (41 more removed lines; see GitHub link above)
+           attributes: [IV.k.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? gV.defines.push("#define VERTEXALPHA") : gV.needAlphaBlending = !1, this.useVertexColor ? (gV.defines.push("#define VERTEXCOLOR"), gV.attributes.push(IV.k.ColorKind)) : (gV.uniforms.push("color"), this._color4 = new fV.e), SV) this.material = SV;
+         else {
+           this.xJ().QL().isWebGPU && !bV.ForceGLSL && (this._shaderLanguage = 1), gV.shaderLanguage = this._shaderLanguage, gV.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([PV.e(680).then((() => PV(56303))), PV.e(686).then((() => PV(56310)))]) : await Promise.all([PV.e(662).then((() => PV(56315))), PV.e(668).then((() => PV(56321)))])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10933-L10947` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L282-L283) · [Before (L10933-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L10933-L10947)

```diff
-         FF.adds.forEach((FF => {
-           vF(FF)
-         }));
-         const WF = Date.now();
-         for (; oF.length;) {
-           const FF = ZW(oF);
-           if (oF.length = 0, Date.now() - WF > 500) {
-             this.warn("Timeout in the loop, please check the resolve tree data:", FF);
-             break
-           }
-           for (const jF of FF) {
-             pF.woF(jF.value.parentId) ? yW(jF, (FF => {
-               vF(FF)
-             })) : this.debug("Drop resolve tree since there is no parent for the root node.", jF)
-           }
+           const VV = new ZV.m("colorShader", this.xJ(), "color", gV, !1);
+           VV.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(VV)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11044-L11049` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L286-L287) · [Before (L11044-L11049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11044-L11049)

```diff
-       applyInput(FF) {
-         const jF = this.mirror.woF(FF.id);
-         if (!jF) return this.debugNodeNotFound(FF, FF.id);
-         try {
-           jF.checked = FF.isChecked, jF.value = FF.text
-         } catch (pF) {}
+       getClassName() {
+         return "LinesMesh"
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11051-L11077` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L289-L290) · [Before (L11051-L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11051-L11077)

```diff
-       applySelection(FF) {
-         try {
-           const jF = new Set,
-             pF = FF.TZ.map((FF => {
-               let {
-                 start: pF,
-                 startOffset: HF,
-                 end: oF,
-                 endOffset: vF
-               } = FF;
-               const WF = this.mirror.woF(pF),
-                 tF = this.mirror.woF(oF);
-               if (!WF || !tF) return;
-               const KF = new Range;
-               KF.setStart(WF, HF), KF.setEnd(tF, vF);
-               const zF = WF.ownerDocument,
- ... (11 more removed lines; see GitHub link above)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11079-L11082` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L292-L296) · [Before (L11079-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11079-L11082)

```diff
-       applyStyleSheetMutation(FF) {
-         var jF;
-         let pF = null;
-         FF.styleId ? pF = this.styleMirror.getStyle(FF.styleId) : FF.id && (pF = (null == (jF = this.mirror.woF(FF.id)) ? void 0 : jF.sheet) || null), pF && (FF.source === LW.StyleSheetRule ? this.applyStyleSheetRule(FF, pF) : FF.source === LW.StyleDeclaration && this.applyStyleD … [truncated]
+       set material(VV) {
+         const XV = this.material;
+         if (XV === VV) return;
+         const PV = XV && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(VV), PV && XV?.dispose()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11084-L11131` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L298-L299) · [Before (L11084-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11084-L11131)

```diff
-       applyStyleSheetRule(FF, jF) {
-         var pF, HF, oF, vF;
-         if (null == (pF = FF.adds) || pF.forEach((FF => {
-             let {
-               rule: pF,
-               index: HF
-             } = FF;
-             try {
-               if (Array.isArray(HF)) {
-                 const {
-                   positions: FF,
-                   index: oF
-                 } = OW(HF), vF = bW(jF.cssRules, FF);
-                 null == vF || vF.insertRule(pF, oF)
-               } else {
-                 const FF = void 0 === HF ? void 0 : Math.min(HF, jF.cssRules.length);
- ... (32 more removed lines; see GitHub link above)
+       _setInternalMaterial(VV) {
+         this._setMaterial(VV), this.material && (this.material.fillMode = jV.e.LineListDrawMode, this.material.disableLighting = !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11133-L11153` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L301-L302) · [Before (L11133-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11133-L11153)

```diff
-       applyAdoptedStyleSheet(FF) {
-         var jF;
-         const pF = this.mirror.woF(FF.id);
-         if (!pF) return;
-         null == (jF = FF.styles) || jF.forEach((FF => {
-           var jF;
-           let HF = null,
-             oF = null;
-           if (hW(pF) ? oF = (null == (jF = pF.ownerDocument) ? void 0 : jF.defaultView) || null : "#document" === pF.nodeName && (oF = pF.defaultView), oF) try {
-             HF = new oF.CSSStyleSheet, this.styleMirror.add(HF, FF.styleId), this.applyStyleSheetRule({
-               source: LW.StyleSheetRule,
-               adds: FF.rules
-             }, HF)
-           } catch (vF) {}
-         }));
-         let HF = 0;
- ... (5 more removed lines; see GitHub link above)
+       get checkCollisions() {
+         return !1
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11155-L11167` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L304-L308) · [Before (L11155-L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11155-L11167)

```diff
-       legacy_resolveMissingNode(FF, jF, pF, HF) {
-         const {
-           previousId: oF,
-           nextId: vF
-         } = HF, WF = oF && FF[oF], tF = vF && FF[vF];
-         if (WF) {
-           const {
-             node: HF,
-             mutation: oF
-           } = WF;
-           jF.insertBefore(HF, pF), delete FF[oF.node.id], delete this.legacy_missingNodeRetryMap[oF.node.id], (oF.previousId || oF.nextId) && this.legacy_resolveMissingNode(FF, jF, HF, oF)
-         }
-         if (tF) {
+       set checkCollisions(VV) {}
+       _bind(VV, XV) {
+         if (!this._geometry) return this;
+         const PV = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(XV, PV) : this._geometry._bind(XV, PV, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11169-L11172` → after: `L310-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L310-L314) · [Before (L11169-L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11169-L11172)

```diff
-             node: HF,
-             mutation: oF
-           } = tF;
-           jF.insertBefore(HF, pF.nextSibling), delete FF[oF.node.id], delete this.legacy_missingNodeRetryMap[oF.node.id], (oF.previousId || oF.nextId) && this.legacy_resolveMissingNode(FF, jF, HF, oF)
+             r: VV,
+             g: XV,
+             b: PV
+           } = this.color;
+           this._color4.set(VV, XV, PV, this.alpha), this.material.setColor4("color", this._color4)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11175-L11208` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L318-L321) · [Before (L11175-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11175-L11208)

```diff
-       moveAndHover(FF, jF, pF, HF, oF) {
-         const vF = this.mirror.woF(pF);
-         if (!vF) return this.debugNodeNotFound(oF, pF);
-         const WF = DW(vF, this.iframe),
-           tF = FF * WF.absoluteScale + WF.x,
-           KF = jF * WF.absoluteScale + WF.y;
-         this.mouse.style.left = `${tF}px`, this.mouse.style.top = `${KF}px`, HF || this.drawMouseTail({
-           x: tF,
-           y: KF
-         }), this.hoverElements(vF)
-       }
-       drawMouseTail(FF) {
-         if (!this.mouseTail) return;
-         const {
-           lineCap: jF,
-           lineWidth: pF,
- ... (18 more removed lines; see GitHub link above)
+       _draw(VV, XV, PV) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const tV = this.xJ().QL();
+         return this._unIndexed ? tV.drawArraysType(jV.e.LineListDrawMode, VV.verticesStart, VV.verticesCount, PV) : tV.drawElementsType(jV.e.LineListDrawMode, VV.indexStart, VV.indexCount, PV), this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11210-L11211` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L323-L325) · [Before (L11210-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11210-L11211)

```diff
-       isUserInteraction(FF) {
-         return FF.type === TW.IncrementalSnapshot && (FF.data.source > LW.Mutation && FF.data.source <= LW.Input)
+       dispose(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || XV) && this.material?.dispose(!1, !1, !0), super.dispose(VV)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11213-L11218` → after: `L327-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L327-L334) · [Before (L11213-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11213-L11218)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(EW.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       clone(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           PV = arguments.length > 2 ? arguments[2] : void 0;
+         if (XV && void 0 === XV._addToSceneRootNodes) {
+           const PV = XV;
+           return PV.source = this, new bV(VV, this.xJ(), PV.parent, PV.source, PV.doNotCloneChildren)
+         }
+         return new bV(VV, this.xJ(), XV, this, PV)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11220-L11221` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L336-L342) · [Before (L11220-L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11220-L11221)

```diff
-       warnNodeNotFound(FF, jF) {
-         this.warn(`Node with id '${jF}' not found. `, FF)
+       createInstance(VV) {
+         const XV = new kV(VV, this);
+         if (this.uR) {
+           XV.uR = {};
+           for (const VV in this.uR) XV.uR[VV] = this.uR[VV]
+         }
+         return XV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11223-L11224` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L344-L345) · [Before (L11223-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11223-L11224)

```diff
-       warnCanvasMutationFailed(FF, jF) {
-         this.warn("Has error on canvas update", jF, "canvas mutation:", FF)
+       serialize(VV) {
+         super.serialize(VV), VV.color = this.color.lfV(), VV.alpha = this.alpha
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11226-L11227` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L347-L349) · [Before (L11226-L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11226-L11227)

```diff
-       debugNodeNotFound(FF, jF) {
-         this.debug(`Node with id '${jF}' not found. `, FF)
+       static Parse(VV, XV) {
+         const PV = new bV(VV.name, XV);
+         return PV.color = fV.d.FromArray(VV.color), PV.alpha = VV.alpha, PV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11229-L11233` → after: `L351-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L351-L355) · [Before (L11229-L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11229-L11233)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-           this.config.logger.warn(KK, ...jF)
-         }
+     }
+     bV.ForceGLSL = !1;
+     class kV extends gV.c {
+       constructor(VV, XV) {
+         super(VV, XV), this.intersectionThreshold = XV.intersectionThreshold
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11235-L11239` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L357-L358) · [Before (L11235-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11235-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-           this.config.logger.log(KK, ...jF)
-         }
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L11242-L11248` → after: `L361-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/314.js#L361-L365) · [Before (L11242-L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/314.js#L11242-L11248)

```diff
-     const {
-       addCustomEvent: gK
-     } = Tt, {
-       freezePage: iK
-     } = Tt, {
-       takeFullSnapshot: lK
-     } = Tt
+     let LV = !1;
+ 
+     function TV() {
+       LV || (LV = !0, SV.e._LinesMeshParser = (VV, XV) => bV.Parse(VV, XV))
+     }(tV = bV.prototype).enableEdgesRendering ?? (tV.enableEdgesRendering = (0, cV.j)("LinesMesh", "enableEdgesRendering")), (pV = kV.prototype).enableEdgesRendering ?? (pV.enableEdgesRendering = (0, cV.j)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L5-L24` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L11) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/315.js#L5-L24)

```diff
-   43279: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       FirebaseError: () => HF.e,
-       SDK_VERSION: () => HF.f,
-       _DEFAULT_ENTRY_NAME: () => HF.g,
-       PoF: () => HF.j,
-       _addOrOverwriteComponent: () => HF.n,
-       _apps: () => HF.p,
-       _clearComponents: () => HF.r,
-       _components: () => HF.s,
-       _getProvider: () => HF.u,
-       _registerComponent: () => HF.v,
-       _removeServiceInstance: () => HF.x,
-       deleteApp: () => HF.z,
-       getApp: () => HF.D,
-       getApps: () => HF.C,
- ... (4 more removed lines; see GitHub link above)
+   43787: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => lV,
+       d: () => UV,
+       g: () => sV,
+       h: () => YV,
+       i: () => eV,
+       m: () => nV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L26-L27` → after: `L13-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L13-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/315.js#L13-L569) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/315.js#L26-L27)

```diff
-     var HF = pF(43283);
-     (0, HF.M)("firebase", "9.23.0", "app")
+     var tV = PV(43358),
+       pV = PV(43431),
+       fV = PV(39969),
+       IV = PV(43483),
+       SV = PV(43789),
+       gV = PV(43669),
+       jV = PV(43386),
+       ZV = PV(43665),
+       cV = PV(39991),
+       bV = PV(43659),
+       kV = PV(43650),
+       LV = PV(43678),
+       TV = PV(40011);
+     const wV = {
+       effect: null,
+       subMesh: null
+ ... (541 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L5-L30)

```diff
-   43296: (FF, jF, pF) => {
-     pF.d(jF, {
-       A: () => TF,
-       C: () => qF,
-       E: () => CF,
-       F: () => gF,
-       G: () => BF,
-       K: () => lF,
-       M: () => ZF,
-       O: () => XF,
-       R: () => JF,
-       T: () => RF,
-       X: () => sF,
-       Z: () => yF,
-       bb: () => MF,
-       c: () => iF,
- ... (10 more removed lines; see GitHub link above)
+   43802: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       default: () => dP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L32-L132` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L15) · [Before (L32-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L32-L132)

```diff
-     const HF = function(FF) {
-         const jF = [];
-         let pF = 0;
-         for (let HF = 0; HF < FF.length; HF++) {
-           let oF = FF.charCodeAt(HF);
-           oF < 128 ? jF[pF++] = oF : oF < 2048 ? (jF[pF++] = oF >> 6 | 192, jF[pF++] = 63 & oF | 128) : 55296 === (64512 & oF) && HF + 1 < FF.length && 56320 === (64512 & FF.charCodeAt(HF + 1)) ? (oF = 65536 + ((1023 & oF) << 10) + (1023 & FF.charCodeAt(++HF)), jF[pF++] = oF >> 1 … [truncated]
-         }
-         return jF
-       },
-       oF = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (85 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(1250),
+       fV = PV.n(pV);
+     const IV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       SV = 3e3;
+ 
+     function gV(VV) {
+       return VV.down && VV.inPlay && !VV.bound
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L134-L194` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L17-L23) · [Before (L134-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L134-L194)

```diff
-     const WF = function(FF) {
-         return function(FF) {
-           const jF = HF(FF);
-           return oF.encodeByteArray(jF, !0)
-         }(FF).replace(/\./g, "")
-       },
-       tF = function(FF) {
-         try {
-           return oF.decodeString(FF, !0)
-         } catch (jF) {
-           console.error("base64Decode failed: ", jF)
-         }
-         return null
-       };
-     const KF = () => function() {
-         if ("undefined" !== typeof self) return self;
- ... (45 more removed lines; see GitHub link above)
+ 
+     function jV(VV, XV) {
+       let PV = 0,
+         tV = VV.length;
+       for (; PV < tV;) {
+         const pV = PV + tV >> 1;
+         VV[pV].atMs <= XV ? PV = pV + 1 : tV = pV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L198-L199` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L28-L33) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L198-L199)

```diff
-     function lF() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function ZV(VV) {
+       let {
+         code: XV,
+         unbound: PV
+       } = VV;
+       return `${XV}:${PV}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L202-L203` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L36-L37) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L202-L203)

```diff
-     function sF() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(lF())
+     function cV(VV, XV) {
+       return XV[1] - VV[1] || (VV[0] < XV[0] ? -1 : 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L206-L208` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L74-L79) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L206-L208)

```diff
-     function ZF() {
-       const FF = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof FF && void 0 !== FF.id
+     function kV(VV) {
+       var XV;
+       const PV = bV[VV];
+       if (void 0 !== PV) return PV;
+       const tV = null !== (XV = /^(?:Key|Digit)(.)$/.exec(VV)) && void 0 !== XV ? XV : /^Numpad(.+)$/.exec(VV);
+       return null !== tV ? VV.startsWith("Numpad") ? `Num ${tV[1]}` : tV[1] : VV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L211-L212` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L86-L91) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L211-L212)

```diff
-     function yF() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function eV(VV) {
+       const XV = Math.max(0, Math.floor(VV / 1e3)),
+         PV = Math.floor(XV / 3600),
+         tV = Math.floor(XV % 3600 / 60),
+         pV = String(XV % 60).padStart(2, "0");
+       return PV > 0 ? `${PV}:${String(tV).padStart(2,"0")}:${pV}` : `${tV}:${pV}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L215-L217` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L94-L95) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L215-L217)

```diff
-     function JF() {
-       const FF = lF();
-       return FF.indexOf("MSIE ") >= 0 || FF.indexOf("Trident/") >= 0
+     function sV(VV, XV) {
+       return getComputedStyle(VV).getPropertyValue(XV).trim()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L220-L224` → after: `L98-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L98-L105) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L220-L224)

```diff
-     function RF() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (FF) {
-         return !1
+     function YV(VV, XV) {
+       switch (VV.kind) {
+         case "note":
+           return VV.label;
+         case "hidden":
+           return XV.tabHidden;
+         default:
+           return XV[VV.kind]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L228-L238` → after: `L109-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L109-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L109-L147) · [Before (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L228-L238)

```diff
-     function DF() {
-       return new Promise(((FF, jF) => {
-         try {
-           let pF = !0;
-           const HF = "validate-browser-context-for-indexeddb-analytics-module",
-             oF = self.indexedDB.open(HF);
-           oF.onsuccess = () => {
-             oF.result.close(), pF || self.indexedDB.deleteDatabase(HF), FF(!0)
-           }, oF.onupgradeneeded = () => {
-             pF = !1
-           }, oF.onerror = () => {
+     function UV(VV) {
+       let {
+         draw: XV,
+         className: PV
+       } = VV;
+       const pV = (0, tV.useRef)(null);
+       return (0, tV.useEffect)((() => {
+         const VV = pV.current,
+           PV = VV.getContext("2d");
+         if (null === XV || null === PV) return;
+         const {
+           clientWidth: tV,
+           clientHeight: fV
+         } = VV, IV = window.devicePixelRatio;
+         VV.width = Math.round(tV * IV), VV.height = Math.round(fV * IV), PV.setTransform(IV, 0, 0, IV, 0, 0), XV(PV, tV, fV, VV)
+       }), [XV]), (0, wV.jsx)("canvas", {
+ ... (23 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L240` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L149-L154) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L240)

```diff
-             jF((null === (FF = oF.error) || void 0 === FF ? void 0 : FF.message) || "")
+             tV = requestAnimationFrame(fV);
+             const SV = (null !== (IV = XV.current) && void 0 !== IV ? IV : VV.getPositionMs()) / Math.max(1, VV.timeline.durationMs) * 100;
+             SV !== pV && (pV = SV, PV.current.style.setProperty("--brv-position", `${SV}%`))
+           };
+           return fV(), () => {
+             cancelAnimationFrame(tV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L242-L243` → after: `L156-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L156-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L156-L163) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L242-L243)

```diff
-         } catch (pF) {
-           jF(pF)
+         }), [VV])
+       }(XV, KV, CV), (0, tV.useEffect)((() => {
+         const VV = CV.current,
+           XV = new ResizeObserver((() => {
+             EV(VV.clientWidth)
+           }));
+         return XV.observe(VV), () => {
+           XV.disconnect()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L245` → after: `L165-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L165-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L165-L350) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L245)

```diff
-       }))
+       }), []);
+       const WV = (0, tV.useMemo)((() => 0 === lV ? null : function(VV, XV, PV) {
+           const tV = Math.max(1, Math.min(PV, Math.floor(XV.durationMs / LV))),
+             pV = XV.durationMs / tV,
+             fV = new Array(tV).fill(0);
+           for (const IV of VV) XV.contains(IV.atMs) && fV[Math.min(tV - 1, Math.floor(XV.toPosition(IV.atMs) / pV))]++;
+           return {
+             bucketMs: pV,
+             fps: fV.map((VV => 0 === VV ? null : 1e3 * VV / pV))
+           }
+         }(PV, bV, Math.round(lV))), [PV, bV, lV]),
+         dV = XV.lowFps,
+         aV = (0, tV.useMemo)((() => null === WV ? null : (VV, XV, PV, tV) => {
+           ! function(VV, XV, PV, tV, pV, fV) {
+             VV.clearRect(0, 0, PV, tV);
+             const IV = PV / XV.fps.length;
+ ... (170 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L248-L253` → after: `L364-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L364-L371) · [Before (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L248-L253)

```diff
-     function hF() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class bF extends Error {
-       constructor(FF, jF, pF) {
-         super(jF), this.code = FF, this.customData = pF, this.name = "FirebaseError", Object.setPrototypeOf(this, bF.prototype), Error.captureStackTrace && Error.captureStackTrace(this, OF.prototype.create)
+     function uV(VV) {
+       const XV = VV.filter((VV => VV.endMs > VV.startMs)).sort(((VV, XV) => VV.startMs - XV.startMs)),
+         PV = [];
+       for (const tV of XV) {
+         const VV = PV.at(-1);
+         void 0 !== VV && tV.startMs <= VV.endMs ? VV.endMs = Math.max(VV.endMs, tV.endMs) : PV.push({
+           ...tV
+         })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L257-L271` → after: `L376-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L376-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L376-L411) · [Before (L257-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L257-L271)

```diff
-       constructor(FF, jF, pF) {
-         this.service = FF, this.serviceName = jF, this.errors = pF
-       }
-       create(FF) {
-         const jF = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           pF = `${this.service}/${FF}`,
-           HF = this.errors[FF],
-           oF = HF ? function(FF, jF) {
-             return FF.replace(YF, ((FF, pF) => {
-               const HF = jF[pF];
-               return null != HF ? String(HF) : `<${pF}?>`
-             }))
-           }(HF, jF) : "Error",
-           vF = `${this.serviceName}: ${oF} (${pF}).`;
-         return new bF(pF, vF, jF)
+       constructor(VV) {
+         this.Lw = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Lw = uV(VV), this.positionStarts = [];
+         let XV = 0;
+         for (const PV of this.Lw) this.positionStarts.push(XV), XV += PV.endMs - PV.startMs;
+         this.durationMs = XV
+       }
+       get startMs() {
+         var VV, XV;
+         return null !== (VV = null === (XV = this.Lw[0]) || void 0 === XV ? void 0 : XV.startMs) && void 0 !== VV ? VV : 0
+       }
+       get endMs() {
+         var VV, XV;
+         return null !== (VV = null === (XV = this.Lw.at(-1)) || void 0 === XV ? void 0 : XV.endMs) && void 0 !== VV ? VV : 0
+       }
+       toPosition(VV) {
+         for (let XV = 0; XV < this.Lw.length; XV++) {
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L277-L279` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L416) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L277-L279)

```diff
-       for (const jF in FF)
-         if (Object.prototype.hasOwnProperty.call(FF, jF)) return !1;
-       return !0
+       return [...VV].sort(((VV, XV) => VV.startMs - XV.startMs))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L283-L292` → after: `L420-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L420-L432) · [Before (L283-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L283-L292)

```diff
-       if (FF === jF) return !0;
-       const pF = Object.keys(FF),
-         HF = Object.keys(jF);
-       for (const oF of pF) {
-         if (!HF.includes(oF)) return !1;
-         const pF = FF[oF],
-           vF = jF[oF];
-         if (mF(pF) && mF(vF)) {
-           if (!QF(pF, vF)) return !1
-         } else if (pF !== vF) return !1
+       let PV = 1 / 0,
+         tV = -1 / 0;
+       const pV = VV => {
+         PV = Math.min(PV, VV), tV = Math.max(tV, VV)
+       };
+       for (const fV of [...VV.videoSegments, ...VV.telemetryChunks]) pV(fV.startMs), pV(fV.endMs);
+       for (const fV of VV.domEvents) pV(XV.toEpoch(fV.timestamp));
+       return PV < tV ? {
+         startMs: PV,
+         endMs: tV
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L298-L300` → after: `L435-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L435-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L435-L466) · [Before (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L298-L300)

```diff
- 
-     function mF(FF) {
-       return null !== FF && "object" === typeof FF
+     class QV {
+       constructor(VV, XV) {
+         this.wallNowMs = XV, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = VV, this.anchorWallMs = XV()
+       }
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
+       }
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
+       }
+       timeAtWall(VV) {
+         return this.playingState ? this.anchorTimeMs + (VV - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L302-L308` → after: `L468-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L468-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L468-L497) · [Before (L302-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L302-L308)

```diff
- 
-     function IF(FF) {
-       const jF = [];
-       for (const [pF, HF] of Object.entries(FF)) Array.isArray(HF) ? HF.forEach((FF => {
-         jF.push(encodeURIComponent(pF) + "=" + encodeURIComponent(FF))
-       })) : jF.push(encodeURIComponent(pF) + "=" + encodeURIComponent(HF));
-       return jF.length ? "&" + jF.join("&") : ""
+     const oV = "bloxd-clock";
+     class hV {
+       constructor(VV) {
+         this.samples = void 0, this.samples = [];
+         for (const PV of VV) {
+           var XV;
+           const VV = PV.data;
+           PV.type === zV.b.Custom && (null === VV || void 0 === VV ? void 0 : VV.tag) === oV && "number" === typeof(null === (XV = VV.payload) || void 0 === XV ? void 0 : XV.epochMs) && this.samples.push({
+             domMs: PV.timestamp,
+             offsetMs: VV.payload.epochMs - PV.timestamp
+           })
+         }
+         this.samples.sort(((VV, XV) => VV.domMs - XV.domMs))
+       }
+       toEpoch(VV) {
+         return VV + this.offsetAtDom(VV)
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L311-L316` → after: `L510-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L510-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L510-L522) · [Before (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L311-L316)

```diff
-     function MF(FF) {
-       const jF = {};
-       return FF.replace(/^\?/, "").split("&").forEach((FF => {
-         if (FF) {
-           const [pF, HF] = FF.split("=");
-           jF[decodeURIComponent(pF)] = decodeURIComponent(HF)
+     function MV(VV, XV, PV) {
+       return function(VV, XV) {
+         const PV = [];
+         for (const tV of VV) {
+           let VV = tV.startMs;
+           for (const pV of XV) pV.endMs <= VV || pV.startMs >= tV.endMs || (pV.startMs > VV && PV.push({
+             startMs: VV,
+             endMs: pV.startMs
+           }), VV = Math.max(VV, pV.endMs));
+           VV < tV.endMs && PV.push({
+             startMs: VV,
+             endMs: tV.endMs
+           })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L318` → after: `L524-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L524-L535) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L318)

```diff
-       })), jF
+         return PV
+       }(function(VV) {
+         const XV = [];
+         for (const PV of VV) {
+           const VV = XV.at(-1);
+           void 0 !== VV && PV.atMs - VV.endMs <= 5e3 ? VV.endMs = PV.atMs : XV.push({
+             startMs: PV.atMs,
+             endMs: PV.atMs
+           })
+         }
+         return XV
+       }(VV), uV([...XV, ...PV])).filter((VV => VV.endMs - VV.startMs >= 1e3))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L322-L325` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L539-L540) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L322-L325)

```diff
-       const jF = FF.indexOf("?");
-       if (!jF) return "";
-       const pF = FF.indexOf("#", jF);
-       return FF.substring(jF, pF > 0 ? pF : void 0)
+       var XV, PV, tV;
+       return VV.type === zV.b.IncrementalSnapshot ? qV.has(null !== (PV = null === (tV = VV.data) || void 0 === tV ? void 0 : tV.source) && void 0 !== PV ? PV : -1) : VV.type === zV.b.Custom && (null === (XV = VV.data) || void 0 === XV ? void 0 : XV.tag) === GV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L329-L330` → after: `L544-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L544-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L544-L562) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L329-L330)

```diff
-       const pF = new xF(FF, jF);
-       return pF.subscribe.bind(pF)
+       const PV = [];
+       for (const IV of VV)
+         if (IV.type === zV.b.Custom) {
+           var tV;
+           const VV = null === (tV = IV.data) || void 0 === tV ? void 0 : tV.tag,
+             pV = void 0 === VV ? void 0 : RV[VV];
+           void 0 !== pV && PV.push({
+             kind: pV,
+             atMs: XV.toEpoch(IV.timestamp)
+           })
+         } else if (IV.type === zV.b.Plugin) {
+         var pV, fV;
+         const VV = IV.data;
+         "rrweb/console@1" !== (null === VV || void 0 === VV ? void 0 : VV.plugin) || "error" !== (null === (pV = VV.payload) || void 0 === pV ? void 0 : pV.level) && "assert" !== (null === (fV = VV.payload) || void 0 === fV ? void 0 : fV.level) || PV.push({
+           kind: "error",
+           atMs: XV.toEpoch(IV.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L334-L335` → after: `L567-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L567-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L567-L591) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L334-L335)

```diff
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = jF, this.task.then((() => {
-           FF(this)
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xV;
+         this.fetchUrls = VV, this.onUrls = XV, this.wallNowMs = PV, this.refreshableAfterMs = tV, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = PV()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const VV = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         VV > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+         }), VV) : this.start(this.fetchUrls)
+       }
+       destroy() {
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L337` → after: `L593-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L593-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L593-L595) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L337)

```diff
-           this.error(FF)
+           console.error("Failed to refresh the replay's URLs.", VV), PV = !0
+         })).finally((() => {
+           this.inFlight = !1, PV && this.request()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L340-L342` → after: `L598-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L598-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L598-L647) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L340-L342)

```diff
-       next(FF) {
-         this.forEachObserver((jF => {
-           jF.next(FF)
+     }
+     class mV {
+       constructor(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xV;
+         this.source = VV, this.description = XV, this.wallNowMs = PV, this.refreshableAfterMs = tV, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(VV) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const XV = this.wallNowMs();
+         for (const PV of VV) this.entries.set(PV.sequence, {
+           urls: PV,
+           fetchedAtWallMs: XV
+         })
+       }
+       get(VV) {
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L345-L373` → after: `L650-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L650-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L650-L690) · [Before (L345-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L345-L373)

```diff
-       error(FF) {
-         this.forEachObserver((jF => {
-           jF.error(FF)
-         })), this.close(FF)
-       }
-       complete() {
-         this.forEachObserver((FF => {
-           FF.complete()
-         })), this.close()
-       }
-       subscribe(FF, jF, pF) {
-         let HF;
-         if (void 0 === FF && void 0 === jF && void 0 === pF) throw new Error("Missing Observer.");
-         HF = function(FF, jF) {
-           if ("object" !== typeof FF || null === FF) return !1;
-           for (const pF of jF)
- ... (13 more removed lines; see GitHub link above)
+     }
+     class VX {
+       constructor(VV, XV, PV, tV) {
+         let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : xV;
+         this.load = XV, this.onLoaded = PV, this.onFailed = tV, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = XX([]), this.hidden = [], this.destroyed = !1, this.chunks = [...VV].sort(((VV, XV) => VV.startMs - XV.startMs)).map((VV => ({
+           chunk: VV,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new mV(pV, "telemetry URLs", fV, IV), this.urls.reset(tX(VV))
+       }
+       get telemetry() {
+         return this.merged
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L375-L376` → after: `L692-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L692-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L692-L697) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L375-L376)

```diff
-       unsubscribeOne(FF) {
-         void 0 !== this.observers && void 0 !== this.observers[FF] && (delete this.observers[FF], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       replaceUrls(VV) {
+         this.urls.reset(tX(VV));
+         for (const XV of this.chunks) {
+           const PV = VV.find((VV => VV.startMs === XV.chunk.startMs && VV.endMs === XV.chunk.endMs));
+           void 0 !== PV && (XV.chunk = PV, "failed" === XV.status && (XV.status = "idle"))
+         }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L378-L380` → after: `L699-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L699-L700) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L378-L380)

```diff
-       forEachObserver(FF) {
-         if (!this.finalized)
-           for (let jF = 0; jF < this.observers.length; jF++) this.sendOne(jF, FF)
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L382-L388` → after: `L702-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L702-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L702-L714) · [Before (L382-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L382-L388)

```diff
-       sendOne(FF, jF) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[FF]) try {
-             jF(this.observers[FF])
-           } catch (pF) {
-             "undefined" !== typeof console && console.error && console.error(pF)
-           }
+       getUrl(VV) {
+         var XV;
+         if (void 0 === VV.sequence) return null !== (XV = VV.url) && void 0 !== XV ? XV : null;
+         const PV = this.urls.get(VV.sequence);
+         return "string" === typeof PV ? null : PV.url
+       }
+       startLoad(VV, XV, PV) {
+         VV.status = "loading", VV.attempts++, this.loading++, PV(XV).then((XV => {
+           this.destroyed || (VV.status = "loaded", VV.telemetry = XV, this.merge(), this.onLoaded())
+         })).catch((XV => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${VV.chunk.startMs}-${VV.chunk.endMs}.`, XV), VV.status = VV.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+           this.loading--
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L391-L394` → after: `L717-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L717-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L717-L769) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L391-L394)

```diff
-       close(FF) {
-         this.finalized || (this.finalized = !0, void 0 !== FF && (this.finalError = FF), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       merge() {
+         const VV = [];
+         let XV = !1;
+         for (const tV of this.chunks) {
+           const PV = VV.at(-1);
+           if (null === tV.telemetry) {
+             XV = !1;
+             continue
+           }
+           const pV = PX(tV.telemetry, tV.chunk);
+           void 0 !== PV && XV && tV.chunk.startMs <= PV.endMs + 1e3 ? (PV.telemetry.push(pV), PV.endMs = tV.chunk.endMs) : (VV.push({
+             telemetry: [pV],
+             endMs: tV.chunk.endMs
+           }), XV = !0)
+         }
+         const PV = VV.map((VV => function(VV, XV) {
+ ... (37 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L398-L402` → after: `L773-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L773-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L773-L784) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L398-L402)

```diff
-     function fF() {}
-     const aF = 1e3,
-       VF = 2,
-       EF = 144e5,
-       dF = .5;
+     function PX(VV, XV) {
+       const {
+         actions: PV
+       } = VV;
+       return !VV.inputRecorded || PV.length > 0 && PV[0].atMs <= XV.startMs + 1 ? VV : {
+         ...VV,
+         actions: [{
+           atMs: XV.startMs,
+           bits: 0
+         }, ...PV]
+       }
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L405-L408` → after: `L787-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L787-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L787-L890) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L405-L408)

```diff
-       let jF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VF;
-       const pF = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aF) * Math.pow(jF, FF),
-         HF = Math.round(dF * pF * (Math.random() - .5) * 2);
-       return Math.min(EF, pF + HF)
+       return VV.flatMap((VV => {
+         let {
+           sequence: XV,
+           url: PV
+         } = VV;
+         return void 0 === XV || void 0 === PV ? [] : [{
+           sequence: XV,
+           url: PV
+         }]
+       }))
+     }
+ 
+     function pX(VV, XV) {
+       return VV < XV.startMs ? XV.startMs - VV : VV > XV.endMs ? 2 * (VV - XV.endMs) : 0
+     }
+     class fX {
+ ... (88 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L412-L450` → after: `L894-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L894-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L894-L906) · [Before (L412-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L412-L450)

```diff
-       return FF && FF._delegate ? FF._delegate : FF
-     }
-   },
-   43283: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => vF.f,
-       f: () => qj,
-       g: () => PF,
-       j: () => pj,
-       n: () => Hj,
-       p: () => Fj,
-       r: () => tj,
-       s: () => jj,
-       u: () => vj,
-       v: () => oj,
-       x: () => Wj,
- ... (23 more removed lines; see GitHub link above)
+       return XV => VV >= XV.startMs && VV < XV.endMs
+     }
+     class SX {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (VV, XV, PV) => {
+             let {
+               replayer: tV
+             } = PV;
+             this.record(VV), XV && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(tV)
+             })))
+           }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L452-L456` → after: `L908-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L908-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L908-L947) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L452-L456)

```diff
-         return ZF(FF[jF])
-       },
-       set: (FF, jF, pF) => (FF[jF] = pF, !0),
-       has: (FF, jF) => FF instanceof IDBTransaction && ("done" === jF || "store" === jF) || jF in FF
-     };
+       }
+       settle(VV) {
+         const XV = VV.iframe.contentDocument;
+         if (null === XV || void 0 === XV || !XV.documentElement.classList.contains("rrweb-paused")) return;
+         const PV = VV.getMetaData().startTime + VV.getCurrentTime();
+         ! function(VV, XV, PV, tV) {
+           for (const pV of VV) {
+             const VV = pV.effect,
+               fV = PV.get(XV.getId(VV.target)),
+               IV = void 0 === fV ? 1 / 0 : tV - fV,
+               SV = Math.min(Math.max(IV, Number(pV.currentTime)), Number(VV.getComputedTiming().endTime));
+             Number.isFinite(SV) && (pV.currentTime = SV)
+           }
+         }(XV.getAnimations(), VV.getMirror(), this.addedAt, PV)
+       }
+       record(VV) {
+ ... (24 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L458-L468` → after: `L949-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L949-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L949-L960) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L458-L468)

```diff
-     function lF(FF) {
-       return FF !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (tF || (tF = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FF) ? function() {
-         for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
-         return FF.apply(yF(this), pF), ZF(KF.get(this))
-       } : function() {
-         for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
-         return ZF(FF.apply(yF(this), pF))
-       } : function(jF) {
-         for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
-         const vF = FF.call(yF(this), jF, ...HF);
-         return CF.set(vF, jF.sort ? jF.sort() : [jF]), ZF(vF)
+     function sX(VV, XV) {
+       let {
+         hosts: PV
+       } = XV, tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const pV = VV.trim();
+       if (/[\\\u0000-\u001f]/.test(pV)) return !1;
+       if (!wX.test(pV)) return !0;
+       let fV;
+       try {
+         fV = new URL(pV.startsWith("//") ? `https:${pV}` : pV)
+       } catch {
+         return !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L473-L489` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L975) · [Before (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L473-L489)

```diff
-       return "function" === typeof FF ? lF(FF) : (FF instanceof IDBTransaction && function(FF) {
-         if (zF.has(FF)) return;
-         const jF = new Promise(((jF, pF) => {
-           const HF = () => {
-               FF.removeEventListener("complete", oF), FF.removeEventListener("error", vF), FF.removeEventListener("abort", vF)
-             },
-             oF = () => {
-               jF(), HF()
-             },
-             vF = () => {
-               pF(FF.error || new DOMException("AbortError", "AbortError")), HF()
-             };
-           FF.addEventListener("complete", oF), FF.addEventListener("error", vF), FF.addEventListener("abort", vF)
-         }));
-         zF.set(FF, jF)
-       }(FF), jF = FF, (WF || (WF = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((FF => jF instanceof FF)) ? new Proxy(FF, iF) : FF);
- ... (1 more removed lines; see GitHub link above)
+       return TX.test(VV.replace(bX, '""'))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L493-L517` → after: `L979-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L979-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L979-L992) · [Before (L493-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L493-L517)

```diff
-       if (FF instanceof IDBRequest) return function(FF) {
-         const jF = new Promise(((jF, pF) => {
-           const HF = () => {
-               FF.removeEventListener("success", oF), FF.removeEventListener("error", vF)
-             },
-             oF = () => {
-               jF(ZF(FF.result)), HF()
-             },
-             vF = () => {
-               pF(FF.error), HF()
-             };
-           FF.addEventListener("success", oF), FF.addEventListener("error", vF)
-         }));
-         return jF.then((jF => {
-           jF instanceof IDBCursor && KF.set(jF, FF)
-         })).catch((() => {})), gF.set(jF, FF), jF
- ... (9 more removed lines; see GitHub link above)
+       let XV = "between";
+       for (let PV = 0; PV < VV.length; PV++) {
+         const tV = VV[PV];
+         if ("/" === tV && "*" === VV[PV + 1]) {
+           if (PV = VV.indexOf("*/", PV + 2), -1 === PV) return "open";
+           PV++, XV = "between"
+         } else if ('"' === tV || "'" === tV) {
+           for (PV++; PV < VV.length && VV[PV] !== tV && !/[\n\r\f]/.test(VV[PV]); PV++) "\\" === VV[PV] && PV++;
+           if (PV >= VV.length) return "open";
+           XV = "token"
+         } else "\\" === tV ? (PV++, XV = "token") : ";" === tV || "{" === tV || "}" === tV ? XV = "between" : /\s/.test(tV) || (XV = "token")
+       }
+       return XV
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L520-L532` → after: `L995-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L995-L1001) · [Before (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L520-L532)

```diff
-       if (!(FF instanceof IDBDatabase) || jF in FF || "string" !== typeof jF) return;
-       if (DF.get(jF)) return DF.get(jF);
-       const pF = jF.replace(/FromIndex$/, ""),
-         HF = jF !== pF,
-         oF = RF.includes(pF);
-       if (!(pF in (HF ? IDBIndex : IDBObjectStore).prototype) || !oF && !JF.includes(pF)) return;
-       const vF = async function(FF) {
-         const jF = this.transaction(FF, oF ? "readwrite" : "readonly");
-         let vF = jF.store;
-         for (var WF = arguments.length, tF = new Array(WF > 1 ? WF - 1 : 0), KF = 1; KF < WF; KF++) tF[KF - 1] = arguments[KF];
-         return HF && (vF = vF.index(tF.shift())), (await Promise.all([vF[pF](...tF), oF && jF.done]))[0]
-       };
-       return DF.set(jF, vF), vF
+       const PV = YX(VV, XV);
+       if (UX(PV) || "open" === CX(PV)) return "";
+       if (!PV.includes("\\")) return PV;
+       const tV = function(VV) {
+         return VV.replace(LX, ((VV, XV, PV) => void 0 !== XV ? String.fromCodePoint(Math.min(parseInt(XV, 16), 1114111)) : null !== PV && void 0 !== PV ? PV : ""))
+       }(PV);
+       return YX(tV, XV) !== tV || UX(tV) ? "" : PV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L616-L619` → after: `L1005-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1005-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1005-L1022) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L616-L619)

```diff
-       try {
-         FF.container.uB(jF)
-       } catch (pF) {
-         XF.debug(`Component ${jF.name} failed to register with FirebaseApp ${FF.name}`, pF)
+       const PV = kX.test(VV) ? lX(VV, XV) : VV;
+       return PV.split("/* rr_split */").every((VV => "between" === CX(VV))) ? PV : ""
+     }
+ 
+     function OX(VV, XV, PV) {
+       if ("string" === typeof XV) {
+         const tV = VV.toLowerCase();
+         if (cX.has(tV)) return null;
+         if (jX.has(tV)) return function(VV, XV) {
+           return VV.split(",").every((VV => {
+             const PV = VV.trim().split(/\s+/)[0];
+             return void 0 === PV || "" === PV || sX(PV, XV)
+           }))
+         }(XV, PV) ? XV : null;
+         if (ZX.has(tV)) {
+           return XV.split(";").every((VV => sX(VV, PV))) ? OX("", XV, PV) : null
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L624` → after: `L1043-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1043-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1043-L1054) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L624)

```diff
-       FF.container.addOrOverwriteComponent(jF)
+       const PV = (VV, tV) => {
+         if (null === VV || "object" !== typeof VV) return;
+         const pV = VV;
+         if (XV(pV, tV), Array.isArray(pV.childNodes))
+           for (const XV of pV.childNodes) PV(XV, pV.id)
+       };
+       for (const tV of VV) {
+         const VV = tV.data;
+         if (tV.type === zV.b.FullSnapshot) PV(null === VV || void 0 === VV ? void 0 : VV.node, null);
+         else if (tV.type === zV.b.IncrementalSnapshot && Array.isArray(null === VV || void 0 === VV ? void 0 : VV.adds))
+           for (const XV of VV.adds) PV(null === XV || void 0 === XV ? void 0 : XV.node, null === XV || void 0 === XV ? void 0 : XV.parentId)
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L628-L632` → after: `L1058-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1058-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1058-L1076) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L628-L632)

```diff
-       const jF = FF.name;
-       if (jj.has(jF)) return XF.debug(`There were multiple attempts to register component ${jF}.`), !1;
-       jj.set(jF, FF);
-       for (const pF of Fj.values()) pj(pF, FF);
-       return !0
+       const XV = new Set,
+         PV = [];
+       FX(VV, ((VV, tV) => {
+         let {
+           id: pV,
+           tagName: fV
+         } = VV;
+         "number" === typeof pV && ("string" === typeof fV && "style" === fV.toLowerCase() && XV.add(pV), PV.push({
+           id: pV,
+           parentId: tV
+         }))
+       }));
+       const tV = new Set;
+       for (const {
+           id: pV,
+           parentId: fV
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L635-L639` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1105-L1109) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L635-L639)

```diff
-     function vj(FF, jF) {
-       const pF = FF.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return pF && pF.triggerHeartbeat(), FF.container.getProvider(jF)
+     function DX(VV) {
+       const XV = VV.attributes,
+         PV = null === XV || void 0 === XV ? void 0 : XV.rel,
+         tV = null === XV || void 0 === XV ? void 0 : XV.href;
+       return "link" === VV.tagName && "string" === typeof PV && PV.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof tV ? tV : null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L642-L644` → after: `L1112-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1112-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1112-L1129) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L642-L644)

```diff
-     function Wj(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PF;
-       vj(FF, jF).clearInstance(pF)
+     function BX(VV) {
+       const XV = new Map;
+       FX(VV, (VV => {
+         const PV = DX(VV);
+         null !== PV && XV.set(VV.id, PV)
+       }));
+       const PV = new Map;
+       for (const pV of VV) {
+         const VV = pV.data;
+         if (pV.type === zV.b.IncrementalSnapshot && (null === VV || void 0 === VV ? void 0 : VV.source) === zV.c.Mutation)
+           for (const pV of null !== (tV = VV.attributes) && void 0 !== tV ? tV : []) {
+             var tV;
+             const VV = pV.attributes._cssText,
+               fV = XV.get(pV.id);
+             "string" !== typeof VV || void 0 === fV || PV.has(fV) || PV.set(fV, VV)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L647-L648` → after: `L1132-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1132-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1132-L1181) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L647-L648)

```diff
-     function tj() {
-       jj.clear()
+     function QX(VV, XV, PV) {
+       var tV;
+       if ("string" === typeof VV) {
+         if (!XV) return VV;
+         const tV = function(VV) {
+           return VV.replace(uX, "$1-webkit-mask-clip: $3; $2")
+         }(VV);
+         return null === PV.pointer ? tV : function(VV, XV) {
+           return VV.replace(iX, (VV => VV.replace(zX, ((VV, PV, tV) => {
+             const pV = PV.toLowerCase(),
+               fV = rX[XV][pV];
+             if (void 0 === tV) return "none" === fV ? aX : dX;
+             const IV = tV.toLowerCase();
+             return WX[pV].includes(IV) ? IV === fV ? dX : aX : VV
+           }))))
+         }(tV, PV.pointer)
+ ... (34 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L650-L663` → after: `L1183-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1183-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1183-L1185) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L650-L663)

```diff
-     const Kj = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       zj = new vF.e("app", "Firebase", Kj);
+     const oX = "brv-styles",
+       hX = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       qX = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L665-L666` → after: `L1187-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1187-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1187-L1245) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L665-L666)

```diff
-       constructor(FF, jF, pF) {
-         this._isDeleted = !1, this._options = Object.assign({}, FF), this._config = Object.assign({}, jF), this._name = jF.name, this._automaticDataCollectionEnabled = jF.automaticDataCollectionEnabled, this._container = pF, this.container.uB(new HF.h("app", (() => this), "PUBLIC … [truncated]
+       static create(VV, XV, PV, tV, pV, fV, IV, SV) {
+         if (!XV.some((VV => VV.type === zV.b.FullSnapshot))) return null;
+         const gV = function(VV, XV) {
+           const PV = {
+             sheets: BX(VV),
+             styleTextIds: KX(VV),
+             pointer: XV
+           };
+           return VV.map((VV => {
+             if (VV.type !== zV.b.FullSnapshot && VV.type !== zV.b.IncrementalSnapshot) return VV;
+             const XV = QX(VV.data, !1, PV);
+             return XV === VV.data ? VV : {
+               ...VV,
+               data: XV
+             }
+           }))
+ ... (43 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L668-L669` → after: `L1247-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1247-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1247-L1253) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       setSpeed(VV) {
+         this.replayer.setConfig({
+           speed: VV
+         })
+       }
+       invalidateCanvasRect() {
+         this.lastCanvasRectMs = -1 / 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L671-L672` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1255-L1256) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(FF) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = FF
+       destroy() {
+         this.replayer.destroy()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L674-L675` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1258-L1259) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       domOffsetAt(VV) {
+         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(VV)) - this.firstDomMs)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L677-L678` → after: `L1261-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1261-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1261-L1263) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       checkDrift(VV) {
+         const XV = this.domOffsetAt(VV);
+         XV >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - XV) > 400 && this.replayer.play(XV)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L680-L681` → after: `L1265-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1265-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1265-L1275) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       placeVideoOverCanvas() {
+         const VV = this.replayer.iframe.contentDocument,
+           XV = null === VV ? null : function(VV, XV) {
+             for (const PV of XV) {
+               const XV = VV.querySelector(PV);
+               if (null !== XV) return XV
+             }
+             return null
+           }(VV, this.canvasSelectors),
+           PV = this.videoLayer.element;
+         null !== XV ? (PV.previousSibling !== XV && XV.after(PV), PV.style.display = "", PV.style.left = `${XV.offsetLeft}px`, PV.style.top = `${XV.offsetTop}px`, PV.style.width = `${XV.offsetWidth}px`, PV.style.height = `${XV.offsetHeight}px`) : PV.style.display = "none"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L683-L684` → after: `L1277-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1277-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1277-L1286) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L683-L684)

```diff
-       get container() {
-         return this._container
+     }
+     const JX = {
+       width: 1280,
+       height: 720
+     };
+     class NX {
+       constructor(VV, XV) {
+         this.root = VV, this.onViewportChanged = XV, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", VV.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(VV)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L686-L687` → after: `L1288-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1288-L1290) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       setViewport(VV) {
+         var XV;
+         null === VV || VV.width <= 0 || VV.height <= 0 || VV.width === (null === (XV = this.viewport) || void 0 === XV ? void 0 : XV.width) && VV.height === this.viewport.height || (this.viewport = VV, this.element.style.width = `${VV.width}px`, this.element.style.height = `${VV. … [truncated]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L689-L690` → after: `L1292-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1292-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1292-L1293) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L689-L690)

```diff
-       set isDeleted(FF) {
-         this._isDeleted = FF
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L692-L695` → after: `L1295-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1295-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1295-L1302) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw zj.create("app-deleted", {
-           appName: this._name
-         })
+       fit() {
+         var VV;
+         const XV = null !== (VV = this.viewport) && void 0 !== VV ? VV : JX,
+           PV = this.root.getBoundingClientRect(),
+           tV = Math.min(PV.width / XV.width, PV.height / XV.height),
+           pV = (PV.width - XV.width * tV) / 2,
+           fV = (PV.height - XV.height * tV) / 2;
+         this.element.style.transform = `translate(${pV}px, ${fV}px) scale(${tV})`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L698-L706` → after: `L1305-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1305-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1305-L1323) · [Before (L698-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L698-L706)

```diff
-     const qj = "9.23.0";
- 
-     function gj(FF) {
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         pF = FF;
-       if ("object" !== typeof jF) {
-         jF = {
-           name: jF
-         }
+     class RX {
+       constructor(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xV;
+         this.urls = void 0, this.urls = new mV(VV, "video URLs", XV, PV)
+       }
+       reset(VV) {
+         this.urls.reset(VV.flatMap((VV => {
+           var XV;
+           return null !== (XV = function(VV) {
+             return "url" in VV ? null === VV.url ? null : {
+               sequence: VV.sequence,
+               url: VV.url
+             } : void 0 === VV.partUrls ? null : {
+               sequence: VV.sequence,
+               partUrls: VV.partUrls
+ ... (3 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L708-L722` → after: `L1325-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1325-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1325-L1334) · [Before (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L708-L722)

```diff
-       const oF = Object.assign({
-           name: PF,
-           automaticDataCollectionEnabled: !1
-         }, jF),
-         WF = oF.name;
-       if ("string" !== typeof WF || !WF) throw zj.create("bad-app-name", {
-         appName: String(WF)
-       });
-       if (pF || (pF = (0, vF.C)()), !pF) throw zj.create("no-options");
-       const tF = Fj.get(WF);
-       if (tF) {
-         if ((0, vF.w)(pF, tF.options) && (0, vF.w)(oF, tF.config)) return tF;
-         throw zj.create("duplicate-app", {
-           appName: WF
-         })
+       get(VV) {
+         return this.urls.get(VV)
+       }
+       update(VV, XV, PV) {
+         this.urls.request(function(VV, XV, PV, tV) {
+           return VV.filter((VV => VV.endMs > XV && VV.startMs < XV + PV && tV(VV.sequence))).map((VV => VV.sequence))
+         }(VV, XV, 12e4 * Math.max(1, PV), (VV => this.urls.needs(VV))))
+       }
+       destroy() {
+         this.urls.destroy()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L729-L737` → after: `L1337-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1337-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1337-L1353) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L729-L737)

```diff
- 
-     function ij() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF;
-       const jF = Fj.get(FF);
-       if (!jF && FF === PF && (0, vF.C)()) return gj();
-       if (!jF) throw zj.create("no-app", {
-         appName: FF
-       });
-       return jF
+     async function MX(VV, XV, PV) {
+       const tV = [];
+       let pV = VV.length,
+         fV = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, VV.length)
+       }, (() => (async () => {
+         for (; fV < pV;) {
+           const SV = fV++;
+           try {
+             tV[SV] = await XV(VV[SV], PV)
+           } catch (IV) {
+             if (PV.aborted) throw IV;
+             console.warn(`Replay video part ${SV} failed to load; playing the parts before it.`, IV), pV = Math.min(pV, SV)
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L740-L741` → after: `L1356-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1356-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1356-L1381) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L740-L741)

```diff
-     function lj() {
-       return Array.from(Fj.values())
+     function AX(VV) {
+       const XV = [];
+       let PV = 0;
+       for (const ZV of VV) XV.push(PV), PV += ZV.byteLength;
+       let tV = 0;
+       const pV = PV => {
+           for (; XV[tV] > PV;) tV--;
+           for (; tV + 1 < XV.length && XV[tV + 1] <= PV;) tV++;
+           return VV[tV][PV - XV[tV]]
+         },
+         fV = VV => pV(VV) * 2 ** 24 + 65536 * pV(VV + 1) + 256 * pV(VV + 2) + pV(VV + 3);
+       let IV = 0,
+         SV = !1,
+         gV = !1,
+         jV = 0;
+       for (; IV + 8 <= PV;) {
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L743-L745` → after: `L1383-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1383-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1383-L1388) · [Before (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L743-L745)

```diff
-     async function sj(FF) {
-       const jF = FF.name;
-       Fj.has(jF) && (Fj.delete(jF), await Promise.all(FF.container.getProviders().map((FF => FF.delete()))), FF.isDeleted = !0)
+     async function yX(VV, XV) {
+       const PV = await fetch(VV, {
+         signal: XV
+       });
+       if (!PV.ok) throw new Error(`HTTP ${PV.status}`);
+       return PV.arrayBuffer()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L747-L761` → after: `L1390-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1390-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1390-L1422) · [Before (L747-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L747-L761)

```diff
- 
-     function Zj(FF, jF, pF) {
-       var oF;
-       let vF = null !== (oF = NF[FF]) && void 0 !== oF ? oF : FF;
-       pF && (vF += `-${pF}`);
-       const WF = vF.match(/\s|\//),
-         tF = jF.match(/\s|\//);
-       if (WF || tF) {
-         const FF = [`Unable to register library "${vF}" with version "${jF}":`];
-         return WF && FF.push(`library name "${vF}" contains illegal characters (whitespace or "/")`), WF && tF && FF.push("and"), tF && FF.push(`version name "${jF}" contains illegal characters (whitespace or "/")`), void XF.warn(FF.join(" "))
-       }
-       oj(new HF.h(`${vF}-version`, (() => ({
-         library: vF,
-         version: jF
-       })), "VERSION"))
+     class xX {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yX,
+           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         this.fetchPart = VV, this.yc = XV, this.blobs = new Map
+       }
+       get(VV, XV) {
+         const PV = HX(VV, XV),
+           tV = this.blobs.get(PV);
+         return void 0 === tV ? null : (this.remember(PV, tV), tV)
+       }
+       async load(VV, XV, PV) {
+         const tV = await MX(XV, this.fetchPart, PV),
+           pV = function(VV) {
+             const XV = VV.map((VV => new Uint8Array(VV))),
+               PV = AX(XV);
+ ... (17 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L765-L766` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1426) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L765-L766)

```diff
-       if (null !== FF && "function" !== typeof FF) throw zj.create("invalid-log-argument");
-       (0, oF.j)(FF, jF)
+       return `${VV}/${XV}`
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L770` → after: `L1430-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1430-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1430-L1439) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L770)

```diff
-       (0, oF.h)(FF)
+       const XV = function(VV) {
+         return VV.map(((XV, PV) => {
+           const tV = VV[PV + 1];
+           return void 0 === tV ? XV.endMs : Math.min(XV.endMs, tV.startMs)
+         }))
+       }(VV);
+       return VV.map(((VV, PV) => ({
+         ...VV,
+         endMs: XV[PV]
+       }))).filter((VV => VV.endMs > VV.startMs))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L775-L806` → after: `L1442-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1442-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1442-L1448) · [Before (L775-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L775-L806)

```diff
-     function hj() {
-       return Dj || (Dj = function(FF, jF) {
-         let {
-           blocked: pF,
-           upgrade: HF,
-           blocking: oF,
-           terminated: vF
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const WF = indexedDB.open(FF, jF),
-           tF = ZF(WF);
-         return HF && WF.addEventListener("upgradeneeded", (FF => {
-           HF(ZF(WF.result), FF.oldVersion, FF.newVersion, ZF(WF.transaction), FF)
-         })), pF && WF.addEventListener("blocked", (FF => pF(FF.oldVersion, FF.newVersion, FF))), tF.then((FF => {
-           vF && FF.addEventListener("close", (() => vF())), oF && FF.addEventListener("versionchange", (FF => oF(FF.oldVersion, FF.newVersion, FF)))
-         })).catch((() => {})), tF
-       }("firebase-heartbeat-database", 1, {
- ... (16 more removed lines; see GitHub link above)
+     function VP(VV, XV) {
+       let PV = 0,
+         tV = VV.length - 1;
+       for (; PV <= tV;) {
+         const pV = PV + tV >> 1,
+           fV = VV[pV];
+         if (XV < fV.startMs) tV = pV - 1;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L808-L811` → after: `L1450-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1450-L1451) · [Before (L808-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L808-L811)

```diff
-           const FF = zj.create("idb-set", {
-             originalErrorMessage: null === pF || void 0 === pF ? void 0 : pF.message
-           });
-           XF.warn(FF.message)
+           if (!(XV >= fV.endMs)) return fV;
+           PV = pV + 1
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L816-L872` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1457-L1458) · [Before (L816-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L816-L872)

```diff
-     function Oj(FF) {
-       return `${FF.name}!${FF.options.appId}`
-     }
-     class Yj {
-       constructor(FF) {
-         this.container = FF, this._heartbeatsCache = null;
-         const jF = this.container.getProvider("app").getImmediate();
-         this.Es = new Qj(jF), this._heartbeatsCachePromise = this.Es.read().then((FF => (this._heartbeatsCache = FF, FF)))
-       }
-       async triggerHeartbeat() {
-         const FF = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           jF = Xj();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== jF && !this._heartbeatsCache.heartbeats.some((FF => FF.date === jF))) return this._heartbeatsCache.heartbeats.push({
-           date: jF,
-           agent: FF
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((FF => {
- ... (41 more removed lines; see GitHub link above)
+     function XP(VV, XV) {
+       return (XV - VV.startMs) / 1e3
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L875-L927` → after: `L1461-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1461-L1462) · [Before (L875-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L875-L927)

```diff
-     function Xj() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class Qj {
-       constructor(FF) {
-         this.app = FF, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, vF.T)() && (0, vF.fb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(FF) {
-             try {
-               const jF = await hj();
-               return await jF.transaction(Rj).objectStore(Rj).get(Oj(FF))
- ... (37 more removed lines; see GitHub link above)
+     function PP(VV) {
+       return Math.max(.4, .1 * VV)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L931-L944` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1466-L1467) · [Before (L931-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L931-L944)

```diff
-       return (0, vF.m)(JSON.stringify({
-         version: 2,
-         heartbeats: FF
-       })).length
-     }
-     var Ij;
-     Ij = "", oj(new HF.h("platform-logger", (FF => new bF(FF)), "PRIVATE")), oj(new HF.h("heartbeat", (FF => new Yj(FF)), "PRIVATE")), Zj(OF, YF, Ij), Zj(OF, YF, "esm2017"), Zj("fire-js", "")
-   },
-   43288: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => tF,
-       h: () => oF
-     });
-     var HF = pF(43296);
+       return Math.max(.0625, Math.min(16, VV))
+     }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L946-L956` → after: `L1469-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1469-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1469-L1489) · [Before (L946-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L946-L956)

```diff
-       constructor(FF, jF, pF) {
-         this.name = FF, this.instanceFactory = jF, this.type = pF, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(FF) {
-         return this.instantiationMode = FF, this
-       }
-       setMultipleInstances(FF) {
-         return this.multipleInstances = FF, this
-       }
-       setServiceProps(FF) {
-         return this.serviceProps = FF, this
+       constructor(VV, XV, PV, tV, pV, fV, IV) {
+         this.still = XV, this.clock = PV, this.frameDurationS = tV, this.wallNowMs = pV, this.onLoadFailed = IV, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new xX, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = mX(VV), this.segmentUrls = new RX(fV), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(VV) {
+         var XV, PV;
+ ... (5 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L958-L959` → after: `L1491-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1491-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1491-L1493) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L958-L959)

```diff
-       setInstanceCreatedCallback(FF) {
-         return this.onInstanceCreated = FF, this
+       failedAt(VV) {
+         const XV = VP(this.segments, VV);
+         return null !== XV && this.failed.has(XV.sequence)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L961-L965` → after: `L1495-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1495-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1495-L1497) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L961-L965)

```diff
-     }
-     const vF = "[DEFAULT]";
-     class WF {
-       constructor(FF, jF) {
-         this.name = FF, this.container = jF, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       replaceSegments(VV, XV) {
+         for (const PV of this.slots.values()) this.release(PV);
+         this.slots.clear(), this.failed.clear(), this.segments = mX(VV), this.segmentUrls.reset(this.segments), this.still = XV
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L967-L976` → after: `L1499-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1499-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1499-L1518) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L967-L976)

```diff
-       get(FF) {
-         const jF = this.normalizeInstanceIdentifier(FF);
-         if (!this.instancesDeferred.has(jF)) {
-           const FF = new HF.c;
-           if (this.instancesDeferred.set(jF, FF), this.isInitialized(jF) || this.shouldAutoInitialize()) try {
-             const pF = this.getOrInitializeService({
-               instanceIdentifier: jF
-             });
-             pF && FF.resolve(pF)
-           } catch (pF) {}
+       update(VV) {
+         var XV, PV;
+         this.segmentUrls.update(this.segments, VV, this.clock.speed);
+         const tV = VP(this.segments, VV),
+           pV = function(VV, XV) {
+             const PV = VV.find((VV => VV.startMs > XV));
+             return void 0 === PV ? null : PV.startMs - XV <= ("parts" in PV ? 15e3 : 8e3) ? PV : null
+           }(this.segments, VV);
+         this.evictExcept([tV, pV, null !== (XV = null === (PV = this.shown) || void 0 === PV ? void 0 : PV.segment) && void 0 !== XV ? XV : null]), null !== pV && this.getSlot(pV), this.showStill(null === tV ? function(VV, XV, PV) {
+           if (null === XV) return null;
+           const tV = VV.at(-1);
+           return void 0 === tV ? PV >= XV.atMs - 1e4 ? XV : null : PV >= tV.endMs && Math.abs(XV.atMs - tV.endMs) <= 1e4 ? XV : null
+         }(this.segments, this.still, VV) : null);
+         const fV = null === tV ? null : this.getSlot(tV);
+         if (null !== fV) {
+           this.sync(fV, XP(fV.segment, VV)), fV.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !fV.video.seeking && this.show(fV);
+ ... (4 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L980-L994` → after: `L1521-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1521-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1521-L1534) · [Before (L980-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L980-L994)

```diff
-       getImmediate(FF) {
-         var jF;
-         const pF = this.normalizeInstanceIdentifier(null === FF || void 0 === FF ? void 0 : FF.identifier),
-           HF = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.optional) && void 0 !== jF && jF;
-         if (!this.isInitialized(pF) && !this.shouldAutoInitialize()) {
-           if (HF) return null;
-           throw Error(`Service ${this.name} is not available`)
-         }
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: pF
-           })
-         } catch (oF) {
-           if (HF) return null;
-           throw oF
+       getSyncStats() {
+         const {
+           frames: VV,
+           sumAbsDriftMs: XV,
+           maxAbsDriftMs: PV,
+           withinOneFrame: tV,
+           seeks: pV
+         } = this.stats;
+         return {
+           frames: VV,
+           meanAbsDriftMs: 0 === VV ? 0 : XV / VV,
+           maxAbsDriftMs: PV,
+           withinOneFrame: 0 === VV ? 1 : tV / VV,
+           seeks: pV
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L997-L1019` → after: `L1537-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1537-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1537-L1543) · [Before (L997-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L997-L1019)

```diff
-       getComponent() {
-         return this.component
-       }
-       setComponent(FF) {
-         if (FF.name !== this.name) throw Error(`Mismatching Component ${FF.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = FF, this.shouldAutoInitialize()) {
-           if (function(FF) {
-               return "EAGER" === FF.instantiationMode
-             }(FF)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: vF
-             })
-           } catch (jF) {}
-           for (const [FF, pF] of this.instancesDeferred.entries()) {
-             const HF = this.normalizeInstanceIdentifier(FF);
- ... (7 more removed lines; see GitHub link above)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1022-L1031` → after: `L1546-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1546-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1546-L1547) · [Before (L1022-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1022-L1031)

```diff
-       clearInstance() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vF;
-         this.instancesDeferred.delete(FF), this.instancesOptions.delete(FF), this.instances.delete(FF)
-       }
-       async delete() {
-         const FF = Array.from(this.instances.values());
-         await Promise.all([...FF.filter((FF => "INTERNAL" in FF)).map((FF => FF.INTERNAL.delete())), ...FF.filter((FF => "_delete" in FF)).map((FF => FF._delete()))])
-       }
-       isComponentSet() {
-         return null != this.component
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1033-L1035` → after: `L1549-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1549-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1549-L1551) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1033-L1035)

```diff
-       isInitialized() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vF;
-         return this.instances.has(FF)
+       destroy() {
+         for (const VV of this.slots.values()) this.release(VV);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1037-L1042` → after: `L1553-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1553-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1553-L1557) · [Before (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1037-L1042)

```diff
-       getOptions() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vF;
-         return this.instancesOptions.get(FF) || {}
-       }
-       initialize() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       sync(VV, XV) {
+         const {
+           video: PV
+         } = VV;
+         if (PV.seeking) return;
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1044-L1050` → after: `L1559-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1559-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1559-L1594) · [Before (L1044-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1044-L1050)

```diff
-           options: jF = {}
-         } = FF, pF = this.normalizeInstanceIdentifier(FF.instanceIdentifier);
-         if (this.isInitialized(pF)) throw Error(`${this.name}(${pF}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const HF = this.getOrInitializeService({
-           instanceIdentifier: pF,
-           options: jF
+           playing: tV,
+           speed: pV
+         } = this.clock, fV = tV && pV < 16, IV = function(VV) {
+           let {
+             targetS: XV,
+             currentS: PV,
+             playing: tV,
+             speed: pV,
+             frameDurationS: fV
+           } = VV;
+           const IV = PV - XV;
+           if (!tV) return Math.abs(IV) > fV / 2 ? {
+             kind: "seek",
+             mediaTimeS: XV
+           } : {
+             kind: "none"
+ ... (20 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1052-L1055` → after: `L1596-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1596-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1596-L1637) · [Before (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1052-L1055)

```diff
-         for (const [oF, vF] of this.instancesDeferred.entries()) {
-           pF === this.normalizeInstanceIdentifier(oF) && vF.resolve(HF)
-         }
-         return HF
+         if ("seek" === IV.kind) {
+           const XV = this.seekLatencyS * pV,
+             SV = tV ? fV ? Math.min(XV, PP(pV) / 2) : XV : 0;
+           VV.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, fV && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), PV.currentTime = Math.max(0, IV.mediaTimeS + SV)
+         } else "rate" === IV.kind && Math.abs(PV.playbackRate - IV.playbackRate) > .001 && (PV.playbackRate = IV.playbackRate);
+         fV && PV.paused && PV.currentTime < PV.duration ? (PV.playbackRate = tP(pV), PV.play().catch((VV => {
+           console.warn("Replay video refused to play.", VV)
+         }))) : fV || PV.paused || PV.pause()
+       }
+       getSlot(VV) {
+         const XV = this.slots.get(VV.sequence);
+         if (void 0 !== XV) return XV;
+         const PV = "parts" in VV ? this.blobs.get(VV.sequence, VV.parts) : null,
+           tV = null === PV ? this.segmentUrls.get(VV.sequence) : null;
+         if ("pending" === tV) return null;
+         if ("failed" === tV) return this.failed.has(VV.sequence) || (console.error(`Replay video segment ${VV.sequence} has no URLs to load.`), this.markFailed(VV)), null;
+ ... (26 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1057-L1065` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1639-L1640) · [Before (L1057-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1057-L1065)

```diff
-       xq(FF, jF) {
-         var pF;
-         const HF = this.normalizeInstanceIdentifier(jF),
-           oF = null !== (pF = this.onInitCallbacks.get(HF)) && void 0 !== pF ? pF : new Set;
-         oF.add(FF), this.onInitCallbacks.set(HF, oF);
-         const vF = this.instances.get(HF);
-         return vF && FF(vF, HF), () => {
-           oF.delete(FF)
-         }
+       playBlob(VV, XV) {
+         VV.objectUrl = URL.createObjectURL(XV), VV.video.src = VV.objectUrl
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1067-L1072` → after: `L1642-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1642-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1642-L1643) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(FF, jF) {
-         const pF = this.onInitCallbacks.get(jF);
-         if (pF)
-           for (const oF of pF) try {
-             oF(FF, jF)
-           } catch (HF) {}
+       markFailed(VV) {
+         this.failed.add(VV.sequence), this.onLoadFailed()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1074-L1084` → after: `L1645-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1645-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1645-L1651) · [Before (L1074-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1074-L1084)

```diff
-       getOrInitializeService(FF) {
-         let {
-           instanceIdentifier: jF,
-           options: pF = {}
-         } = FF, HF = this.instances.get(jF);
-         if (!HF && this.component && (HF = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (oF = jF, oF === vF ? void 0 : oF),
-             options: pF
-           }), this.instances.set(jF, HF), this.instancesOptions.set(jF, pF), this.invokeOnInitCallbacks(HF, jF), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, jF, HF)
-         } catch (WF) {}
+       showStill(VV) {
+         const XV = null !== VV && VV.url !== this.failedStillUrl ? VV : null;
+         null !== XV && this.stillImage.getAttribute("src") !== XV.url && (this.stillImage.src = XV.url);
+         const PV = null !== XV && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         PV !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", PV), this.stillShown = PV)
+       }
+       show(VV) {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1086` → after: `L1653-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1653-L1656) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1086)

```diff
-         return HF || null
+         this.shown !== VV && (null === (XV = this.shown) || void 0 === XV || XV.video.classList.remove("brv-video-shown"), null === VV || void 0 === VV || VV.video.classList.add("brv-video-shown"), this.shown = VV)
+       }
+       evictExcept(VV) {
+         for (const [XV, PV] of this.slots) VV.includes(PV.segment) || (this.release(PV), this.slots.delete(XV))
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1088-L1090` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1658-L1659) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vF;
-         return this.component ? this.component.multipleInstances ? FF : vF : FF
+       release(VV) {
+         this.shown === VV && (this.shown = null), VV.abort.abort(), VV.video.pause(), VV.video.removeAttribute("src"), VV.video.load(), VV.video.remove(), null !== VV.objectUrl && URL.revokeObjectURL(VV.objectUrl)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1092-L1093` → after: `L1661-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1661-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1661-L1685) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       watchFrames(VV) {
+         const {
+           video: XV
+         } = VV;
+         if ("function" !== typeof XV.requestVideoFrameCallback) return;
+         const PV = (tV, pV) => {
+           if (!this.slots.has(VV.segment.sequence)) return;
+           const fV = XV.ownerDocument.defaultView,
+             IV = null === fV ? 0 : fV.performance.timeOrigin - performance.timeOrigin,
+             SV = XP(VV.segment, this.clock.timeAtWall(pV.expectedDisplayTime + IV)),
+             gV = this.lastPresented,
+             jV = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== gV && gV.slot === VV && jV && this.clock.playing && pV.mediaTime > gV.mediaTimeS) {
+             const VV = Math.abs(function(VV, XV, PV) {
+               return PV < VV ? 1e3 * (PV - VV) : 1e3 * Math.max(0, PV - XV)
+             }(gV.mediaTimeS, pV.mediaTime, gV.clockMediaTimeS));
+ ... (9 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1097-L1098` → after: `L1691-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1691-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1691-L1757) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1097-L1098)

```diff
-       constructor(FF) {
-         this.name = FF, this.providers = new Map
+       constructor(VV, XV) {
+         var PV, tV, pV, fV, IV, SV, gV, jV;
+         let ZV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.rc);
+           const VV = performance.now();
+           this.applySkips();
+           const XV = this.clock.timeMs();
+           this.annotations.update(XV, this.clock.speed), this.videoLayer.update(XV), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(XV)) : this.domLayer.update(XV, this.clock.playing, VV);
+           const PV = this.getState();
+           (null === this.lastState || function(VV, XV) {
+             return Object.keys(VV).some((PV => "positionMs" === PV ? Math.floor(VV.positionMs / 1e3) !== Math.floor(XV.positionMs / 1e3) : VV[PV] !== XV[PV]))
+           }(PV, this.lastState)) && this.emitState(PV)
+         };
+         const cV = () => performance.now();
+         this.lowFps = null !== (PV = ZV.lowFps) && void 0 !== PV ? PV : 25;
+ ... (51 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1100-L1103` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1759-L1760) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1100-L1103)

```diff
-       uB(FF) {
-         const jF = this.getProvider(FF.name);
-         if (jF.isComponentSet()) throw new Error(`Component ${FF.name} has already been registered with ${this.name}`);
-         jF.setComponent(FF)
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1105-L1106` → after: `L1762-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1762-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1762-L1763) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(FF) {
-         this.getProvider(FF.name).isComponentSet() && this.providers.delete(FF.name), this.uB(FF)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1108-L1111` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1765-L1766) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1108-L1111)

```diff
-       getProvider(FF) {
-         if (this.providers.has(FF)) return this.providers.get(FF);
-         const jF = new WF(FF, this);
-         return this.providers.set(FF, jF), jF
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1113-L1114` → after: `L1768-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1768-L1769) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1116-L1156` → after: `L1771-L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1771-L1772) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1116-L1156)

```diff
-     }
-   },
-   43305: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => oF,
-       d: () => zF,
-       h: () => CF,
-       j: () => qF
-     });
-     const HF = [];
-     var oF;
-     ! function(FF) {
-       FF[FF.DEBUG = 0] = "DEBUG", FF[FF.VERBOSE = 1] = "VERBOSE", FF[FF.INFO = 2] = "INFO", FF[FF.WARN = 3] = "WARN", FF[FF.ERROR = 4] = "ERROR", FF[FF.SILENT = 5] = "SILENT"
-     }(oF || (oF = {}));
-     const vF = {
-         debug: oF.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1158-L1159` → after: `L1774-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1774-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1774-L1775) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1161-L1163` → after: `L1777-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1777-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1777-L1778) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1161-L1163)

```diff
-       set logLevel(FF) {
-         if (!(FF in oF)) throw new TypeError(`Invalid value "${FF}" assigned to \`logLevel\``);
-         this._logLevel = FF
+       seekToPosition(VV) {
+         this.seekToTime(this.timeline.toTime(VV))
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1165-L1166` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1780-L1781) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1165-L1166)

```diff
-       setLogLevel(FF) {
-         this._logLevel = "string" === typeof FF ? vF[FF] : FF
+       seekBy(VV) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + VV)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1168-L1169` → after: `L1783-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1783-L1784) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       stepFrame(VV) {
+         this.clock.pause(), this.seekBy(VV * fP * 1e3)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1171-L1173` → after: `L1786-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1786-L1788) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1171-L1173)

```diff
-       set logHandler(FF) {
-         if ("function" !== typeof FF) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = FF
+       setSpeed(VV) {
+         var XV;
+         this.clock.setSpeed(VV), null === (XV = this.domLayer) || void 0 === XV || XV.setSpeed(VV), this.emit()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1175-L1176` → after: `L1790-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1790-L1791) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       setSkipInactive(VV) {
+         this.skipInactive = VV, this.emit()
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1178-L1179` → after: `L1793-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1793-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1793-L1796) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1178-L1179)

```diff
-       set userLogHandler(FF) {
-         this._userLogHandler = FF
+       goToChapter(VV) {
+         const XV = this.clock.timeMs(),
+           PV = 1 === VV ? this.chapters.find((VV => VV.startMs > XV + 500)) : this.chapters.findLast((VV => VV.startMs < XV - 2e3));
+         void 0 !== PV && this.seekToTime(PV.startMs)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1181-L1183` → after: `L1798-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1798-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1798-L1800) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1181-L1183)

```diff
-       debug() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         this._userLogHandler && this._userLogHandler(this, oF.DEBUG, ...jF), this._logHandler(this, oF.DEBUG, ...jF)
+       destroy() {
+         var VV;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (VV = this.domLayer) || void 0 === VV || VV.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1185-L1187` → after: `L1802-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1802-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1802-L1803) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1185-L1187)

```diff
-       log() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         this._userLogHandler && this._userLogHandler(this, oF.VERBOSE, ...jF), this._logHandler(this, oF.VERBOSE, ...jF)
+       getNotice(VV) {
+         return this.annotations.isHiddenAt(VV) ? "tabHidden" : this.videoLayer.failedAt(VV) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(VV) ? "videoGap" : null : "nothingToShow"
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1189-L1191` → after: `L1805-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1805-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1805-L1820) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1189-L1191)

```diff
-       info() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         this._userLogHandler && this._userLogHandler(this, oF.INFO, ...jF), this._logHandler(this, oF.INFO, ...jF)
+       applySkips() {
+         var VV;
+         if (!this.clock.playing) return;
+         const XV = this.clock.timeMs(),
+           PV = this.timeline.nextPlayableTime(XV);
+         if (null === PV) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const tV = this.skipInactive ? this.annotations.inactiveRanges.find((VV => PV >= VV.startMs && PV < VV.endMs - 500)) : void 0,
+           pV = null !== (VV = null === tV || void 0 === tV ? void 0 : tV.endMs) && void 0 !== VV ? VV : PV;
+         pV !== XV && this.seekToTime(pV)
+       }
+       seekToTime(VV) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, VV))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+       syncDom() {
+         var VV;
+         null === (VV = this.domLayer) || void 0 === VV || VV.sync(this.clock.timeMs(), this.clock.playing)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1193-L1195` → after: `L1822-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1822-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1822-L1823) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1193-L1195)

```diff
-       warn() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         this._userLogHandler && this._userLogHandler(this, oF.WARN, ...jF), this._logHandler(this, oF.WARN, ...jF)
+       emit() {
+         this.emitState(this.getState())
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1197-L1199` → after: `L1825-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L1825-L1827) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1197-L1199)

```diff
-       error() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         this._userLogHandler && this._userLogHandler(this, oF.ERROR, ...jF), this._logHandler(this, oF.ERROR, ...jF)
+       emitState(VV) {
+         this.lastState = VV;
+         for (const XV of this.listeners) XV(VV)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1204-L1205` → after: `L2038-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2038-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L2038-L2040) · [Before (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1204-L1205)

```diff
-       HF.forEach((jF => {
-         jF.setLogLevel(FF)
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === VV ? document.exitFullscreen() : VV.requestFullscreen()).catch((VV => {
+         console.warn("Couldn't toggle fullscreen.", VV)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1209-L1222` → after: `L2044-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2044-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L2044-L2150) · [Before (L1209-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1209-L1222)

```diff
-     function qF(FF, jF) {
-       for (const pF of HF) {
-         let HF = null;
-         jF && jF.level && (HF = vF[jF.level]), pF.userLogHandler = null === FF ? null : function(jF, pF) {
-           for (var vF = arguments.length, WF = new Array(vF > 2 ? vF - 2 : 0), tF = 2; tF < vF; tF++) WF[tF - 2] = arguments[tF];
-           const KF = WF.map((FF => {
-             if (null == FF) return null;
-             if ("string" === typeof FF) return FF;
-             if ("number" === typeof FF || "boolean" === typeof FF) return FF.toString();
-             if (FF instanceof Error) return FF.message;
-             try {
-               return JSON.stringify(FF)
-             } catch (jF) {
-               return null
+     function sP(VV) {
+       let {
+         data: XV,
+         className: PV,
+         autoPlay: pV = !1,
+         options: fV,
+         labels: IV = LP,
+         onController: SV
+       } = VV;
+       const gV = (0, tV.useRef)(null),
+         jV = (0, tV.useRef)(null),
+         ZV = (0, tV.useRef)(fV);
+       ZV.current = fV;
+       const cV = (0, tV.useRef)(pV);
+       cV.current = pV;
+       const bV = (0, tV.useRef)(SV);
+ ... (91 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L1224-L1229` → after: `L2152-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L2152-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/316.js#L2152-L2359) · [Before (L1224-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/316.js#L1224-L1229)

```diff
-           })).filter((FF => FF)).join(" ");
-           pF >= (null !== HF && void 0 !== HF ? HF : jF.logLevel) && FF({
-             level: oF[pF].toLowerCase(),
-             message: KF,
-             args: WF,
-             type: jF.name
+           }(VV);
+           null !== XV && null !== kV && null !== TV && (VV.preventDefault(), function(VV, XV, PV, tV) {
+             switch (XV.type) {
+               case "togglePlay":
+                 VV.togglePlay();
+                 break;
+               case "seekBy":
+                 VV.seekBy(XV.deltaMs);
+                 break;
+               case "stepFrame":
+                 VV.stepFrame(XV.direction);
+                 break;
+               case "setSpeed":
+                 VV.setSpeed(XV.speed);
+                 break;
+               case "chapter":
+ ... (192 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L1)

```diff
- /*! For license information please see pvr3rl.317.53614930.chunk.js.LICENSE.txt */
+ /*! For license information please see e4gpbt.317.6bae8804.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L5-L18` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L5-L9) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L5-L18)

```diff
-   43308: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       getAnalytics: () => wj,
-       getGoogleAnalyticsClientId: () => kj,
-       initializeAnalytics: () => cj,
-       isSupported: () => uj,
-       logEvent: () => pp,
-       setAnalyticsCollectionEnabled: () => Fp,
-       setConsent: () => Hp,
-       setCurrentScreen: () => rj,
-       setDefaultEventParameters: () => jp,
-       setUserId: () => Pj,
-       setUserProperties: () => Nj,
-       settings: () => Gj
+   43805: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => aI,
+       c: () => iI,
+       e: () => cg
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L20-L37` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L30) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L20-L37)

```diff
-     var HF = pF(43283),
-       oF = pF(43305),
-       vF = pF(43296),
-       WF = pF(43288);
-     let tF, KF;
-     const zF = new WeakMap,
-       CF = new WeakMap,
-       qF = new WeakMap,
-       gF = new WeakMap,
-       iF = new WeakMap;
-     let lF = {
-       get(FF, jF, pF) {
-         if (FF instanceof IDBTransaction) {
-           if ("done" === jF) return CF.get(FF);
-           if ("objectStoreNames" === jF) return FF.objectStoreNames || qF.get(FF);
-           if ("store" === jF) return pF.objectStoreNames[1] ? void 0 : pF.objectStore(pF.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     var tV, pV = Object.defineProperty,
+       fV = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? pV(VV, XV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: PV
+       }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV),
+       IV = Object.defineProperty,
+       SV = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? IV(VV, XV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: PV
+       }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV),
+       gV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(gV || {});
+     const jV = {
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L39-L41` → after: `L32-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L32-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L32-L39) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L39-L41)

```diff
-       set: (FF, jF, pF) => (FF[jF] = pF, !0),
-       has: (FF, jF) => FF instanceof IDBTransaction && ("done" === jF || "store" === jF) || jF in FF
-     };
+       ZV = {
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
+       },
+       cV = {},
+       bV = {};
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L44-L53` → after: `L42-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L42-L66) · [Before (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L44-L53)

```diff
-       return FF !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (KF || (KF = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FF) ? function() {
-         for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
-         return FF.apply(JF(this), pF), yF(zF.get(this))
-       } : function() {
-         for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
-         return yF(FF.apply(JF(this), pF))
-       } : function(jF) {
-         for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
-         const vF = FF.call(JF(this), jF, ...HF);
-         return qF.set(vF, jF.sort ? jF.sort() : [jF]), yF(vF)
+       if (cV[VV]) return cV[VV];
+       const XV = globalThis[VV],
+         PV = XV.prototype,
+         tV = VV in jV ? jV[VV] : void 0,
+         pV = Boolean(tV && tV.every((VV => {
+           var XV, tV;
+           return Boolean(null == (tV = null == (XV = Object.getOwnPropertyDescriptor(PV, VV)) ? void 0 : XV.get) ? void 0 : tV.toString().includes("[native code]"))
+         }))),
+         fV = VV in ZV ? ZV[VV] : void 0,
+         IV = Boolean(fV && fV.every((VV => {
+           var XV;
+           return "function" === typeof PV[VV] && (null == (XV = PV[VV]) ? void 0 : XV.toString().includes("[native code]"))
+         })));
+       if (pV && IV && !globalThis.Zone) return cV[VV] = XV.prototype, XV.prototype;
+       try {
+         const tV = document.createElement("iframe");
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L57-L74` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L71-L77) · [Before (L57-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L57-L74)

```diff
-     function ZF(FF) {
-       return "function" === typeof FF ? sF(FF) : (FF instanceof IDBTransaction && function(FF) {
-         if (CF.has(FF)) return;
-         const jF = new Promise(((jF, pF) => {
-           const HF = () => {
-               FF.removeEventListener("complete", oF), FF.removeEventListener("error", vF), FF.removeEventListener("abort", vF)
-             },
-             oF = () => {
-               jF(), HF()
-             },
-             vF = () => {
-               pF(FF.error || new DOMException("AbortError", "AbortError")), HF()
-             };
-           FF.addEventListener("complete", oF), FF.addEventListener("error", vF), FF.addEventListener("abort", vF)
-         }));
-         CF.set(FF, jF)
- ... (2 more removed lines; see GitHub link above)
+     function TV(VV, XV, PV) {
+       var tV, pV;
+       const fV = null == (tV = LV[VV]) ? void 0 : tV[PV];
+       if (fV) return fV.call(XV);
+       const IV = kV(VV),
+         SV = null == (pV = Object.getOwnPropertyDescriptor(IV, PV)) ? void 0 : pV.get;
+       return SV ? ((LV[VV] || (LV[VV] = {}))[PV] = SV, SV.call(XV)) : XV[PV]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L77-L97` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L81-L85) · [Before (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L77-L97)

```diff
-     function yF(FF) {
-       if (FF instanceof IDBRequest) return function(FF) {
-         const jF = new Promise(((jF, pF) => {
-           const HF = () => {
-               FF.removeEventListener("success", oF), FF.removeEventListener("error", vF)
-             },
-             oF = () => {
-               jF(yF(FF.result)), HF()
-             },
-             vF = () => {
-               pF(FF.error), HF()
-             };
-           FF.addEventListener("success", oF), FF.addEventListener("error", vF)
-         }));
-         return jF.then((jF => {
-           jF instanceof IDBCursor && zF.set(jF, FF)
- ... (5 more removed lines; see GitHub link above)
+     function nV(VV, XV, PV) {
+       const tV = `${VV}.${String(PV)}`;
+       if (wV[tV]) return wV[tV].bind(XV);
+       const pV = kV(VV)[PV];
+       return "function" !== typeof pV ? XV[PV] : (wV[tV] = pV, pV.bind(XV))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L99-L136` → after: `L87-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L87-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L87-L133) · [Before (L99-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L99-L136)

```diff
-     const JF = FF => iF.get(FF);
-     const RF = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       DF = ["put", "add", "delete", "clear"],
-       hF = new Map;
- 
-     function bF(FF, jF) {
-       if (!(FF instanceof IDBDatabase) || jF in FF || "string" !== typeof jF) return;
-       if (hF.get(jF)) return hF.get(jF);
-       const pF = jF.replace(/FromIndex$/, ""),
-         HF = jF !== pF,
-         oF = DF.includes(pF);
-       if (!(pF in (HF ? IDBIndex : IDBObjectStore).prototype) || !oF && !RF.includes(pF)) return;
-       const vF = async function(FF) {
-         const jF = this.transaction(FF, oF ? "readwrite" : "readonly");
-         let vF = jF.store;
-         for (var WF = arguments.length, tF = new Array(WF > 1 ? WF - 1 : 0), KF = 1; KF < WF; KF++) tF[KF - 1] = arguments[KF];
- ... (22 more removed lines; see GitHub link above)
+     let eV = Date.now;
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (eV = () => (new Date).getTime());
+     const sV = {
+       ownerDocument: function(VV) {
+         return TV("Node", VV, "ownerDocument")
+       },
+       childNodes: function(VV) {
+         return TV("Node", VV, "childNodes")
+       },
+       parentNode: function(VV) {
+         return TV("Node", VV, "parentNode")
+       },
+       parentElement: function(VV) {
+         return TV("Node", VV, "parentElement")
+       },
+       textContent: function(VV) {
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L138` → after: `L135-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L135-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L135-L159) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L138)

```diff
-       TF = new vF.e("installations", "Installations", MF);
+       querySelectorAll: function(VV, XV) {
+         return TV("Element", VV, "querySelectorAll")(XV)
+       },
+       nowTimestamp: eV,
+       mutationObserverCtor: function() {
+         return [kV("MutationObserver").constructor, bV.MutationObserver ?? (() => {})]
+       },
+       patch: function(VV, XV, PV) {
+         try {
+           if (!(XV in VV)) return () => {};
+           const tV = VV[XV],
+             pV = PV(tV);
+           return "function" === typeof pV && (pV.prototype = pV.prototype || {}, Object.defineProperties(pV, {
+             __rrweb_original__: {
+               enumerable: !1,
+               value: tV
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L141` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L162) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L141)

```diff
-       return FF instanceof vF.f && FF.code.includes("request-failed")
+       return VV.nodeType === VV.ELEMENT_NODE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L145-L148` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L166-L167) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L145-L148)

```diff
-       let {
-         projectId: jF
-       } = FF;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${jF}/installations`
+       const XV = VV && "host" in VV && "mode" in VV && sV.host(VV) || null;
+       return Boolean(XV && "shadowRoot" in XV && sV.shadowRoot(XV) === VV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L152-L167` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L171) · [Before (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L152-L167)

```diff
-       return {
-         token: FF.token,
-         requestStatus: 2,
-         expiresIn: (jF = FF.expiresIn, Number(jF.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var jF
-     }
-     async function aF(FF, jF) {
-       const pF = (await jF.json()).error;
-       return TF.create("request-failed", {
-         requestName: FF,
-         serverCode: pF.code,
-         serverMessage: pF.message,
-         serverStatus: pF.status
-       })
+       return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L171-L178` → after: `L175-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L175-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L175-L185) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L171-L178)

```diff
-       let {
-         apiKey: jF
-       } = FF;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": jF
-       })
+       try {
+         const PV = VV.rules || VV.cssRules;
+         if (!PV) return null;
+         let tV = VV.href;
+         !tV && VV.ownerNode && (tV = VV.ownerNode.baseURI);
+         const pV = Array.from(PV, (VV => EV(VV, tV))).join("");
+         return (XV = pV).includes(" background-clip: text;") && !XV.includes(" -webkit-background-clip: text;") && (XV = XV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), XV
+       } catch (PV) {
+         return null
+       }
+       var XV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L183-L188` → after: `L267-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L267-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L267-L275) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L183-L188)

```diff
-         refreshToken: pF
-       } = jF;
-       const HF = VF(FF);
-       return HF.append("Authorization", function(FF) {
-         return `${mF} ${FF}`
-       }(pF)), HF
+         element: XV,
+         maskInputOptions: PV,
+         tagName: tV,
+         type: pV,
+         value: fV,
+         maskInputFn: IV
+       } = VV, SV = fV || "";
+       const gV = pV && rV(pV);
+       return (PV[tV.toLowerCase()] || gV && PV[gV]) && (SV = IV ? IV(SV, XV) : "*".repeat(SV.length)), SV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L190-L192` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L277-L279) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L190-L192)

```diff
-     async function dF(FF) {
-       const jF = await FF();
-       return jF.status >= 500 && jF.status < 600 ? FF() : jF
+ 
+     function rV(VV) {
+       return VV.toLowerCase()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L196-L198` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L284-L285) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L196-L198)

```diff
-       return new Promise((jF => {
-         setTimeout(jF, FF)
-       }))
+       const XV = VV.type;
+       return VV.hasAttribute("data-rr-is-password") ? "password" : XV ? rV(XV) : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L202` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L288-L289) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L202)

```diff
-     function AF() {
+     function aV(VV, XV) {
+       let PV;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L204-L211` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L291) · [Before (L204-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L204-L211)

```diff
-         const FF = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(FF), FF[0] = 112 + FF[0] % 16;
-         const jF = function(FF) {
-           const jF = (pF = FF, btoa(String.fromCharCode(...pF)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var pF;
-           return jF.substr(0, 22)
-         }(FF);
-         return BF.test(jF) ? jF : ""
+         PV = new URL(VV, XV ?? window.location.href)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L213` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L293) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L213)

```diff
-         return ""
+         return null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L218` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L325) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L218)

```diff
-       return `${FF.appName}!${FF.appId}`
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.replace(oV, "") : VV.replace(QV, "$1")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L223-L232` → after: `L329-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L329-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L329-L383) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L223-L232)

```diff
-       const pF = UF(FF);
-       SF(pF, jF),
-         function(FF, jF) {
-           const pF = cF();
-           pF && pF.postMessage({
-             key: FF,
-             fid: jF
-           });
-           uF()
-         }(pF, jF)
+       return function(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const tV = Array.from(XV.childNodes),
+           pV = [];
+         let fV = 0;
+         if (tV.length > 1 && VV && "string" === typeof VV) {
+           let XV = hV(VV, PV);
+           const IV = XV.length / VV.length;
+           for (let SV = 1; SV < tV.length; SV++)
+             if (tV[SV].textContent && "string" === typeof tV[SV].textContent) {
+               const gV = hV(tV[SV].textContent, PV),
+                 jV = 100;
+               let ZV = 3;
+               for (; ZV < gV.length && (gV[ZV].match(/[a-zA-Z0-9]/) || -1 !== gV.indexOf(gV.substring(0, ZV), 1)); ZV++);
+               for (; ZV < gV.length; ZV++) {
+                 let cV = gV.substring(0, ZV),
+ ... (39 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L236-L238` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L391) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L236-L238)

```diff
-       const pF = eF.get(FF);
-       if (pF)
-         for (const HF of pF) HF(jF)
+       return XV && "" !== XV.trim() ? VX(VV, XV) : XV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L242-L245` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L394-L395) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L242-L245)

```diff
-     function cF() {
-       return !wF && "BroadcastChannel" in self && (wF = new BroadcastChannel("[Firebase] FID Change"), wF.onmessage = FF => {
-         SF(FF.data.key, FF.data.fid)
-       }), wF
+     function mV(VV) {
+       return Boolean("svg" === VV.tagName || VV.ownerSVGElement)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L248-L249` → after: `L398-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L398-L403) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L248-L249)

```diff
-     function uF() {
-       0 === eF.size && wF && (wF.close(), wF = null)
+     function VX(VV, XV) {
+       let PV = xV.get(VV);
+       if (PV || (PV = VV.createElement("a"), xV.set(VV, PV)), XV) {
+         if (XV.startsWith("blob:") || XV.startsWith("data:")) return XV
+       } else XV = "";
+       return PV.setAttribute("href", XV), PV.href
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L254-L271` → after: `L406-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L406-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L406-L414) · [Before (L254-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L254-L271)

```diff
-     function PF() {
-       return kF || (kF = function(FF, jF) {
-         let {
-           blocked: pF,
-           upgrade: HF,
-           blocking: oF,
-           terminated: vF
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const WF = indexedDB.open(FF, jF),
-           tF = yF(WF);
-         return HF && WF.addEventListener("upgradeneeded", (FF => {
-           HF(yF(WF.result), FF.oldVersion, FF.newVersion, yF(WF.transaction))
-         })), pF && WF.addEventListener("blocked", (() => pF())), tF.then((FF => {
-           vF && FF.addEventListener("close", (() => vF())), oF && FF.addEventListener("versionchange", (() => oF()))
-         })).catch((() => {})), tF
-       }("firebase-installations-database", 1, {
- ... (2 more removed lines; see GitHub link above)
+     function XX(VV, XV, PV, tV) {
+       return tV ? "src" === PV || "href" === PV && ("use" !== XV || "#" !== tV[0]) || "xlink:href" === PV && "#" !== tV[0] || "background" === PV && ["table", "td", "th"].includes(XV) ? HV(VV, tV) : "srcset" === PV ? function(VV, XV) {
+         if ("" === XV.trim()) return XV;
+         let PV = 0;
+ 
+         function tV(VV) {
+           let tV;
+           const pV = VV.exec(XV.substring(PV));
+           return pV ? (tV = pV[0], PV += tV.length, tV) : ""
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L273-L280` → after: `L416-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L416-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L416-L443) · [Before (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L273-L280)

```diff
-       })), kF
-     }
-     async function NF(FF, jF) {
-       const pF = UF(FF),
-         HF = (await PF()).transaction(rF, "readwrite"),
-         oF = HF.objectStore(rF),
-         vF = await oF.get(pF);
-       return await oF.put(jF, pF), await HF.done, vF && vF.fid === jF.fid || GF(FF, jF.fid), jF
+         const pV = [];
+         for (; tV(yV), !(PV >= XV.length);) {
+           let fV = tV(AV);
+           if ("," === fV.slice(-1)) fV = HV(VV, fV.substring(0, fV.length - 1)), pV.push(fV);
+           else {
+             let tV = "";
+             fV = HV(VV, fV);
+             let IV = !1;
+             for (;;) {
+               const VV = XV.charAt(PV);
+               if ("" === VV) {
+                 pV.push((fV + tV).trim());
+                 break
+               }
+               if (IV) ")" === VV && (IV = !1);
+               else {
+ ... (12 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L282-L285` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L445-L447) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L282-L285)

```diff
-     async function Fj(FF) {
-       const jF = UF(FF),
-         pF = (await PF()).transaction(rF, "readwrite");
-       await pF.objectStore(rF).delete(jF), await pF.done
+ 
+     function PX(VV, XV, PV) {
+       return ["video", "audio"].includes(VV) && "autoplay" === rV(XV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L287-L293` → after: `L449-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L449-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L449-L457) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L287-L293)

```diff
-     async function jj(FF, jF) {
-       const pF = UF(FF),
-         HF = (await PF()).transaction(rF, "readwrite"),
-         oF = HF.objectStore(rF),
-         vF = await oF.get(pF),
-         WF = jF(vF);
-       return void 0 === WF ? await oF.delete(pF) : await oF.put(WF, pF), await HF.done, !WF || vF && vF.fid === WF.fid || GF(FF, WF.fid), WF
+ 
+     function tX(VV, XV, PV) {
+       if (!VV) return !1;
+       if (VV.nodeType !== VV.ELEMENT_NODE) return !!PV && tX(sV.parentNode(VV), XV, PV);
+       for (let tV = VV.classList.length; tV--;) {
+         const PV = VV.classList[tV];
+         if (XV.test(PV)) return !0
+       }
+       return !!PV && tX(sV.parentNode(VV), XV, PV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L295` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L459-L460) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L295)

```diff
-     async function pj(FF) {
+ 
+     function pX(VV, XV, PV, tV) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L297-L318` → after: `L462-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L462-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L462-L603) · [Before (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L297-L318)

```diff
-       const pF = await jj(FF.appConfig, (pF => {
-         const HF = function(FF) {
-             const jF = FF || {
-               fid: AF(),
-               registrationStatus: 0
-             };
-             return vj(jF)
-           }(pF),
-           oF = function(FF, jF) {
-             if (0 === jF.registrationStatus) {
-               if (!navigator.onLine) {
-                 return {
-                   installationEntry: jF,
-                   registrationPromise: Promise.reject(TF.create("app-offline"))
-                 }
-               }
- ... (6 more removed lines; see GitHub link above)
+       if (YV(VV)) {
+         if (pV = VV, !sV.childNodes(pV).length) return !1
+       } else {
+         if (null === sV.parentElement(VV)) return !1;
+         pV = sV.parentElement(VV)
+       }
+       try {
+         if ("string" === typeof XV) {
+           if (tV) {
+             if (pV.closest(`.${XV}`)) return !0
+           } else if (pV.classList.contains(XV)) return !0
+         } else if (tX(pV, XV, tV)) return !0;
+         if (PV)
+           if (tV) {
+             if (pV.closest(PV)) return !0
+           } else if (pV.matches(PV)) return !0
+ ... (126 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L320-L359` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L605) · [Before (L320-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L320-L359)

```diff
-                     const pF = await async function(FF, jF) {
-                       let {
-                         appConfig: pF,
-                         heartbeatServiceProvider: HF
-                       } = FF, {
-                         fid: oF
-                       } = jF;
-                       const vF = xF(pF),
-                         WF = VF(pF),
-                         tF = HF.getImmediate({
-                           optional: !0
-                         });
-                       if (tF) {
-                         const FF = await tF.getHeartbeatsHeader();
-                         FF && WF.append("x-firebase-client", FF)
-                       }
- ... (24 more removed lines; see GitHub link above)
+                     RV.width = XV.naturalWidth, RV.height = XV.naturalHeight, MV.drawImage(XV, 0, 0), nV.rr_dataURL = RV.toDataURL(jV.type, jV.quality)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L361-L364` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L607-L608) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L361-L364)

```diff
-                     throw LF(pF) && 409 === pF.customData.serverCode ? await Fj(FF.appConfig) : await NF(FF.appConfig, {
-                       fid: jF.fid,
-                       registrationStatus: 0
-                     }), pF
+                     if ("anonymous" !== XV.crossOrigin) return XV.crossOrigin = "anonymous", void(XV.complete && 0 !== XV.naturalWidth ? fV() : XV.addEventListener("load", fV));
+                     console.warn(`Cannot inline img src=${tV}! Error: ${VV}`)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L366-L369` → after: `L610-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L610-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L610-L627) · [Before (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L366-L369)

```diff
-                 }(FF, pF);
-               return {
-                 installationEntry: pF,
-                 registrationPromise: HF
+                   "anonymous" === XV.crossOrigin && (pV ? nV.crossOrigin = pV : XV.removeAttribute("crossorigin"))
+                 };
+               XV.complete && 0 !== XV.naturalWidth ? fV() : XV.addEventListener("load", fV)
+             }
+             if (["audio", "video"].includes(wV)) {
+               const XV = nV;
+               XV.rr_mediaState = VV.paused ? "paused" : "played", XV.rr_mediaCurrentTime = VV.currentTime, XV.rr_mediaPlaybackRate = VV.playbackRate, XV.rr_mediaMuted = VV.muted, XV.rr_mediaLoop = VV.loop, XV.rr_mediaVolume = VV.volume
+             }
+             kV || (VV.scrollLeft && (nV.rr_scrollLeft = VV.scrollLeft), VV.scrollTop && (nV.rr_scrollTop = VV.scrollTop));
+             if (TV) {
+               const {
+                 width: XV,
+                 height: PV
+               } = VV.getBoundingClientRect();
+               nV = {
+                 class: nV.class,
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L372-L376` → after: `L630-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L630-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L630-L643) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L372-L376)

```diff
-             return 1 === jF.registrationStatus ? {
-               installationEntry: jF,
-               registrationPromise: Hj(FF)
-             } : {
-               installationEntry: jF
+             "iframe" !== wV || bV(nV.src) || (VV.contentDocument || (nV.rr_src = nV.src), delete nV.src);
+             let sV;
+             try {
+               customElements.get(wV) && (sV = !0)
+             } catch (YV) {}
+             return {
+               type: gV.Element,
+               tagName: wV,
+               attributes: nV,
+               childNodes: [],
+               isSVG: mV(VV) || void 0,
+               needBlock: TV,
+               rootId: LV,
+               isCustom: sV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L378-L396` → after: `L645-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L645-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L645-L693) · [Before (L378-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L378-L396)

```diff
-           }(FF, HF);
-         return jF = oF.registrationPromise, oF.installationEntry
-       }));
-       return "" === pF.fid ? {
-         installationEntry: await jF
-       } : {
-         installationEntry: pF,
-         registrationPromise: jF
-       }
-     }
-     async function Hj(FF) {
-       let jF = await oj(FF.appConfig);
-       for (; 1 === jF.registrationStatus;) await nF(100), jF = await oj(FF.appConfig);
-       if (0 === jF.registrationStatus) {
-         const {
-           installationEntry: jF,
- ... (3 more removed lines; see GitHub link above)
+           }(VV, {
+             doc: PV,
+             blockClass: pV,
+             blockSelector: fV,
+             inlineStylesheet: SV,
+             maskInputOptions: jV,
+             maskInputFn: cV,
+             dataURLOptions: bV,
+             inlineImages: kV,
+             recordCanvas: LV,
+             keepIframeSrcFn: TV,
+             newlyAddedElement: wV,
+             rootId: eV
+           });
+         case VV.TEXT_NODE:
+           return function(VV, XV) {
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L402-L405` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L698) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L402-L405)

```diff
-       return jj(FF, (FF => {
-         if (!FF) throw TF.create("installation-not-found");
-         return vj(FF)
-       }))
+       return void 0 === VV || null === VV ? "" : VV.toLowerCase()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L409-L413` → after: `L702-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L702-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L702-L714) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L409-L413)

```diff
-       return 1 === (jF = FF).registrationStatus && jF.registrationTime + XF < Date.now() ? {
-         fid: FF.fid,
-         registrationStatus: 0
-       } : FF;
-       var jF
+       return !0 === VV || "all" === VV ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === VV,
+         headMetaDescKeywords: "all" === VV,
+         headTitleMutations: "all" === VV
+       } : VV || {}
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L415` → after: `L716-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L716-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L716-L742) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L415)

```diff
-     async function Wj(FF, jF) {
+ 
+     function gX(VV, XV) {
+       const {
+         doc: PV,
+         mirror: tV,
+         blockClass: pV,
+         blockSelector: fV,
+         maskTextClass: IV,
+         maskTextSelector: SV,
+         skipChild: jV = !1,
+         inlineStylesheet: ZV = !0,
+         maskInputOptions: cV = {},
+         maskTextFn: bV,
+         maskInputFn: kV,
+         slimDOMOptions: LV,
+         dataURLOptions: TV = {},
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L417-L418` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L744-L746) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L417-L418)

```diff
-         appConfig: pF,
-         heartbeatServiceProvider: HF
+         needsMask: dV
+       } = XV, {
+         preserveWhiteSpace: iV = !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L420-L432` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L748-L749) · [Before (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L420-L432)

```diff
-       const oF = function(FF, jF) {
-           let {
-             fid: pF
-           } = jF;
-           return `${xF(FF)}/${pF}/authTokens:generate`
-         }(pF, jF),
-         vF = EF(pF, jF),
-         WF = HF.getImmediate({
-           optional: !0
-         });
-       if (WF) {
-         const FF = await WF.getHeartbeatsHeader();
-         FF && vF.append("x-firebase-client", FF)
+       if (!dV) {
+         dV = pX(VV, IV, SV, void 0 === dV)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L434-L437` → after: `L751-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L751-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L751-L781) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L434-L437)

```diff
-       const tF = {
-           installation: {
-             sdkVersion: QF,
-             appId: pF.appId
+       const zV = fX(VV, {
+         doc: PV,
+         mirror: tV,
+         blockClass: pV,
+         blockSelector: fV,
+         needsMask: dV,
+         inlineStylesheet: ZV,
+         maskInputOptions: cV,
+         maskTextFn: bV,
+         maskInputFn: kV,
+         dataURLOptions: TV,
+         inlineImages: wV,
+         recordCanvas: nV,
+         keepIframeSrcFn: KV,
+         newlyAddedElement: rV,
+         cssCaptured: WV
+ ... (15 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L439-L447` → after: `L783-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L783-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L783-L795) · [Before (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L439-L447)

```diff
-         },
-         KF = {
-           method: "POST",
-           headers: vF,
-           body: JSON.stringify(tF)
-         },
-         zF = await dF((() => fetch(oF, KF)));
-       if (zF.ok) {
-         return fF(await zF.json())
+         }
+         return !1
+       }(zV, LV) || !iV && zV.type === gV.Text && !zV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : NV();
+       const vV = Object.assign(zV, {
+         id: uV
+       });
+       if (tV.add(VV, vV), -2 === uV) return null;
+       eV && eV(VV);
+       let DV = !jV;
+       if (vV.type === gV.Element) {
+         DV = DV && !vV.needBlock, delete vV.needBlock;
+         const XV = sV.shadowRoot(VV);
+         XV && CV(XV) && (vV.isShadowHost = !0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L449-L497` → after: `L797-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L797-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L797-L831) · [Before (L449-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L449-L497)

```diff
-       throw await aF("Generate Auth Token", zF)
-     }
-     async function tj(FF) {
-       let jF, pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const HF = await jj(FF.appConfig, (HF => {
-         if (!zj(HF)) throw TF.create("not-registered");
-         const oF = HF.authToken;
-         if (!pF && function(FF) {
-             return 2 === FF.requestStatus && ! function(FF) {
-               const jF = Date.now();
-               return jF < FF.creationTime || FF.creationTime + FF.expiresIn < jF + IF
-             }(FF)
-           }(oF)) return HF;
-         if (1 === oF.requestStatus) return jF = async function(FF, jF) {
-           let pF = await Kj(FF.appConfig);
-           for (; 1 === pF.authToken.requestStatus;) await nF(100), pF = await Kj(FF.appConfig);
- ... (33 more removed lines; see GitHub link above)
+       if ((vV.type === gV.Document || vV.type === gV.Element) && DV) {
+         LV.headWhitespace && vV.type === gV.Element && "head" === vV.tagName && (iV = !1);
+         const XV = {
+           doc: PV,
+           mirror: tV,
+           blockClass: pV,
+           blockSelector: fV,
+           needsMask: dV,
+           maskTextClass: IV,
+           maskTextSelector: SV,
+           skipChild: jV,
+           inlineStylesheet: ZV,
+           maskInputOptions: cV,
+           maskTextFn: bV,
+           maskInputFn: kV,
+           slimDOMOptions: LV,
+ ... (19 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L499-L556` → after: `L833-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L833-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L833-L848) · [Before (L499-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L499-L556)

```diff
-       }));
-       return jF ? await jF : HF.authToken
-     }
- 
-     function Kj(FF) {
-       return jj(FF, (FF => {
-         if (!zj(FF)) throw TF.create("not-registered");
-         const jF = FF.authToken;
-         return 1 === (pF = jF).requestStatus && pF.requestTime + XF < Date.now() ? Object.assign(Object.assign({}, FF), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : FF;
-         var pF
-       }))
-     }
- ... (42 more removed lines; see GitHub link above)
+         let UV = null;
+         if (YV(VV) && (UV = sV.shadowRoot(VV)))
+           for (const VV of Array.from(sV.childNodes(UV))) {
+             const PV = gX(VV, XV);
+             PV && (CV(UV) && (PV.isShadow = !0), vV.childNodes.push(PV))
+           }
+       }
+       const BV = sV.parentNode(VV);
+       return BV && UV(BV) && CV(BV) && (vV.isShadow = !0), vV.type === gV.Element && "iframe" === vV.tagName && function(VV, XV, PV) {
+         const tV = VV.contentWindow;
+         if (!tV) return;
+         let pV, fV = !1;
+         try {
+           pV = tV.document.readyState
+         } catch (SV) {
+           return
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L558-L571` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L850-L856) · [Before (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L558-L571)

```diff
-       },
-       lj = FF => {
-         const jF = FF.getProvider("app").getImmediate(),
-           pF = (0, HF.u)(jF, gj).getImmediate();
-         return {
-           getId: () => async function(FF) {
-             const jF = FF,
-               {
-                 installationEntry: pF,
-                 registrationPromise: HF
-               } = await pj(jF);
-             return HF ? HF.catch(console.error) : tj(jF).catch(console.error), pF.fid
-           }(pF),
-           getToken: FF => Cj(pF, FF)
+         if ("complete" !== pV) {
+           const tV = setTimeout((() => {
+             fV || (XV(), fV = !0)
+           }), PV);
+           return void VV.addEventListener("load", (() => {
+             clearTimeout(tV), fV = !0, XV()
+           }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L573-L577` → after: `L858-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L858-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L858-L936) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L573-L577)

```diff
-       };
-     (0, HF.v)(new WF.h(gj, ij, "PUBLIC")), (0, HF.v)(new WF.h("installations-internal", lj, "PRIVATE")), (0, HF.M)(OF, YF), (0, HF.M)(OF, YF, "esm2017");
-     const sj = "analytics",
-       Zj = "https://www.googletagmanager.com/gtag/js",
-       yj = new oF.d("@firebase/analytics"),
+         const IV = "about:blank";
+         if (tV.location.href !== IV || VV.src === IV || "" === VV.src) return setTimeout(XV, 0), VV.addEventListener("load", XV);
+         VV.addEventListener("load", XV)
+       }(VV, (() => {
+         const XV = VV.contentDocument;
+         if (XV && lV) {
+           const PV = gX(XV, {
+             doc: XV,
+             mirror: tV,
+             blockClass: pV,
+             blockSelector: fV,
+             needsMask: dV,
+             maskTextClass: IV,
+             maskTextSelector: SV,
+             skipChild: !1,
+             inlineStylesheet: ZV,
+ ... (63 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L579-L590` → after: `L938-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L938-L944) · [Before (L579-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L579-L590)

```diff
-         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
-         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
-         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
-         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
-         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
-         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
-         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
-         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
-         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
-         "no-client-id": 'The "client_id" field is empty.',
-         "invalid-gtag-resource": "Trusted Types detected an invalid gtag resource: {$gtagURL}."
+         postcssPlugin: "postcss-custom-selectors",
+         prepare: () => ({
+           postcssPlugin: "postcss-custom-selectors",
+           AtRule: function(VV) {
+             VV.params.match(jX) && (VV.params = VV.params.replace(jX, "$1-$2"))
+           }
+         })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L592` → after: `L946-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L946-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L946-L958) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L592)

```diff
-       Rj = new vF.e("analytics", "Analytics", Jj);
+       cX = {
+         postcssPlugin: "postcss-hover-classes",
+         prepare: function() {
+           const VV = [];
+           return {
+             Rule: function(XV) {
+               -1 === VV.indexOf(XV) && (VV.push(XV), XV.selectors.forEach((function(VV) {
+                 VV.includes(":hover") && (XV.selector += ",\n" + VV.replace(/:hover/g, ".\\:hover"))
+               })))
+             }
+           }
+         }
+       };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L595-L601` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L961) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L595-L601)

```diff
-       if (!FF.startsWith(Zj)) {
-         const jF = Rj.create("invalid-gtag-resource", {
-           gtagURL: FF
-         });
-         return yj.warn(jF.message), ""
-       }
-       return FF
+       return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L605` → after: `L965-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L965-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L965-L983) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L605)

```diff
-       return Promise.all(FF.map((FF => FF.catch((FF => FF)))))
+       if (VV.__esModule) return VV;
+       var XV = VV.default;
+       if ("function" == typeof XV) {
+         var PV = function VV() {
+           return this instanceof VV ? Reflect.construct(XV, arguments, this.constructor) : XV.apply(this, arguments)
+         };
+         PV.prototype = XV.prototype
+       } else PV = {};
+       return Object.defineProperty(PV, "__esModule", {
+         value: !0
+       }), Object.keys(VV).forEach((function(XV) {
+         var tV = Object.getOwnPropertyDescriptor(VV, XV);
+         Object.defineProperty(PV, XV, tV.get ? tV : {
+           enumerable: !0,
+           get: function() {
+             return VV[XV]
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L608-L617` → after: `L989-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L989-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L989-L1023) · [Before (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L608-L617)

```diff
-     function bj(FF, jF) {
-       const pF = function(FF, jF) {
-           let pF;
-           return window.trustedTypes && (pF = window.trustedTypes.createPolicy(FF, jF)), pF
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Dj
-         }),
-         HF = document.createElement("script"),
-         oF = `${Zj}?l=${FF}&id=${jF}`;
-       HF.src = pF ? null === pF || void 0 === pF ? void 0 : pF.createScriptURL(oF) : oF, HF.async = !0, document.head.appendChild(HF)
+     function wX() {
+       if (LX) return TX.exports;
+       LX = 1;
+       var VV = String,
+         XV = function() {
+           return {
+             isColorSupported: !1,
+             reset: VV,
+             bold: VV,
+             dim: VV,
+             italic: VV,
+             underline: VV,
+             inverse: VV,
+             hidden: VV,
+             strikethrough: VV,
+             black: VV,
+ ... (19 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L620-L674` → after: `L1033-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1033-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1033-L1073) · [Before (L620-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L620-L674)

```diff
-     function Oj(FF, jF, pF, HF) {
-       return async function(oF) {
-         try {
-           for (var vF = arguments.length, WF = new Array(vF > 1 ? vF - 1 : 0), tF = 1; tF < vF; tF++) WF[tF - 1] = arguments[tF];
-           if ("event" === oF) {
-             const [HF, oF] = WF;
-             await async function(FF, jF, pF, HF, oF) {
-               try {
-                 let vF = [];
-                 if (oF && oF.send_to) {
-                   let FF = oF.send_to;
-                   Array.isArray(FF) || (FF = [FF]);
-                   const HF = await hj(pF);
-                   for (const pF of FF) {
-                     const FF = HF.find((FF => FF.measurementId === pF)),
-                       oF = FF && jF[FF.appId];
- ... (39 more removed lines; see GitHub link above)
+     function YX() {
+       if (sX) return eX;
+       sX = 1;
+       let VV = wX(),
+         XV = nX;
+       class PV extends Error {
+         constructor(VV, XV, tV, pV, fV, IV) {
+           super(VV), this.name = "CssSyntaxError", this.reason = VV, fV && (this.file = fV), pV && (this.source = pV), IV && (this.plugin = IV), "undefined" !== typeof XV && "undefined" !== typeof tV && ("number" === typeof XV ? (this.line = XV, this.column = tV) : (this.line = X … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(PV) {
+           if (!this.source) return "";
+           let tV = this.source;
+           null == PV && (PV = VV.isColorSupported), XV && PV && (tV = XV(tV));
+ ... (25 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L678-L693` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1078) · [Before (L678-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L678-L693)

```diff
-     const Yj = new class {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = FF, this.intervalMillis = jF
-       }
-       getThrottleMetadata(FF) {
-         return this.throttleMetadata[FF]
-       }
-       setThrottleMetadata(FF, jF) {
-         this.throttleMetadata[FF] = jF
-       }
-       deleteThrottleMetadata(FF) {
-         delete this.throttleMetadata[FF]
-       }
-     };
+     var UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP, sP, YP, UP, CP = {};
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L695-L699` → after: `L1080-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1080-L1081) · [Before (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L695-L699)

```diff
-     function Xj(FF) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": FF
-       })
+     function lP() {
+       return UX || (UX = 1, CP.isClean = Symbol("isClean"), CP.my = Symbol("my")), CP
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L701-L749` → after: `L1083-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1083-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1083-L1169) · [Before (L701-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L701-L749)

```diff
-     async function Qj(FF) {
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yj,
-         pF = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: HF,
-         apiKey: oF,
-         measurementId: vF
-       } = FF.options;
-       if (!HF) throw Rj.create("no-app-id");
-       if (!oF) {
-         if (vF) return {
-           measurementId: vF,
-           appId: HF
-         };
-         throw Rj.create("no-api-key")
-       }
- ... (33 more removed lines; see GitHub link above)
+ 
+     function EP() {
+       if (lX) return CX;
+       lX = 1;
+       const VV = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+ ... (71 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L781-L795` → after: `L1172-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1172-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1172-L1247) · [Before (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L781-L795)

```diff
-           return WF.json()
-         }(FF);
-         return WF.deleteThrottleMetadata(KF), jF
-       } catch (CF) {
-         const jF = CF;
-         if (! function(FF) {
-             if (!(FF instanceof vF.f) || !FF.customData) return !1;
-             const jF = Number(FF.customData.httpStatus);
-             return 429 === jF || 500 === jF || 503 === jF || 504 === jF
-           }(jF)) {
-           if (WF.deleteThrottleMetadata(KF), zF) return yj.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${zF} provided in the "measurementId" field in the local Firebase config. [${null===jF||void 0===jF?void 0:jF.me … [truncated]
-             appId: KF,
-             measurementId: zF
-           };
-           throw CF
+           var SV;
+           return "undefined" === typeof pV && (pV = VV[tV]), IV.rawCache[tV] = pV, pV
+         }
+         rawBeforeClose(VV) {
+           let XV;
+           return VV.walk((VV => {
+             if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return XV = VV.raws.after, XV.includes("\n") && (XV = XV.replace(/[^\n]+$/, "")), !1
+           })), XV && (XV = XV.replace(/\S/g, "")), XV
+         }
+         rawBeforeComment(VV, XV) {
+           let PV;
+           return VV.walkComments((VV => {
+             if ("undefined" !== typeof VV.raws.before) return PV = VV.raws.before, PV.includes("\n") && (PV = PV.replace(/[^\n]+$/, "")), !1
+           })), "undefined" === typeof PV ? PV = this.raw(XV, null, "beforeDecl") : PV && (PV = PV.replace(/\S/g, "")), PV
+         }
+         rawBeforeDecl(VV, XV) {
+ ... (60 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L818-L820` → after: `L1253-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1253-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1253-L1256) · [Before (L818-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L818-L820)

```diff
-     function Lj(FF) {
-       Tj = FF
-     }
+     function OP() {
+       if (OX) return EX;
+       OX = 1;
+       let VV = EP();
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L822-L858` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1258-L1259) · [Before (L822-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L822-L858)

```diff
-     function xj(FF) {
-       Mj = FF
-     }
-     async function fj(FF, jF, pF, HF, oF, WF, tF) {
-       var KF;
-       const zF = Qj(FF);
-       zF.then((jF => {
-         pF[jF.measurementId] = jF.appId, FF.options.measurementId && jF.measurementId !== FF.options.measurementId && yj.warn(`The measurement ID in the local Firebase config (${FF.options.measurementId}) does not match the measurement ID fetched from the server (${jF.measurement … [truncated]
-       })).catch((FF => yj.error(FF))), jF.push(zF);
-       const CF = async function() {
-         if (!(0, vF.T)()) return yj.warn(Rj.create("indexeddb-unavailable", {
-           errorInfo: "IndexedDB is not available in this environment."
-         }).message), !1;
-         try {
-           await (0, vF.fb)()
-         } catch (FF) {
- ... (21 more removed lines; see GitHub link above)
+       function XV(XV, PV) {
+         new VV(PV).stringify(XV)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L868-L871` → after: `L1264-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1264-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1264-L1270) · [Before (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L868-L871)

```diff
-     function Gj(FF) {
-       if (ej) throw Rj.create("already-initialized");
-       FF.dataLayerName && (Aj = FF.dataLayerName), FF.gtagName && (Uj = FF.gtagName)
-     }
+     function FP() {
+       if (KX) return FX;
+       KX = 1;
+       let {
+         isClean: VV,
+         my: XV
+       } = lP(), PV = YX(), tV = EP(), pV = OP();
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L873-L881` → after: `L1272-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1272-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1272-L1279) · [Before (L873-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L873-L881)

```diff
-     function Sj(FF, jF, pF) {
-       ! function() {
-         const FF = [];
-         if ((0, vF.M)() && FF.push("This is a browser extension environment."), (0, vF.g)() || FF.push("Cookies are not available."), FF.length > 0) {
-           const jF = FF.map(((FF, jF) => `(${jF+1}) ${FF}`)).join(" "),
-             pF = Rj.create("invalid-analytics-context", {
-               errorInfo: jF
-             });
-           yj.warn(pF.message)
+       function fV(VV, XV) {
+         let PV = new VV.constructor;
+         for (let tV in VV) {
+           if (!Object.prototype.hasOwnProperty.call(VV, tV)) continue;
+           if ("proxyCache" === tV) continue;
+           let pV = VV[tV],
+             IV = typeof pV;
+           "parent" === tV && "object" === IV ? XV && (PV[tV] = XV) : "source" === tV ? PV[tV] = pV : Array.isArray(pV) ? PV[tV] = pV.map((VV => fV(VV, PV))) : ("object" === IV && null !== pV && (pV = fV(pV)), PV[tV] = pV)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L883-L888` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1281) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L883-L888)

```diff
-       }();
-       const HF = FF.options.appId;
-       if (!HF) throw Rj.create("no-app-id");
-       if (!FF.options.apiKey) {
-         if (!FF.options.measurementId) throw Rj.create("no-api-key");
-         yj.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${FF.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return PV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L890-L902` → after: `L1283-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1283-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1283-L1427) · [Before (L890-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L890-L902)

```diff
-       if (null != Vj[HF]) throw Rj.create("already-exists", {
-         id: HF
-       });
-       if (!ej) {
-         ! function(FF) {
-           let jF = [];
-           Array.isArray(window[FF]) ? jF = window[FF] : window[FF] = jF
-         }(Aj);
-         const {
-           wrappedGtag: FF,
-           gtagCore: jF
-         } = function(FF, jF, pF, HF, oF) {
-           let vF = function() {
+       class IV {
+         constructor() {
+           let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[VV] = !1, this[XV] = !0;
+           for (let VV in PV)
+             if ("nodes" === VV) {
+               this.nodes = [];
+               for (let XV of PV[VV]) "function" === typeof XV.clone ? this.append(XV.clone()) : this.append(XV)
+             } else this[VV] = PV[VV]
+         }
+         addToError(VV) {
+           if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
+             let XV = this.source;
+             VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${XV.input.from}:${XV.start.line}:${XV.start.column}$&`)
+           }
+           return VV
+ ... (129 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L904-L908` → after: `L1429-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1429-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1429-L1457) · [Before (L904-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L904-L908)

```diff
-             window[HF].push(arguments)
-           };
-           return window[oF] && "function" === typeof window[oF] && (vF = window[oF]), window[oF] = Oj(vF, FF, jF, pF), {
-             gtagCore: vF,
-             wrappedGtag: window[oF]
+             for (let VV of XV) VV === this ? pV = !0 : pV ? (this.parent.insertAfter(tV, VV), tV = VV) : this.parent.insertBefore(tV, VV);
+             pV || this.remove()
+           }
+           return this
+         }
+         root() {
+           let VV = this;
+           for (; VV.parent && "document" !== VV.parent.type;) VV = VV.parent;
+           return VV
+         }
+         toJSON(VV, XV) {
+           let PV = {},
+             tV = null == XV;
+           XV = XV || new Map;
+           let pV = 0;
+           for (let fV in this) {
+ ... (13 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L910-L911` → after: `L1459-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1459-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1459-L1481) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L910-L911)

```diff
-         }(Vj, Ej, dj, Aj, Uj);
-         Bj = FF, nj = jF, ej = !0
+           return tV && (PV.inputs = [...XV.keys()].map((VV => VV.toJSON()))), PV
+         }
+         toProxy() {
+           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
+         }
+         toString() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pV;
+           VV.stringify && (VV = VV.stringify);
+           let XV = "";
+           return VV(this, (VV => {
+             XV += VV
+           })), XV
+         }
+         warn(VV, XV, PV) {
+           let tV = {
+             node: this
+ ... (7 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L913-L914` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1483) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L913-L914)

```diff
-       Vj[HF] = fj(FF, Ej, dj, jF, nj, Aj, pF);
-       return new aj(FF)
+       return FX = IV, IV.default = IV, FX
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L918-L943` → after: `L1487-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1487-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1487-L1499) · [Before (L918-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L918-L943)

```diff
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.D)();
-       FF = (0, vF.G)(FF);
-       const jF = (0, HF.u)(FF, sj);
-       return jF.isInitialized() ? jF.getImmediate() : cj(FF)
-     }
- 
-     function cj(FF) {
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const pF = (0, HF.u)(FF, sj);
-       if (pF.isInitialized()) {
-         const FF = pF.getImmediate();
-         if ((0, vF.w)(jF, pF.getOptions())) return FF;
-         throw Rj.create("already-initialized")
-       }
-       return pF.initialize({
-         options: jF
- ... (10 more removed lines; see GitHub link above)
+       if (WX) return rX;
+       WX = 1;
+       let VV = FP();
+       class XV extends VV {
+         constructor(VV) {
+           VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
+             ...VV,
+             value: String(VV.value)
+           }), super(VV), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L947-L956` → after: `L1504-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1504-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1504-L1523) · [Before (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L947-L956)

```diff
-     function rj(FF, jF, pF) {
-       FF = (0, vF.G)(FF), async function(FF, jF, pF, HF) {
-         if (HF && HF.global) return FF("set", {
-           screen_name: pF
-         }), Promise.resolve();
-         FF("config", await jF, {
-           update: !0,
-           screen_name: pF
-         })
-       }(Bj, Vj[FF.app.options.appId], jF, pF).catch((FF => yj.error(FF)))
+     function rP() {
+       if (aX) return dX;
+       aX = 1;
+       return dX = {
+         nanoid: function() {
+           let VV = "",
+             XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; XV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return VV
+         },
+         customAlphabet: function(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let PV = "",
+               tV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XV;
+             for (; tV--;) PV += VV[Math.random() * VV.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L958-L964` → after: `L1525-L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1525-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L1525-L2131) · [Before (L958-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L958-L964)

```diff
-     async function kj(FF) {
-       return FF = (0, vF.G)(FF), async function(FF, jF) {
-         const pF = await jF;
-         return new Promise(((jF, HF) => {
-           FF("get", pF, "client_id", (FF => {
-             FF || HF(Rj.create("no-client-id")), jF(FF)
-           }))
+ 
+     function WP() {
+       if (zX) return iX;
+       zX = 1;
+       let {
+         SourceMapConsumer: VV,
+         SourceMapGenerator: XV
+       } = nX, {
+         existsSync: PV,
+         readFileSync: tV
+       } = nX, {
+         dirname: pV,
+         join: fV
+       } = nX;
+       class IV {
+         constructor(VV, XV) {
+ ... (591 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L966` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2133) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L966)

```diff
-       }(Bj, Vj[FF.app.options.appId])
+       }, hX
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L969-L978` → after: `L2136-L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2136-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2136-L2156) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L969-L978)

```diff
-     function Pj(FF, jF, pF) {
-       FF = (0, vF.G)(FF), async function(FF, jF, pF, HF) {
-         if (HF && HF.global) return FF("set", {
-           user_id: pF
-         }), Promise.resolve();
-         FF("config", await jF, {
-           update: !0,
-           user_id: pF
-         })
-       }(Bj, Vj[FF.app.options.appId], jF, pF).catch((FF => yj.error(FF)))
+     function uP() {
+       if (JX) return GX;
+       JX = 1;
+       let VV, XV, PV = zP();
+       class tV extends PV {
+         constructor(VV) {
+           super({
+             type: "document",
+             ...VV
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new VV(new XV, this, PV).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L981-L986` → after: `L2159-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2159-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2159-L2178) · [Before (L981-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L981-L986)

```diff
-     function Nj(FF, jF, pF) {
-       FF = (0, vF.G)(FF), async function(FF, jF, pF, HF) {
-         if (HF && HF.global) {
-           const jF = {};
-           for (const FF of Object.keys(pF)) jF[`user_properties.${FF}`] = pF[FF];
-           return FF("set", jF), Promise.resolve()
+     function vP() {
+       if (RX) return NX;
+       RX = 1;
+       let VV = {};
+       return NX = function(XV) {
+         VV[XV] || (VV[XV] = !0, "undefined" !== typeof console && console.warn && console.warn(XV))
+       }
+     }
+ 
+     function DP() {
+       if (AX) return MX;
+       AX = 1;
+       class VV {
+         constructor(VV) {
+           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = VV, XV.node && XV.node.source) {
+ ... (4 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L988-L992` → after: `L2180-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2180-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2180-L2188) · [Before (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L988-L992)

```diff
-         FF("config", await jF, {
-           update: !0,
-           user_properties: pF
-         })
-       }(Bj, Vj[FF.app.options.appId], jF, pF).catch((FF => yj.error(FF)))
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+             word: this.word
+           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
+         }
+       }
+       return MX = VV, VV.default = VV, MX
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L995-L999` → after: `L2191-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2191-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2191-L2215) · [Before (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L995-L999)

```diff
-     function Fp(FF, jF) {
-       FF = (0, vF.G)(FF), async function(FF, jF) {
-         const pF = await FF;
-         window[`ga-disable-${pF}`] = !jF
-       }(Vj[FF.app.options.appId], jF).catch((FF => yj.error(FF)))
+     function BP() {
+       if (xX) return yX;
+       xX = 1;
+       let VV = DP();
+       class XV {
+         constructor(VV, XV, PV) {
+           this.processor = VV, this.messages = [], this.root = XV, this.opts = PV, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(XV) {
+           let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           PV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (PV.plugin = this.lastPlugin.postcssPlugin);
+           let tV = new VV(XV, PV);
+           return this.messages.push(tV), tV
+ ... (9 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1002-L1003` → after: `L2218-L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2218-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2218-L2233) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L1002-L1003)

```diff
-     function jp(FF) {
-       Bj ? Bj("set", FF) : xj(FF)
+     function QP() {
+       if (XP) return VP;
+       XP = 1;
+       let VV = zP();
+       class XV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return VP = XV, XV.default = XV, VV.registerAtRule(XV), VP
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1006-L1013` → after: `L2236-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2236-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2236-L2258) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L1006-L1013)

```diff
-     function pp(FF, jF, pF, HF) {
-       FF = (0, vF.G)(FF), async function(FF, jF, pF, HF, oF) {
-         if (oF && oF.global) FF("event", pF, HF);
-         else {
-           const oF = await jF;
-           FF("event", pF, Object.assign(Object.assign({}, HF), {
-             send_to: oF
-           }))
+     function oP() {
+       if (tP) return PP;
+       tP = 1;
+       let VV, XV, PV = zP();
+       class tV extends PV {
+         constructor(VV) {
+           super(VV), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(VV, XV, PV) {
+           let tV = super.normalize(VV);
+           if (XV)
+             if ("prepend" === PV) this.nodes.length > 1 ? XV.raws.before = this.nodes[1].raws.before : delete XV.raws.before;
+             else if (this.first !== XV)
+             for (let pV of tV) pV.raws.before = XV.raws.before;
+           return tV
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1015` → after: `L2260-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2260-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2260-L2265) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L1015)

```diff
-       }(Bj, Vj[FF.app.options.appId], jF, pF, HF).catch((FF => yj.error(FF)))
+       }
+       return tV.registerLazyResult = XV => {
+         VV = XV
+       }, tV.registerProcessor = VV => {
+         XV = VV
+       }, PP = tV, tV.default = tV, PV.registerRoot(tV), PP
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1018-L1019` → after: `L2268-L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2268-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2268-L2286) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L1018-L1019)

```diff
-     function Hp(FF) {
-       Bj ? Bj("consent", "update", FF) : Lj(FF)
+     function hP() {
+       if (fP) return pP;
+       fP = 1;
+       let VV = {
+         comma: XV => VV.split(XV, [","], !0),
+         space: XV => VV.split(XV, [" ", "\n", "\t"]),
+         split(VV, XV, PV) {
+           let tV = [],
+             pV = "",
+             fV = !1,
+             IV = 0,
+             SV = !1,
+             gV = "",
+             jV = !1;
+           for (let ZV of VV) jV ? jV = !1 : "\\" === ZV ? jV = !0 : SV ? ZV === gV && (SV = !1) : '"' === ZV || "'" === ZV ? (SV = !0, gV = ZV) : "(" === ZV ? IV += 1 : ")" === ZV ? IV > 0 && (IV -= 1) : 0 === IV && XV.includes(ZV) && (fV = !0), fV ? ("" !== pV && tV.push(pV.trim … [truncated]
+           return (PV || "" !== pV) && tV.push(pV.trim()), tV
+ ... (3 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1021-L1032` → after: `L2288-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L2288-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/317.js#L2288-L2740) · [Before (L1021-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/317.js#L1021-L1032)

```diff
-     const op = "@firebase/analytics",
-       vp = "0.10.0";
-     (0, HF.v)(new WF.h(sj, ((FF, jF) => {
-       let {
-         options: pF
-       } = jF;
-       return Sj(FF.getProvider("app").getImmediate(), FF.getProvider("installations-internal").getImmediate(), pF)
-     }), "PUBLIC")), (0, HF.v)(new WF.h("analytics-internal", (function(FF) {
-       try {
-         const jF = FF.getProvider(sj).getImmediate();
-         return {
-           logEvent: (FF, pF, HF) => pp(jF, FF, pF, HF)
+ 
+     function qP() {
+       if (SP) return IP;
+       SP = 1;
+       let VV = zP(),
+         XV = hP();
+       class PV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "rule", this.nodes || (this.nodes = [])
+         }
+         get selectors() {
+           return XV.comma(this.selector)
+         }
+         set selectors(VV) {
+           let XV = this.selector ? this.selector.match(/,\s*/) : null,
+             PV = XV ? XV[0] : "," + this.raw("between", "beforeOpen");
+ ... (437 more added lines; see GitHub link above)
```
