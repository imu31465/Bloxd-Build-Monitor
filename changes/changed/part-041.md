# Changed — Bundle Modifications Report (Part 041 / 119)

- **Updated at**: `2026-12-28T00:08 JST`
- **Part**: `41 / 119` (**435** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (2282 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 284. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4039` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4039) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4039)

```diff
-           }), Yt && Yt(Bt, nt)) : (gt.d.Warn(`Failed to load ${tt}, falling back to ${Ot}`), this._createTextureBase(Ot, rt, ht.invertY, kt, St, Lt, Yt, Dt, dt, xt, ht, Ut, it, Wt, ft, Zt))
+           }), rZ && rZ(QZ, CZ)) : (pZ.b.Warn(`Failed to load ${ZZ}, falling back to ${AZ}`), this._createTextureBase(AZ, fZ, bZ.invertY, aZ, sZ, yZ, rZ, NZ, gZ, IZ, bZ, KZ, uZ, qZ, zZ, oZ))
```

#### 285. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4087` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4087) · [Before (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4087)

```diff
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, it.h)() ? document : null
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, uZ.f)() ? document : null
```

#### 286. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4142` → after: `L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4142) · [Before (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4142)

```diff
-         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Dt, this._stencilStateComposer = new dt, this._stencilState = new xt, this._alphaState = new nt.d(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
+         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new NZ, this._stencilStateComposer = new gZ, this._stencilState = new IZ, this._alphaState = new CZ.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
```

#### 287. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4147` → after: `L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4147) · [Before (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4147)

```diff
-         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new kt.c, this.onCanvasFocusObservable = new kt.c, this.onNewSceneAddedObservable = new kt.c, this.onResizeObservable = new kt.c, this.onCanvasPointerOutObservable = new kt.c, this.onE … [truncated]
+         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new aZ.e, this.onCanvasFocusObservable = new aZ.e, this.onNewSceneAddedObservable = new aZ.e, this.onResizeObservable = new aZ.e, this.onCanvasPointerOutObservable = new aZ.e, this.onE … [truncated]
```

#### 288. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4149-L4150` → after: `L4149-L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4149-L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4149-L4150) · [Before (L4149-L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4149-L4150)

```diff
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const St = (0, it.m)() && window.devicePixelRatio || 1,
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         const sZ = (0, uZ.k)() && window.devicePixelRatio || 1,
```

#### 289. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4157` → after: `L4157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4157) · [Before (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4157)

```diff
-           const tt = (0, it.m)() && window.devicePixelRatio || 1,
+           const ZZ = (0, uZ.k)() && window.devicePixelRatio || 1,
```

#### 290. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4161` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4161) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4161)

```diff
-         if ((0, it.m)() && (0, it.h)())
+         if ((0, uZ.k)() && (0, uZ.f)())
```

#### 291. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4185` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4185) · [Before (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4185)

```diff
-         throw (0, Ut.m)("engine.rawTexture")
+         throw (0, KZ.i)("engine.rawTexture")
```

#### 292. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4188` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4188) · [Before (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4188)

```diff
-         throw (0, Ut.m)("engine.rawTexture")
+         throw (0, KZ.i)("engine.rawTexture")
```

#### 293. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4191` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4191) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4191)

```diff
-         throw (0, Ut.m)("engine.rawTexture")
+         throw (0, KZ.i)("engine.rawTexture")
```

#### 294. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4194` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4194) · [Before (L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4194)

```diff
-         throw (0, Ut.m)("engine.rawTexture")
+         throw (0, KZ.i)("engine.rawTexture")
```

#### 295. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4202-L4203` → after: `L4202-L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4202-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4202-L4203) · [Before (L4202-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4202-L4203)

```diff
-           this.hostInformation.isMobile = -1 !== tt.indexOf("Mobile") || -1 !== tt.indexOf("Mac") && (0, it.h)() && "ontouchend" in document
-         }, this._checkForMobile(), (0, it.m)() && window.addEventListener("resize", this._checkForMobile))
+           this.hostInformation.isMobile = -1 !== ZZ.indexOf("Mobile") || -1 !== ZZ.indexOf("Mac") && (0, uZ.f)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, uZ.k)() && window.addEventListener("resize", this._checkForMobile))
```

#### 296. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4248-L4249` → after: `L4248-L4249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4248-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4248-L4249) · [Before (L4248-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4248-L4249)

```diff
-         if (!Wt.b.loadImage) throw (0, Ut.m)("FileTools");
-         return Wt.b.loadImage(tt, rt, Bt, kt, St, Nt, gt)
+         if (!qZ.d.loadImage) throw (0, KZ.i)("FileTools");
+         return qZ.d.loadImage(ZZ, fZ, QZ, aZ, sZ, GZ, pZ)
```

#### 297. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4252` → after: `L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4252) · [Before (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4252)

```diff
-         const gt = (0, Wt.g)(tt, rt, Bt, kt, St, Nt);
+         const pZ = (0, qZ.j)(ZZ, fZ, QZ, aZ, sZ, GZ);
```

#### 298. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4258-L4259` → after: `L4258-L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4258-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4258-L4259) · [Before (L4258-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4258-L4259)

```diff
-         if (Wt.b.loadFile) return Wt.b.loadFile(tt, rt, Bt, kt, St, Nt);
-         throw (0, Ut.m)("FileTools")
+         if (qZ.d.loadFile) return qZ.d.loadFile(ZZ, fZ, QZ, aZ, sZ, GZ);
+         throw (0, KZ.i)("FileTools")
```

#### 299. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4267-L4269` → after: `L4267-L4269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4267-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4267-L4269) · [Before (L4267-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4267-L4269)

```diff
-         this._boundRenderFunction = null, this.Hrt.notifyObservers(this), this.Hrt.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
-         const tt = Nt.c.Instances.indexOf(this);
-         tt >= 0 && Nt.c.Instances.splice(tt, 1), Nt.c.Instances.length || (Nt.c.OnEnginesDisposedObservable.notifyObservers(this), Nt.c.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
+         this._boundRenderFunction = null, this.SfZ.notifyObservers(this), this.SfZ.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
+         const ZZ = GZ.e.Instances.indexOf(this);
+         ZZ >= 0 && GZ.e.Instances.splice(ZZ, 1), GZ.e.Instances.length || (GZ.e.OnEnginesDisposedObservable.notifyObservers(this), GZ.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
```

#### 300. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4272` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4272) · [Before (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4272)

```diff
-         throw (0, Ut.m)("LoadingScreen")
+         throw (0, KZ.i)("LoadingScreen")
```

#### 301. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4275-L4276` → after: `L4275-L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4275-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4275-L4276) · [Before (L4275-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4275-L4276)

```diff
-         for (let Bt = 0; Bt < Nt.c.Instances.length; Bt++) {
-           const kt = Nt.c.Instances[Bt];
+         for (let QZ = 0; QZ < GZ.e.Instances.length; QZ++) {
+           const aZ = GZ.e.Instances[QZ];
```

#### 302. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4286) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4286)

```diff
-   43360: (tt, rt, Bt) => {
+   43811: (ZZ, fZ, QZ) => {
```

#### 303. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4288` → after: `L4288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4288) · [Before (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4288)

```diff
-       b: () => wt
+       d: () => cZ
```

#### 304. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4290-L4293` → after: `L4290-L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4290-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4290-L4293) · [Before (L4290-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4290-L4293)

```diff
-     var kt = Bt(43362),
-       St = Bt(43372),
-       Nt = Bt(43380),
-       gt = Bt(43441);
+     var aZ = QZ(43814),
+       sZ = QZ(43821),
+       GZ = QZ(43827),
+       pZ = QZ(43891);
```

#### 305. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4300` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4300) · [Before (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4300)

```diff
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gt.b.Now;
+         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pZ.d.Now;
```

#### 306. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4369-L4373` → after: `L4369-L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4369-L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4369-L4373) · [Before (L4369-L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4369-L4373)

```diff
-     var Dt = Bt(43453),
-       dt = Bt(43394),
-       xt = Bt(43468),
-       nt = Bt(43433),
-       Ut = Bt(43404);
+     var NZ = QZ(43911),
+       gZ = QZ(43838),
+       IZ = QZ(43925),
+       CZ = QZ(43878),
+       KZ = QZ(43852);
```

#### 307. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4377` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4377) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4377)

```diff
-         if (!(0, Ut.h)() || !document.body) return null;
+         if (!(0, KZ.f)() || !document.body) return null;
```

#### 308. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4395` → after: `L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4395) · [Before (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4395)

```diff
-         return it(gt) ? gt : null
+         return uZ(pZ) ? pZ : null
```

#### 309. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4401` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4401) · [Before (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4401)

```diff
-           "undefined" !== typeof OffscreenCanvas ? rt = new OffscreenCanvas(64, 64) : (0, Ut.h)() && "function" === typeof document.createElement && (rt = document.createElement("canvas"), rt.width = 64, rt.height = 64);
+           "undefined" !== typeof OffscreenCanvas ? fZ = new OffscreenCanvas(64, 64) : (0, KZ.f)() && "function" === typeof document.createElement && (fZ = document.createElement("canvas"), fZ.width = 64, fZ.height = 64);
```

#### 310. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4413` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4413) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4413)

```diff
-           return it(gt) ? gt : null
+           return uZ(pZ) ? pZ : null
```

#### 311. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4448-L4449` → after: `L4448-L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4448-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4448-L4449) · [Before (L4448-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4448-L4449)

```diff
-     var ft = Bt(43477),
-       Kt = Bt(43430);
+     var zZ = QZ(43940),
+       hZ = QZ(43875);
```

#### 312. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4453` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4453) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4453)

```diff
-       Zt || (Zt = !0, nt.c.prototype.getInputElement = function() {
+       oZ || (oZ = !0, CZ.d.prototype.getInputElement = function() {
```

#### 313. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4455` → after: `L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4455) · [Before (L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4455)

```diff
-       }, nt.c.prototype.getRenderingCanvasClientRect = function() {
+       }, CZ.d.prototype.getRenderingCanvasClientRect = function() {
```

#### 314. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4457` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4457) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4457)

```diff
-       }, nt.c.prototype.getInputElementClientRect = function() {
+       }, CZ.d.prototype.getInputElementClientRect = function() {
```

#### 315. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4459` → after: `L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4459) · [Before (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4459)

```diff
-       }, nt.c.prototype.getAspectRatio = function(tt) {
+       }, CZ.d.prototype.getAspectRatio = function(ZZ) {
```

#### 316. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4463` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4463) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4463)

```diff
-       }, nt.c.prototype.getScreenAspectRatio = function() {
+       }, CZ.d.prototype.getScreenAspectRatio = function() {
```

#### 317. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4465` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4465) · [Before (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4465)

```diff
-       }, nt.c.prototype._verifyPointerLock = function() {
+       }, CZ.d.prototype._verifyPointerLock = function() {
```

#### 318. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4469` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4469) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4469)

```diff
-     var Qt = Bt(43486);
+     var JZ = QZ(43946);
```

#### 319. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4472` → after: `L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4472) · [Before (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4472)

```diff
-         return nt.c.NpmPackage
+         return CZ.d.NpmPackage
```

#### 320. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4475` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4475) · [Before (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4475)

```diff
-         return nt.c.Version
+         return CZ.d.Version
```

#### 321. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4478` → after: `L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4478) · [Before (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4478)

```diff
-         return St.c.Instances
+         return sZ.e.Instances
```

#### 322. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4481` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4481) · [Before (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4481)

```diff
-         return St.c.LastCreatedEngine
+         return sZ.e.LastCreatedEngine
```

#### 323. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4484` → after: `L4484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4484) · [Before (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4484)

```diff
-         return St.c.LastCreatedScene
+         return sZ.e.LastCreatedScene
```

#### 324. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4487` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4487) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4487)

```diff
-         return nt.c.DefaultLoadingScreenFactory(tt)
+         return CZ.d.DefaultLoadingScreenFactory(ZZ)
```

#### 325. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4500` → after: `L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4500) · [Before (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4500)

```diff
-         Xt(), (0, Qt.b)(), super(tt, rt, Bt, kt), this._performanceMonitor = new Lt, this._drawCalls = new ft.c, tt && (this._features.supportRenderPasses = !0)
+         nZ(), (0, JZ.c)(), super(ZZ, fZ, QZ, aZ), this._performanceMonitor = new yZ, this._drawCalls = new zZ.d, ZZ && (this._features.supportRenderPasses = !0)
```

#### 326. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4524` → after: `L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4524) · [Before (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4524)

```diff
-             }(rt), !nt.c.audioEngine && Bt.audioEngine && nt.c.AudioEngineFactory && (nt.c.audioEngine = nt.c.AudioEngineFactory(tt.getRenderingCanvas(), tt.getAudioContext(), tt.getAudioDestination())), (0, Ut.h)() && (tt._onFullscreenChange = () => {
+             }(fZ), !CZ.d.audioEngine && QZ.audioEngine && CZ.d.AudioEngineFactory && (CZ.d.audioEngine = CZ.d.AudioEngineFactory(ZZ.getRenderingCanvas(), ZZ.getAudioContext(), ZZ.getAudioDestination())), (0, KZ.f)() && (ZZ._onFullscreenChange = () => {
```

#### 327. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4528` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4528) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4528)

```diff
-             }, document.addEventListener("pointerlockchange", tt._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", tt._onPointerLockChange, !1)), tt.enableOfflineSupport = void 0 !== nt.c.OfflineProviderFactory, tt._deterministicLockstep = !!Bt.deter … [truncated]
+             }, document.addEventListener("pointerlockchange", ZZ._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ZZ._onPointerLockChange, !1)), ZZ.enableOfflineSupport = void 0 !== CZ.d.OfflineProviderFactory, ZZ._deterministicLockstep = !!QZ.deter … [truncated]
```

#### 328. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4549` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4549) · [Before (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4549)

```diff
-               St(`Error loading image ${Nt.src}`)
+               sZ(`Error loading image ${GZ.src}`)
```

#### 329. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4674` → after: `L4674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4674) · [Before (L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4674)

```diff
-           Lt = new kt.d(this, 15, !0);
+           yZ = new aZ.b(this, 15, !0);
```

#### 330. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4711` → after: `L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4711) · [Before (L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4711)

```diff
-         if (1 === this.webGLVersion) return void dt.d.Error("WebGL 1 does not support texture comparison.");
+         if (1 === this.webGLVersion) return void gZ.b.Error("WebGL 1 does not support texture comparison.");
```

#### 331. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4718` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4718) · [Before (L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4718)

```diff
-         const Bt = new Dt.b(rt);
+         const QZ = new NZ.e(fZ);
```

#### 332. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4729` → after: `L4729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4729) · [Before (L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4729)

```diff
-           (0, Kt.f)((() => {
+           (0, hZ.g)((() => {
```

#### 333. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4747` → after: `L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4747) · [Before (L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4747)

```diff
-             1 === St.c.Instances.length && nt.c.audioEngine && (nt.c.audioEngine.dispose(), nt.c.audioEngine = null);
+             1 === sZ.e.Instances.length && CZ.d.audioEngine && (CZ.d.audioEngine.dispose(), CZ.d.audioEngine = null);
```

#### 334. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4749` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4749) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4749)

```diff
-             Bt && "function" === typeof Bt.removeEventListener && (Bt.removeEventListener("blur", tt._onBlur), Bt.removeEventListener("focus", tt._onFocus)), rt && (rt.removeEventListener("focus", tt._onCanvasFocus), rt.removeEventListener("blur", tt._onCanvasBlur), rt.removeEven … [truncated]
+             QZ && "function" === typeof QZ.removeEventListener && (QZ.removeEventListener("blur", ZZ._onBlur), QZ.removeEventListener("focus", ZZ._onFocus)), fZ && (fZ.removeEventListener("focus", ZZ._onCanvasFocus), fZ.removeEventListener("blur", ZZ._onCanvasBlur), fZ.removeEven … [truncated]
```

#### 335. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4788)

```diff
-     var jt = Bt(43464);
+     var WZ = QZ(43920);
```

#### 336. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4809` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4809) · [Before (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4809)

```diff
-             Mt = new kt.d(this, Ut);
+             vZ = new aZ.b(this, KZ);
```

#### 337. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4840` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4840) · [Before (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4840)

```diff
-         const xt = new kt.d(this, 3);
+         const IZ = new aZ.b(this, 3);
```

#### 338. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4847` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4847) · [Before (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4847)

```diff
-           xt = new kt.d(this, 8);
+           IZ = new aZ.b(this, 8);
```

#### 339. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4851` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4851) · [Before (L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4851)

```diff
-         Ut === Dt.RGB && (Ut = Dt.RGBA), nt !== Dt.FLOAT || this._caps.textureFloatLinearFiltering ? nt !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? nt !== Dt.FLOAT || this._caps.textureFloatRender ? nt !== Dt.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
+         KZ === NZ.RGB && (KZ = NZ.RGBA), CZ !== NZ.FLOAT || this._caps.textureFloatLinearFiltering ? CZ !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? CZ !== NZ.FLOAT || this._caps.textureFloatRender ? CZ !== NZ.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
```

#### 340. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4855` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4855) · [Before (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4855)

```diff
-         if (!this.needPOTTextures || (0, jt.h)(xt.width) && (0, jt.h)(xt.height) || (Nt = !1), tt) this.updateRawCubeTexture(xt, tt, Bt, St, gt, Yt);
+         if (!this.needPOTTextures || (0, WZ.l)(IZ.width) && (0, WZ.l)(IZ.height) || (GZ = !1), ZZ) this.updateRawCubeTexture(IZ, ZZ, QZ, sZ, pZ, rZ);
```

#### 341. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4879` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4879) · [Before (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4879)

```diff
-         }(!this.needPOTTextures || (0, jt.h)(rt.width) && (0, jt.h)(rt.height)) && rt.generateMipMaps && 0 === Lt && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), rt.isReady = !0
+         }(!this.needPOTTextures || (0, WZ.l)(fZ.width) && (0, WZ.l)(fZ.height)) && fZ.generateMipMaps && 0 === yZ && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), fZ.isReady = !0
```

#### 342. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4895` → after: `L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4895) · [Before (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4895)

```diff
-             const gt = kt instanceof Promise ? await kt : kt,
+             const pZ = aZ instanceof Promise ? await aZ : aZ,
```

#### 343. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4922` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4922) · [Before (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4922)

```diff
-     var ct = Bt(43410);
+     var LZ = QZ(43860);
```

#### 344. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4941` → after: `L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4941) · [Before (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4941)

```diff
-       return Lt ? Nt || (Nt = (0, ct.j)(tt.type, 4 * rt * Bt)) : xt === dt.UNSIGNED_BYTE ? (Nt || (Nt = new Uint8Array(4 * rt * Bt)), xt = dt.UNSIGNED_BYTE) : (Nt || (Nt = new Float32Array(4 * rt * Bt)), xt = dt.FLOAT), gt && this.flushFramebuffer(), dt.readPixels(Yt, Dt, rt, Bt, … [truncated]
+       return yZ ? GZ || (GZ = (0, LZ.m)(ZZ.type, 4 * fZ * QZ)) : IZ === gZ.UNSIGNED_BYTE ? (GZ || (GZ = new Uint8Array(4 * fZ * QZ)), IZ = gZ.UNSIGNED_BYTE) : (GZ || (GZ = new Float32Array(4 * fZ * QZ)), IZ = gZ.FLOAT), pZ && this.flushFramebuffer(), gZ.readPixels(rZ, NZ, fZ, QZ, … [truncated]
```

#### 345. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4951` → after: `L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4951) · [Before (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4951)

```diff
-     }), (0, Bt(43492).e)();
+     }), (0, QZ(43952).e)();
```

#### 346. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4954-L4955` → after: `L4954-L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4954-L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4954-L4955) · [Before (L4954-L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4954-L4955)

```diff
-       const Bt = new kt.d(this, 12);
-       if (Bt.isCube = !0, 1 === this.webGLVersion) return dt.d.Error("Depth cube texture is not supported by WebGL 1."), Bt;
+       const QZ = new aZ.b(this, 12);
+       if (QZ.isCube = !0, 1 === this.webGLVersion) return gZ.b.Error("Depth cube texture is not supported by WebGL 1."), QZ;
```

#### 347. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4982` → after: `L4982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4982) · [Before (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4982)

```diff
-         const Bt = this.needPOTTextures ? (0, jt.f)(rt[0].width, this._caps.maxCubemapTextureSize) : rt[0].width,
+         const QZ = this.needPOTTextures ? (0, WZ.h)(fZ[0].width, this._caps.maxCubemapTextureSize) : fZ[0].width,
```

#### 348. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4991` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L4991) · [Before (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L4991)

```diff
-             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void dt.d.Warn("Cannot create canvas to resize texture.");
+             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void gZ.b.Warn("Cannot create canvas to resize texture.");
```

#### 349. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5003` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5003) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5003)

```diff
-     var yt = Bt(43475);
+     var XZ = QZ(43933);
```

#### 350. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5009) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5009)

```diff
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = tt, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, t … [truncated]
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ZZ, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, Z … [truncated]
```

#### 351. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5058` → after: `L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5058) · [Before (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5058)

```diff
-         return rt.isCube ? 6 * Bt + kt : rt.is3D ? 0 : Bt
+         return fZ.isCube ? 6 * QZ + aZ : fZ.is3D ? 0 : QZ
```

#### 352. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5080` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5080) · [Before (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5080)

```diff
-         Array.isArray(tt) ? this._textures = tt : this._textures = tt ? [tt] : null
+         Array.isArray(ZZ) ? this._textures = ZZ : this._textures = ZZ ? [ZZ] : null
```

#### 353. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5223) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5223)

```diff
-           Bt._bindUnboundFramebuffer(this._MSAAFramebuffer), kt.framebufferRenderbuffer(kt.FRAMEBUFFER, (0, yt.c)(tt.format) ? kt.DEPTH_STENCIL_ATTACHMENT : kt.DEPTH_ATTACHMENT, kt.RENDERBUFFER, St.getMSAARenderBuffer()), Bt._bindUnboundFramebuffer(rt)
+           QZ._bindUnboundFramebuffer(this._MSAAFramebuffer), aZ.framebufferRenderbuffer(aZ.FRAMEBUFFER, (0, XZ.b)(ZZ.format) ? aZ.DEPTH_STENCIL_ATTACHMENT : aZ.DEPTH_ATTACHMENT, aZ.RENDERBUFFER, sZ.getMSAARenderBuffer()), QZ._bindUnboundFramebuffer(fZ)
```

#### 354. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5277` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5277) · [Before (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5277)

```diff
-           const Nt = void 0 !== Bt ? tt.TEXTURE_CUBE_MAP_POSITIVE_X + Bt : tt.TEXTURE_2D;
+           const GZ = void 0 !== QZ ? ZZ.TEXTURE_CUBE_MAP_POSITIVE_X + QZ : ZZ.TEXTURE_2D;
```

#### 355. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5348-L5349` → after: `L5348-L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5348-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5348-L5349) · [Before (L5348-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5348-L5349)

```diff
-       const Yt = new kt.d(this, 12);
-       if (Yt.label = rt.label, !this._caps.depthTextureExtension) return dt.d.Error("Depth texture is not supported by your browser or hardware."), Yt;
+       const rZ = new aZ.b(this, 12);
+       if (rZ.label = fZ.label, !this._caps.depthTextureExtension) return gZ.b.Error("Depth texture is not supported by your browser or hardware."), rZ;
```

#### 356. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5357) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5357)

```diff
-         if (15 !== Dt.depthTextureFormat && 16 !== Dt.depthTextureFormat && 17 !== Dt.depthTextureFormat && 13 !== Dt.depthTextureFormat && 14 !== Dt.depthTextureFormat && 18 !== Dt.depthTextureFormat) return dt.d.Error(`Depth texture ${Dt.depthTextureFormat} format is not suppor … [truncated]
+         if (15 !== NZ.depthTextureFormat && 16 !== NZ.depthTextureFormat && 17 !== NZ.depthTextureFormat && 13 !== NZ.depthTextureFormat && 14 !== NZ.depthTextureFormat && 18 !== NZ.depthTextureFormat) return gZ.b.Error(`Depth texture ${NZ.depthTextureFormat} format is not suppor … [truncated]
```

#### 357. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5360) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5360)

```diff
-       const xt = (0, yt.c)(Yt.format),
+       const IZ = (0, XZ.b)(rZ.format),
```

#### 358. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5412` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5412) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5412)

```diff
-         gt = new kt.d(this, 5);
+         pZ = new aZ.b(this, 5);
```

#### 359. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5415)

```diff
-       1 !== St.type || this._caps.textureFloat || (St.type = 0, dt.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Nt.texParameteri(Nt.TEXTURE_CUBE_MAP, Nt.TEXTURE_MAG_FILTER, Lt.mag), Nt.texParameteri(Nt.TEXTURE_CUBE_MAP … [truncated]
+       1 !== sZ.type || this._caps.textureFloat || (sZ.type = 0, gZ.b.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), GZ.texParameteri(GZ.TEXTURE_CUBE_MAP, GZ.TEXTURE_MAG_FILTER, yZ.mag), GZ.texParameteri(GZ.TEXTURE_CUBE_MAP … [truncated]
```

#### 360. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5420-L5421` → after: `L5420-L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5420-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5420-L5421) · [Before (L5420-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5420-L5421)

```diff
-     var Tt = Bt(43495),
-       ut = Bt(43538);
+     var PZ = QZ(43961),
+       UZ = QZ(44006);
```

#### 361. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5433` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5433) · [Before (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5433)

```diff
-         if (xt ? tt.info.sphericalPolynomial && (Lt._sphericalPolynomial = tt.info.sphericalPolynomial) : Lt._sphericalPolynomial = Lt._sphericalPolynomial ?? new Tt.h, Lt._source = 9, this.getCaps().textureLOD) return void(gt && gt(Lt));
+         if (IZ ? ZZ.info.sphericalPolynomial && (yZ._sphericalPolynomial = ZZ.info.sphericalPolynomial) : yZ._sphericalPolynomial = yZ._sphericalPolynomial ?? new PZ.f, yZ._source = 9, this.getCaps().textureLOD) return void(pZ && pZ(yZ));
```

#### 362. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5439)

```diff
-         } = await Bt.e(369).then((() => Bt(55019))), Ut = [];
+         } = await QZ.e(369).then((() => QZ(55518))), KZ = [];
```

#### 363. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5446` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5446) · [Before (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5446)

```diff
-             ft = new kt.d(this, 2);
+             zZ = new aZ.b(this, 2);
```

#### 364. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5451) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5451)

```diff
-           } else dt.d.Warn("DDS is the only prefiltered cube map supported so far.");
+           } else gZ.b.Warn("DDS is the only prefiltered cube map supported so far.");
```

#### 365. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5453)

```diff
-           const Kt = new ut.e(rt);
+           const hZ = new UZ.d(fZ);
```

#### 366. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5463) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5463)

```diff
-       const kt = new Dt.b(Bt);
+       const aZ = new NZ.e(QZ);
```

#### 367. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5468)

```diff
-       const kt = new Dt.b(Bt);
+       const aZ = new NZ.e(QZ);
```

#### 368. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5482-L5483` → after: `L5482-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5482-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5482-L5483) · [Before (L5482-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5482-L5483)

```diff
-     qt || (qt = !0, nt.c.prototype.displayLoadingUI = function() {
-       if (!(0, Ut.m)()) return;
+     DZ || (DZ = !0, CZ.d.prototype.displayLoadingUI = function() {
+       if (!(0, KZ.k)()) return;
```

#### 369. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5486-L5487` → after: `L5486-L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5486-L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5486-L5487) · [Before (L5486-L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5486-L5487)

```diff
-     }, nt.c.prototype.hideLoadingUI = function() {
-       if (!(0, Ut.m)()) return;
+     }, CZ.d.prototype.hideLoadingUI = function() {
+       if (!(0, KZ.k)()) return;
```

#### 370. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5490) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5490)

```diff
-     }, Object.defineProperty(nt.c.prototype, "loadingScreen", {
+     }, Object.defineProperty(CZ.d.prototype, "loadingScreen", {
```

#### 371. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5492)

```diff
-         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = nt.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
+         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = CZ.d.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
```

#### 372. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5499` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5499) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5499)

```diff
-     }), Object.defineProperty(nt.c.prototype, "loadingUIText", {
+     }), Object.defineProperty(CZ.d.prototype, "loadingUIText", {
```

#### 373. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5505)

```diff
-     }), Object.defineProperty(nt.c.prototype, "loadingUIBackgroundColor", {
+     }), Object.defineProperty(CZ.d.prototype, "loadingUIBackgroundColor", {
```

#### 374. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5513` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5513) · [Before (L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5513)

```diff
-     zt || (zt = !0, nt.c.prototype.getInputElement = function() {
+     YZ || (YZ = !0, CZ.d.prototype.getInputElement = function() {
```

#### 375. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5515` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5515) · [Before (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5515)

```diff
-     }, nt.c.prototype.getDepthFunction = function() {
+     }, CZ.d.prototype.getDepthFunction = function() {
```

#### 376. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5517) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5517)

```diff
-     }, nt.c.prototype.setDepthFunction = function(tt) {
+     }, CZ.d.prototype.setDepthFunction = function(ZZ) {
```

#### 377. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5519` → after: `L5519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5519) · [Before (L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5519)

```diff
-     }, nt.c.prototype.setDepthFunctionToGreater = function() {
+     }, CZ.d.prototype.setDepthFunctionToGreater = function() {
```

#### 378. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5521` → after: `L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5521) · [Before (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5521)

```diff
-     }, nt.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
+     }, CZ.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
```

#### 379. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5523)

```diff
-     }, nt.c.prototype.setDepthFunctionToLess = function() {
+     }, CZ.d.prototype.setDepthFunctionToLess = function() {
```

#### 380. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5525) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5525)

```diff
-     }, nt.c.prototype.setDepthFunctionToLessOrEqual = function() {
+     }, CZ.d.prototype.setDepthFunctionToLessOrEqual = function() {
```

#### 381. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5527` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5527) · [Before (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5527)

```diff
-     }, nt.c.prototype.getDepthWrite = function() {
+     }, CZ.d.prototype.getDepthWrite = function() {
```

#### 382. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5529` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5529) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5529)

```diff
-     }, nt.c.prototype.setDepthWrite = function(tt) {
+     }, CZ.d.prototype.setDepthWrite = function(ZZ) {
```

#### 383. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5531` → after: `L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5531) · [Before (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5531)

```diff
-     }, nt.c.prototype.setAlphaConstants = function(tt, rt, Bt, kt) {
+     }, CZ.d.prototype.setAlphaConstants = function(ZZ, fZ, QZ, aZ) {
```

#### 384. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5533` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5533) · [Before (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5533)

```diff
-     }, nt.c.prototype.getAlphaMode = function() {
+     }, CZ.d.prototype.getAlphaMode = function() {
```

#### 385. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5536` → after: `L5536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5536) · [Before (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5536)

```diff
-     }, nt.c.prototype.getAlphaEquation = function() {
+     }, CZ.d.prototype.getAlphaEquation = function() {
```

#### 386. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5541) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5541)

```diff
-     lt || (lt = !0, nt.c.prototype.getStencilBuffer = function() {
+     OZ || (OZ = !0, CZ.d.prototype.getStencilBuffer = function() {
```

#### 387. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5543` → after: `L5543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5543) · [Before (L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5543)

```diff
-     }, nt.c.prototype.setStencilBuffer = function(tt) {
+     }, CZ.d.prototype.setStencilBuffer = function(ZZ) {
```

#### 388. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5545` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5545) · [Before (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5545)

```diff
-     }, nt.c.prototype.getStencilMask = function() {
+     }, CZ.d.prototype.getStencilMask = function() {
```

#### 389. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5547) · [Before (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5547)

```diff
-     }, nt.c.prototype.setStencilMask = function(tt) {
+     }, CZ.d.prototype.setStencilMask = function(ZZ) {
```

#### 390. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5549` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5549) · [Before (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5549)

```diff
-     }, nt.c.prototype.getStencilFunction = function() {
+     }, CZ.d.prototype.getStencilFunction = function() {
```

#### 391. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5551` → after: `L5551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5551) · [Before (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5551)

```diff
-     }, nt.c.prototype.getStencilBackFunction = function() {
+     }, CZ.d.prototype.getStencilBackFunction = function() {
```

#### 392. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5553)

```diff
-     }, nt.c.prototype.getStencilFunctionReference = function() {
+     }, CZ.d.prototype.getStencilFunctionReference = function() {
```

#### 393. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5555) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5555)

```diff
-     }, nt.c.prototype.getStencilFunctionMask = function() {
+     }, CZ.d.prototype.getStencilFunctionMask = function() {
```

#### 394. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5557` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5557) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5557)

```diff
-     }, nt.c.prototype.setStencilFunction = function(tt) {
+     }, CZ.d.prototype.setStencilFunction = function(ZZ) {
```

#### 395. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5559` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5559) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5559)

```diff
-     }, nt.c.prototype.setStencilBackFunction = function(tt) {
+     }, CZ.d.prototype.setStencilBackFunction = function(ZZ) {
```

#### 396. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5561` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5561) · [Before (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5561)

```diff
-     }, nt.c.prototype.setStencilFunctionReference = function(tt) {
+     }, CZ.d.prototype.setStencilFunctionReference = function(ZZ) {
```

#### 397. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5563` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5563) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5563)

```diff
-     }, nt.c.prototype.setStencilFunctionMask = function(tt) {
+     }, CZ.d.prototype.setStencilFunctionMask = function(ZZ) {
```

#### 398. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5565) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5565)

```diff
-     }, nt.c.prototype.getStencilOperationFail = function() {
+     }, CZ.d.prototype.getStencilOperationFail = function() {
```

#### 399. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5567)

```diff
-     }, nt.c.prototype.getStencilBackOperationFail = function() {
+     }, CZ.d.prototype.getStencilBackOperationFail = function() {
```

#### 400. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5569` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5569) · [Before (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5569)

```diff
-     }, nt.c.prototype.getStencilOperationDepthFail = function() {
+     }, CZ.d.prototype.getStencilOperationDepthFail = function() {
```

#### 401. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5571` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5571) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5571)

```diff
-     }, nt.c.prototype.getStencilBackOperationDepthFail = function() {
+     }, CZ.d.prototype.getStencilBackOperationDepthFail = function() {
```

#### 402. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5573` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5573) · [Before (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5573)

```diff
-     }, nt.c.prototype.getStencilOperationPass = function() {
+     }, CZ.d.prototype.getStencilOperationPass = function() {
```

#### 403. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5575` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5575) · [Before (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5575)

```diff
-     }, nt.c.prototype.getStencilBackOperationPass = function() {
+     }, CZ.d.prototype.getStencilBackOperationPass = function() {
```

#### 404. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5577` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5577) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5577)

```diff
-     }, nt.c.prototype.setStencilOperationFail = function(tt) {
+     }, CZ.d.prototype.setStencilOperationFail = function(ZZ) {
```

#### 405. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5579` → after: `L5579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5579) · [Before (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5579)

```diff
-     }, nt.c.prototype.setStencilBackOperationFail = function(tt) {
+     }, CZ.d.prototype.setStencilBackOperationFail = function(ZZ) {
```

#### 406. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5581` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5581) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5581)

```diff
-     }, nt.c.prototype.setStencilOperationDepthFail = function(tt) {
+     }, CZ.d.prototype.setStencilOperationDepthFail = function(ZZ) {
```

#### 407. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5583` → after: `L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5583) · [Before (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5583)

```diff
-     }, nt.c.prototype.setStencilBackOperationDepthFail = function(tt) {
+     }, CZ.d.prototype.setStencilBackOperationDepthFail = function(ZZ) {
```

#### 408. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5585` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5585) · [Before (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5585)

```diff
-     }, nt.c.prototype.setStencilOperationPass = function(tt) {
+     }, CZ.d.prototype.setStencilOperationPass = function(ZZ) {
```

#### 409. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5587` → after: `L5587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5587) · [Before (L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5587)

```diff
-     }, nt.c.prototype.setStencilBackOperationPass = function(tt) {
+     }, CZ.d.prototype.setStencilBackOperationPass = function(ZZ) {
```

#### 410. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5589` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5589) · [Before (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5589)

```diff
-     }, nt.c.prototype.cacheStencilState = function() {
+     }, CZ.d.prototype.cacheStencilState = function() {
```

#### 411. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5591)

```diff
-     }, nt.c.prototype.restoreStencilState = function() {
+     }, CZ.d.prototype.restoreStencilState = function() {
```

#### 412. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5593` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5593) · [Before (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5593)

```diff
-     }), (0, Qt.b)();
+     }), (0, JZ.c)();
```

#### 413. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5595) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5595)

```diff
-     ot || (ot = !0, nt.c.prototype.createDepthStencilTexture = function(tt, rt, Bt) {
+     FZ || (FZ = !0, CZ.d.prototype.createDepthStencilTexture = function(ZZ, fZ, QZ) {
```

#### 414. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5602` → after: `L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5602) · [Before (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5602)

```diff
-     var et = Bt(43575);
+     var TZ = QZ(44064);
```

#### 415. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5604` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5604) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5604)

```diff
-     Ht || (Ht = !0, (0, et.n)(), nt.c.prototype._loadFileAsync = async function(tt, rt, Bt) {
+     RZ || (RZ = !0, (0, TZ.r)(), CZ.d.prototype._loadFileAsync = async function(ZZ, fZ, QZ) {
```

#### 416. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5618` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5618) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5618)

```diff
-       })(tt) && dt.d.Warn(`Extension with the name '${tt}' already exists`), vt.set(tt, rt)
+       })(ZZ) && gZ.b.Warn(`Extension with the name '${ZZ}' already exists`), mZ.set(ZZ, fZ)
```

#### 417. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5622) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5622)

```diff
-       "image/ktx" !== rt && "image/ktx2" !== rt || (tt = ".ktx"), vt.has(tt) || (tt.endsWith(".ies") && It(".ies", (async () => await Bt.e(372).then((() => Bt(55030))).then((tt => new tt._IESTextureLoader)))), tt.endsWith(".dds") && It(".dds", (async () => await Bt.e(370).then((( … [truncated]
+       "image/ktx" !== fZ && "image/ktx2" !== fZ || (ZZ = ".ktx"), mZ.has(ZZ) || (ZZ.endsWith(".ies") && lZ(".ies", (async () => await QZ.e(372).then((() => QZ(55523))).then((ZZ => new ZZ._IESTextureLoader)))), ZZ.endsWith(".dds") && lZ(".dds", (async () => await QZ.e(370).then((( … [truncated]
```

#### 418. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5627` → after: `L5627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5627) · [Before (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5627)

```diff
-     Rt || (Rt = !0, nt.c.GetCompatibleTextureLoader = Gt);
+     wZ || (wZ = !0, CZ.d.GetCompatibleTextureLoader = xZ);
```

#### 419. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5637) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5637)

```diff
-   43372: (tt, rt, Bt) => {
+   43821: (ZZ, fZ, QZ) => {
```

#### 420. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5639` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5639) · [Before (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5639)

```diff
-       c: () => St
+       e: () => sZ
```

#### 421. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5641` → after: `L5641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5641) · [Before (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5641)

```diff
-     var kt = Bt(43367);
+     var aZ = QZ(43819);
```

#### 422. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5650` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5650) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5650)

```diff
-     St.Instances = [], St.OnEnginesDisposedObservable = new kt.c, St._LastCreatedScene = null, St.UseFallbackTexture = !0, St.FallbackTexture = ""
+     sZ.Instances = [], sZ.OnEnginesDisposedObservable = new aZ.e, sZ._LastCreatedScene = null, sZ.UseFallbackTexture = !0, sZ.FallbackTexture = ""
```

#### 423. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5652` → after: `L5652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5652) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5652)

```diff
-   43437: (tt, rt, Bt) => {
+   43882: (ZZ, fZ, QZ) => {
```

#### 424. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5654` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5654) · [Before (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5654)

```diff
-       d: () => kt
+       e: () => aZ
```

#### 425. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5670) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5670)

```diff
-   43399: (tt, rt, Bt) => {
+   43843: (ZZ, fZ, QZ) => {
```

#### 426. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5687` → after: `L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5687) · [Before (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5687)

```diff
-   43406: (tt, rt, Bt) => {
+   43857: (ZZ, fZ, QZ) => {
```

#### 427. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5691-L5694` → after: `L5691-L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5691-L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5691-L5692) · [Before (L5691-L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5691-L5694)

```diff
-       h: () => Mt,
-       j: () => Ut,
-       l: () => it,
-       n: () => Kt,
+       k: () => vZ,
+       m: () => KZ,
```

#### 428. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5696-L5697` → after: `L5694-L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5694-L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5694-L5695) · [Before (L5696-L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5696-L5697)

```diff
-       q: () => Dt,
-       u: () => dt,
+       r: () => hZ,
+       v: () => IZ,
```

#### 429. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5699` → after: `L5697-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5697-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5697-L5699) · [Before (L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5699)

```diff
-       y: () => Lt
+       B: () => gZ,
+       E: () => rZ,
+       G: () => yZ
```

#### 430. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5739)

```diff
-         const St = rt.ort();
+         const sZ = fZ.AfZ();
```

#### 431. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5835` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5835) · [Before (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5835)

```diff
-         this._cacheMatrix(tt, rt) && (this.engine.setMatrices(this._uniforms[tt], rt.ort()) || (this._valueCache[tt] = null))
+         this._cacheMatrix(ZZ, fZ) && (this.engine.setMatrices(this._uniforms[ZZ], fZ.AfZ()) || (this._valueCache[ZZ] = null))
```

#### 432. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5884` → after: `L5884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5884) · [Before (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5884)

```diff
-     var St = Bt(43410);
+     var sZ = QZ(43860);
```

#### 433. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5982` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5982) · [Before (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5982)

```diff
-       return ft((0, St.d)(tt, Bt, kt), rt, Nt, gt)
+       return zZ((0, sZ.f)(ZZ, QZ, aZ), fZ, GZ, pZ)
```

#### 434. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L5991) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L5991)

```diff
-         throw new Error(`Something went wrong while creating a gl ${rt} shader object. gl error=${St}, gl isContextLost=${Bt.isContextLost()}, _contextWasLost=${kt}`)
+         throw new Error(`Something went wrong while creating a gl ${fZ} shader object. gl error=${sZ}, gl isContextLost=${QZ.isContextLost()}, _contextWasLost=${aZ}`)
```

#### 435. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6009` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6009) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6009)

```diff
-   43380: (tt, rt, Bt) => {
+   43827: (ZZ, fZ, QZ) => {
```

#### 436. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6013-L6018` → after: `L6013-L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6013-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6013-L6018) · [Before (L6013-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6013-L6018)

```diff
-     var kt = Bt(43388),
-       St = Bt(43406),
-       Nt = Bt(43433),
-       gt = Bt(43447),
-       Lt = Bt(43394),
-       Yt = Bt(43404);
+     var aZ = QZ(43830),
+       sZ = QZ(43857),
+       GZ = QZ(43878),
+       pZ = QZ(43908),
+       yZ = QZ(43838),
+       rZ = QZ(43852);
```

#### 437. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6059-L6066` → after: `L6059-L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6059-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6059-L6066) · [Before (L6059-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6059-L6066)

```diff
-     var nt = Bt(43453),
-       Ut = Bt(43464),
-       Mt = Bt(43468),
-       it = Bt(43362),
-       Wt = Bt(43410),
-       ft = Bt(43402),
-       Kt = Bt(43475),
-       Zt = Bt(43445);
+     var CZ = QZ(43911),
+       KZ = QZ(43920),
+       vZ = QZ(43925),
+       uZ = QZ(43814),
+       qZ = QZ(43860),
+       zZ = QZ(43850),
+       hZ = QZ(43933),
+       oZ = QZ(43900);
```

#### 438. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6068` → after: `L6068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6068) · [Before (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6068)

```diff
-     class Qt extends Nt.c {
+     class JZ extends GZ.d {
```

#### 439. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6132` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6132) · [Before (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6132)

```diff
-               (0, St.x)(this._gl)
+               (0, sZ.E)(this._gl)
```

#### 440. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6134) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6134)

```diff
-               tt.preventDefault(), this._contextWasLost = !0, (0, St.x)(this._gl), Lt.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+               ZZ.preventDefault(), this._contextWasLost = !0, (0, sZ.E)(this._gl), yZ.b.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
```

#### 441. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6158-L6161` → after: `L6158-L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6158-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6158-L6161) · [Before (L6158-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6158-L6161)

```diff
-         this._shaderProcessor = this.webGLVersion > 1 ? new xt : new Dt;
-         const gt = `Babylon.js v${Qt.Version}`;
-         Lt.d.Log(gt + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", gt);
-         const Yt = (0, St.y)(this._gl);
+         this._shaderProcessor = this.webGLVersion > 1 ? new IZ : new NZ;
+         const pZ = `Babylon.js v${JZ.Version}`;
+         yZ.b.Log(pZ + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", pZ);
+         const rZ = (0, sZ.G)(this._gl);
```

#### 442. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6244)

```diff
-         if (this._caps.blendParametersPerTarget = !!rt, this._alphaState = new Zt.d(this._caps.blendParametersPerTarget), rt && (this._gl.blendEquationSeparateIndexed = rt.blendEquationSeparateiOES.bind(rt), this._gl.blendEquationIndexed = rt.blendEquationiOES.bind(rt), this._gl. … [truncated]
+         if (this._caps.blendParametersPerTarget = !!fZ, this._alphaState = new oZ.c(this._caps.blendParametersPerTarget), fZ && (this._gl.blendEquationSeparateIndexed = fZ.blendEquationSeparateiOES.bind(fZ), this._gl.blendEquationIndexed = fZ.blendEquationiOES.bind(fZ), this._gl. … [truncated]
```

#### 443. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6378) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6378)

```diff
-             if (void 0 !== Bt && (0, Kt.k)(Bt)) {
+             if (void 0 !== QZ && (0, hZ.f)(QZ)) {
```

#### 444. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6380` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6380) · [Before (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6380)

```diff
-               void 0 !== Bt && (0, Kt.o)(Bt) ? (Qt._TempClearColorUint32[0] = 255 * tt.r, Qt._TempClearColorUint32[1] = 255 * tt.g, Qt._TempClearColorUint32[2] = 255 * tt.b, Qt._TempClearColorUint32[3] = 255 * tt.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Qt._TempClearColorUin … [truncated]
+               void 0 !== QZ && (0, hZ.i)(QZ) ? (JZ._TempClearColorUint32[0] = 255 * ZZ.r, JZ._TempClearColorUint32[1] = 255 * ZZ.g, JZ._TempClearColorUint32[2] = 255 * ZZ.b, JZ._TempClearColorUint32[3] = 255 * ZZ.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, JZ._TempClearColorUin … [truncated]
```

#### 445. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6388-L6389` → after: `L6388-L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6388-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6388-L6389) · [Before (L6388-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6388-L6389)

```diff
-         if ((0, Kt.k)(Bt)) {
-           const Bt = (0, Kt.o)(kt),
+         if ((0, hZ.f)(QZ)) {
+           const QZ = (0, hZ.i)(aZ),
```

#### 446. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6412` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6412) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6412)

```diff
-         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = tt, this._integerMRTAttachmentsMask = !tt.isMulti && tt.texture && (0, Kt.k)(tt.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Yt._frameb … [truncated]
+         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ZZ, this._integerMRTAttachmentsMask = !ZZ.isMulti && ZZ.texture && (0, hZ.f)(ZZ.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(rZ._frameb … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6417` → after: `L6417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6417) · [Before (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6417)

```diff
-           tt.is3D && (tt.texture.width === dt.width && tt.texture.height === dt.height && tt.texture.depth === dt.depth || Lt.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
+           ZZ.is3D && (ZZ.texture.width === gZ.width && ZZ.texture.height === gZ.height && ZZ.texture.depth === gZ.depth || yZ.b.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
```

#### 448. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6481` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6481) · [Before (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6481)

```diff
-         const kt = new nt.b(Bt);
+         const aZ = new CZ.e(QZ);
```

#### 449. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6492` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6492) · [Before (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6492)

```diff
-           St = new nt.b(kt);
+           sZ = new CZ.e(aZ);
```

#### 450. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6679` → after: `L6679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6679) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6679)

```diff
-         rt && rt.program && (rt.program.__SPECTOR_rebuildProgram = null, (0, ft.m)(rt), this._gl && (this._currentProgram === rt.program && this._setProgram(null), this._gl.deleteProgram(rt.program)))
+         fZ && fZ.program && (fZ.program.__SPECTOR_rebuildProgram = null, (0, zZ.k)(fZ), this._gl && (this._currentProgram === fZ.program && this._setProgram(null), this._gl.deleteProgram(fZ.program)))
```

#### 451. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6682` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6682) · [Before (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6682)

```diff
-         return (0, Wt.e)(tt, this.isNDCHalfZRange, this.useReverseDepthBuffer, this.useExactSrgbConversions)
+         return (0, qZ.g)(ZZ, this.isNDCHalfZRange, this.useReverseDepthBuffer, this.useExactSrgbConversions)
```

#### 452. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6687-L6688` → after: `L6687-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6687-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6687-L6688) · [Before (L6687-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6687-L6688)

```diff
-         const Ut = "string" === typeof tt ? tt : tt.vertexToken || tt.vertexSource || tt.vertexElement || tt.vertex,
-           Mt = "string" === typeof tt ? tt : tt.fragmentToken || tt.fragmentSource || tt.fragmentElement || tt.fragment,
+         const KZ = "string" === typeof ZZ ? ZZ : ZZ.vertexToken || ZZ.vertexSource || ZZ.vertexElement || ZZ.vertex,
+           vZ = "string" === typeof ZZ ? ZZ : ZZ.fragmentToken || ZZ.fragmentSource || ZZ.fragmentElement || ZZ.fragment,
```

#### 453. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6698)

```diff
-         this._gl && (0, St.y)(this._gl);
+         this._gl && (0, sZ.G)(this._gl);
```

#### 454. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6707-L6708` → after: `L6707-L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6707-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6707-L6708) · [Before (L6707-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6707-L6708)

```diff
-         const gt = (0, St.y)(this._gl);
-         return gt._contextWasLost = this._contextWasLost, gt.validateShaderPrograms = this.validateShaderPrograms, (0, St.q)(tt, rt, Bt, kt || this._gl, Nt)
+         const pZ = (0, sZ.G)(this._gl);
+         return pZ._contextWasLost = this._contextWasLost, pZ.validateShaderPrograms = this.validateShaderPrograms, (0, sZ.x)(ZZ, fZ, QZ, aZ || this._gl, GZ)
```

#### 455. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6712-L6713` → after: `L6712-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6712-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6712-L6713) · [Before (L6712-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6712-L6713)

```diff
-         const Lt = (0, St.y)(this._gl);
-         return Lt._contextWasLost = this._contextWasLost, Lt.validateShaderPrograms = this.validateShaderPrograms, (0, St.u)(tt, rt, Bt, kt, Nt || this._gl, gt)
+         const yZ = (0, sZ.G)(this._gl);
+         return yZ._contextWasLost = this._contextWasLost, yZ.validateShaderPrograms = this.validateShaderPrograms, (0, sZ.B)(ZZ, fZ, QZ, aZ, GZ || this._gl, pZ)
```

#### 456. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6720` → after: `L6720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6720) · [Before (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6720)

```diff
-           (0, St.y)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+           (0, sZ.G)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
```

#### 457. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6722` → after: `L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6722) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6722)

```diff
-         const rt = (0, St.p)(this._gl, tt);
+         const fZ = (0, sZ.v)(this._gl, ZZ);
```

#### 458. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6728` → after: `L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6728) · [Before (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6728)

```diff
-         return (0, St.h)(tt, this._gl, this.validateShaderPrograms)
+         return (0, sZ.k)(ZZ, this._gl, this.validateShaderPrograms)
```

#### 459. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6731-L6732` → after: `L6731-L6732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6731-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6731-L6732) · [Before (L6731-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6731-L6732)

```diff
-         const nt = (0, St.y)(this._gl);
-         return nt._contextWasLost = this._contextWasLost, nt.validateShaderPrograms = this.validateShaderPrograms, nt._createShaderProgramInjection = this._createShaderProgram.bind(this), nt.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), nt.createShader … [truncated]
+         const CZ = (0, sZ.G)(this._gl);
+         return CZ._contextWasLost = this._contextWasLost, CZ.validateShaderPrograms = this.validateShaderPrograms, CZ._createShaderProgramInjection = this._createShaderProgram.bind(this), CZ.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), CZ.createShader … [truncated]
```

#### 460. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6739` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6739) · [Before (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6739)

```diff
-         return !this._isDisposed && (0, St.j)(tt, this._gl, this.validateShaderPrograms)
+         return !this._isDisposed && (0, sZ.m)(ZZ, this._gl, this.validateShaderPrograms)
```

#### 461. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6761` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6761) · [Before (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6761)

```diff
-         (tt = null !== tt && (0, gt.c)(tt) ? tt.effect : tt) && tt !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(tt), this._currentEffect = tt, tt.onBind && tt.onBind(tt), tt._onBindObservable && tt._onBindObservable.notifyObse … [truncated]
+         (ZZ = null !== ZZ && (0, pZ.b)(ZZ) ? ZZ.effect : ZZ) && ZZ !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(ZZ), this._currentEffect = ZZ, ZZ.onBind && ZZ.onBind(ZZ), ZZ._onBindObservable && ZZ._onBindObservable.notifyObse … [truncated]
```

#### 462. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6924-L6926` → after: `L6924-L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6924-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6924-L6926) · [Before (L6924-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6924-L6926)

```diff
-         void 0 !== rt && "object" === typeof rt ? (Bt = !!rt.generateMipMaps, Nt = !!rt.createMipMaps, gt = void 0 === rt.type ? 0 : rt.type, Yt = void 0 === rt.samplingMode ? 3 : rt.samplingMode, Dt = void 0 === rt.format ? 5 : rt.format, dt = void 0 !== rt.useSRGBBuffer && rt.u … [truncated]
-         const Wt = (0, Kt.g)(Dt),
-           ft = (0, Kt.c)(Dt),
+         void 0 !== fZ && "object" === typeof fZ ? (QZ = !!fZ.generateMipMaps, GZ = !!fZ.createMipMaps, pZ = void 0 === fZ.type ? 0 : fZ.type, rZ = void 0 === fZ.samplingMode ? 3 : fZ.samplingMode, NZ = void 0 === fZ.format ? 5 : fZ.format, gZ = void 0 !== fZ.useSRGBBuffer && fZ.u … [truncated]
+         const qZ = (0, hZ.e)(NZ),
+           zZ = (0, hZ.b)(NZ),
```

#### 463. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6928` → after: `L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6928) · [Before (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6928)

```diff
-           Xt = new it.d(this, St),
+           nZ = new uZ.b(this, sZ),
```

#### 464. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6946` → after: `L6946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6946) · [Before (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6946)

```diff
-           if (tt = (0, Kt.g)(Xt.format) ? this._setupFramebufferDepthAttachments((0, Kt.c)(Xt.format), 19 !== Xt.format, Xt.width, Xt.height, xt, Xt.format, !0) : this._createRenderBuffer(Xt.width, Xt.height, xt, -1, this._getRGBABufferInternalSizedFormat(Xt.type, Xt.format, Xt._ … [truncated]
+           if (ZZ = (0, hZ.e)(nZ.format) ? this._setupFramebufferDepthAttachments((0, hZ.b)(nZ.format), 19 !== nZ.format, nZ.width, nZ.height, IZ, nZ.format, !0) : this._createRenderBuffer(nZ.width, nZ.height, IZ, -1, this._getRGBABufferInternalSizedFormat(nZ.type, nZ.format, nZ._ … [truncated]
```

#### 465. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6981` → after: `L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L6981) · [Before (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L6981)

```diff
-             const tt = new it.d(this, 2);
+             const ZZ = new uZ.b(this, 2);
```

#### 466. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7140-L7141` → after: `L7140-L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7140-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7140-L7141) · [Before (L7140-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7140-L7141)

```diff
-           xt = Math.min(dt, this.needPOTTextures ? (0, Ut.f)(kt.width, dt) : kt.width),
-           nt = Math.min(dt, this.needPOTTextures ? (0, Ut.f)(kt.height, dt) : kt.height),
+           IZ = Math.min(gZ, this.needPOTTextures ? (0, KZ.h)(aZ.width, gZ) : aZ.width),
+           CZ = Math.min(gZ, this.needPOTTextures ? (0, KZ.h)(aZ.height, gZ) : aZ.height),
```

#### 467. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7185` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7185) · [Before (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7185)

```diff
-         this._currentProgram !== tt && ((0, St.n)(tt, this._gl), this._currentProgram = tt)
+         this._currentProgram !== ZZ && ((0, sZ.r)(ZZ, this._gl), this._currentProgram = ZZ)
```

#### 468. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7207` → after: `L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7207) · [Before (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7207)

```diff
-           if (this._activateCurrentTexture(), rt && rt.isMultiview) throw Lt.d.Error(["_bindTextureDirectly called with a multiview texture!", tt, rt]), "_bindTextureDirectly called with a multiview texture!";
+           if (this._activateCurrentTexture(), fZ && fZ.isMultiview) throw yZ.b.Error(["_bindTextureDirectly called with a multiview texture!", ZZ, fZ]), "_bindTextureDirectly called with a multiview texture!";
```

#### 469. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7294` → after: `L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7294) · [Before (L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7294)

```diff
-         (0, Yt.m)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
+         (0, rZ.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
```

#### 470. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7605` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7605) · [Before (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7605)

```diff
-           if (gt.length < dt) return Lt.d.Error(`Data buffer is too small to store the read pixels (${gt.length} should be more than ${dt})`), Promise.resolve(gt)
+           if (pZ.length < gZ) return yZ.b.Error(`Data buffer is too small to store the read pixels (${pZ.length} should be more than ${gZ})`), Promise.resolve(pZ)
```

#### 471. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7618` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7618) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7618)

```diff
-           const tt = Nt.c._CreateCanvas(1, 1),
+           const ZZ = GZ.d._CreateCanvas(1, 1),
```

#### 472. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7628` → after: `L7628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7628) · [Before (L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7628)

```diff
-           const tt = Nt.c._CreateCanvas(1, 1),
+           const ZZ = GZ.d._CreateCanvas(1, 1),
```

#### 473. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7701` → after: `L7701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7701) · [Before (L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7701)

```diff
-     }], Qt._ConcatenateShader = Wt.d, Qt._IsSupported = null, Qt._HasMajorPerformanceCaveat = null
+     }], JZ._ConcatenateShader = qZ.f, JZ._IsSupported = null, JZ._HasMajorPerformanceCaveat = null
```

#### 474. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7703` → after: `L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7703) · [Before (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7703)

```diff
-   43697: (tt, rt, Bt) => {
+   44175: (ZZ, fZ, QZ) => {
```

#### 475. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7706` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7706) · [Before (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7706)

```diff
-         c: () => St
+         b: () => sZ
```

#### 476. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7714` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7714) · [Before (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7714)

```diff
-   43690: (tt, rt, Bt) => {
+   44168: (ZZ, fZ, QZ) => {
```

#### 477. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7717-L7718` → after: `L7717-L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7717-L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7717-L7718) · [Before (L7717-L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7717-L7718)

```diff
-       d: () => Nt,
-       g: () => St
+       e: () => GZ,
+       h: () => sZ
```

#### 478. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7739` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7739) · [Before (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7739)

```diff
-   43687: (tt, rt, Bt) => {
+   44163: (ZZ, fZ, QZ) => {
```

#### 479. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7743` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7743) · [Before (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7743)

```diff
-       g: () => Lt
+       i: () => yZ
```

#### 480. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7745` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7745) · [Before (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7745)

```diff
-     var kt = Bt(43504);
+     var aZ = QZ(43968);
```

#### 481. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7755` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7755) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7755)

```diff
-         super(tt, rt), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new kt.k(Bt, St)
+         super(ZZ, fZ), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new aZ.j(QZ, sZ)
```

#### 482. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7771` → after: `L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7771) · [Before (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7771)

```diff
-   43741: (tt, rt, Bt) => {
+   44229: (ZZ, fZ, QZ) => {
```

#### 483. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7773` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7773) · [Before (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7773)

```diff
-       b: () => Ut
+       e: () => KZ
```

#### 484. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7775-L7783` → after: `L7775-L7783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7775-L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7775-L7783) · [Before (L7775-L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7775-L7783)

```diff
-     var kt = Bt(43543),
-       St = Bt(43548),
-       Nt = Bt(43504),
-       gt = Bt(43572),
-       Lt = Bt(43732),
-       Yt = Bt(43643),
-       Dt = Bt(43531),
-       dt = Bt(43714),
-       xt = Bt(43558);
+     var aZ = QZ(44015),
+       sZ = QZ(44024),
+       GZ = QZ(43968),
+       pZ = QZ(44058),
+       yZ = QZ(44209),
+       rZ = QZ(44130),
+       NZ = QZ(43998),
+       gZ = QZ(44189),
+       IZ = QZ(44045);
```

#### 485. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7786` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7786) · [Before (L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7786)

```diff
-         let Bt, nt, Ut, Mt, it, Wt, ft, Kt, Zt, Xt, Qt, wt, ht, Ot = Lt.d,
+         let QZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ = yZ.e,
```

#### 486. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7828` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7828) · [Before (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7828)

```diff
-             return (0, kt.b)(this, rt, "f")
+             return (0, aZ.e)(this, fZ, "f")
```

#### 487. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7831` → after: `L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7831) · [Before (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7831)

```diff
-             (0, kt.c)(this, rt, tt, "f")
+             (0, aZ.f)(this, fZ, ZZ, "f")
```

#### 488. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7876` → after: `L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7876) · [Before (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7876)

```diff
-             super(Bt, St, !1), this.diffuse = ((0, kt.k)(this, jt), (0, kt.k)(this, Pt, new gt.c(1, 1, 1))), this.specular = ((0, kt.k)(this, ct), (0, kt.k)(this, bt, new gt.c(1, 1, 1))), this.falloffType = ((0, kt.k)(this, mt), (0, kt.k)(this, yt, tt.FALLOFF_DEFAULT)), this.inte … [truncated]
+             super(QZ, sZ, !1), this.diffuse = ((0, aZ.i)(this, WZ), (0, aZ.i)(this, SZ, new pZ.c(1, 1, 1))), this.specular = ((0, aZ.i)(this, LZ), (0, aZ.i)(this, eZ, new pZ.c(1, 1, 1))), this.falloffType = ((0, aZ.i)(this, MZ), (0, aZ.i)(this, XZ, ZZ.FALLOFF_DEFAULT)), this.inte … [truncated]
```

#### 489. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7888` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7888) · [Before (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7888)

```diff
-               this.transferToEffect(Bt, Nt), this.diffuse.scaleToRef(tt, gt.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", gt.i.Color3[0], this.range, Nt), kt && (this.specular.scaleToRef(tt, gt.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", gt. … [truncated]
+               this.transferToEffect(QZ, GZ), this.diffuse.scaleToRef(ZZ, pZ.j.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", pZ.j.Color3[0], this.range, GZ), aZ && (this.specular.scaleToRef(ZZ, pZ.j.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", pZ. … [truncated]
```

#### 490. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7906` → after: `L7906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7906) · [Before (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7906)

```diff
-             super._syncParentEnabledState(), this.Irt() || this._resyncMeshes()
+             super._syncParentEnabledState(), this.efZ() || this._resyncMeshes()
```

#### 491. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7909` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7909) · [Before (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7909)

```diff
-             super.Wy(tt), this._resyncMeshes()
+             super.yE(ZZ), this._resyncMeshes()
```

#### 492. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7919` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7919) · [Before (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7919)

```diff
-             return Nt.o.Zero()
+             return GZ.l.Zero()
```

#### 493. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7933` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7933) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7933)

```diff
-             if (this.ert().stopAnimation(this), this._parentContainer) {
+             if (this.WfZ().stopAnimation(this), this._parentContainer) {
```

#### 494. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7937-L7938` → after: `L7937-L7938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7937-L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7937-L7938) · [Before (L7937-L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7937-L7938)

```diff
-             for (const Bt of this.ert().meshes) Bt._removeLightSource(this, !0);
-             this._uniformBuffer.dispose(), this.ert().removeLight(this), super.dispose(tt, rt)
+             for (const QZ of this.WfZ().meshes) QZ._removeLightSource(this, !0);
+             this._uniformBuffer.dispose(), this.WfZ().removeLight(this), super.dispose(ZZ, fZ)
```

#### 495. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7948` → after: `L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7948) · [Before (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7948)

```diff
-             const kt = tt.GetConstructorFromName(this.getTypeID(), rt, this.ert());
+             const aZ = ZZ.GetConstructorFromName(this.getTypeID(), fZ, this.WfZ());
```

#### 496. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7950-L7951` → after: `L7950-L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7950-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7950-L7951) · [Before (L7950-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7950-L7951)

```diff
-             const St = xt.c.Clone(kt, this);
-             return rt && (St.name = rt), Bt && (St.parent = Bt), St.Wy(this.isEnabled()), this.onClonedObservable.notifyObservers(St), St
+             const sZ = IZ.b.Clone(aZ, this);
+             return fZ && (sZ.name = fZ), QZ && (sZ.parent = QZ), sZ.yE(this.isEnabled()), this.onClonedObservable.notifyObservers(sZ), sZ
```

#### 497. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7954` → after: `L7954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7954) · [Before (L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7954)

```diff
-             const tt = xt.c.Serialize(this);
+             const ZZ = IZ.b.Serialize(this);
```

#### 498. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7963) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7963)

```diff
-             return xt.c.AppendSerializedAnimations(this, tt), tt.Kn = this.serializeAnimationRanges(), tt.isEnabled = this.isEnabled(), tt
+             return IZ.b.AppendSerializedAnimations(this, ZZ), ZZ.PC = this.serializeAnimationRanges(), ZZ.isEnabled = this.isEnabled(), ZZ
```

#### 499. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7966) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7966)

```diff
-             const kt = Lt.d.Construct("Light_Type_" + tt, rt, Bt);
+             const aZ = yZ.e.Construct("Light_Type_" + ZZ, fZ, QZ);
```

#### 500. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7973` → after: `L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7973) · [Before (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7973)

```diff
-             const Nt = xt.c.Parse(St, rt, Bt, kt);
+             const GZ = IZ.b.Parse(sZ, fZ, QZ, aZ);
```

#### 501. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7977` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7977) · [Before (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7977)

```diff
-                   kt = (0, Dt.b)("BABYLON.Animation");
+                   aZ = (0, NZ.e)("BABYLON.Animation");
```

#### 502. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7980` → after: `L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7980) · [Before (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7980)

```diff
-               Lt.d.ParseAnimationRanges(Nt, rt, Bt)
+               yZ.e.ParseAnimationRanges(GZ, fZ, QZ)
```

#### 503. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7982` → after: `L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L7982) · [Before (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L7982)

```diff
-             return rt.autoAnimate && Bt.beginAnimation(Nt, rt.autoAnimateFrom, rt.autoAnimateTo, rt.autoAnimateLoop, rt.autoAnimateSpeed || 1), void 0 !== rt.isEnabled && Nt.Wy(rt.isEnabled), Nt._onParsed(rt, Bt, kt), Nt
+             return fZ.autoAnimate && QZ.beginAnimation(GZ, fZ.autoAnimateFrom, fZ.autoAnimateTo, fZ.autoAnimateLoop, fZ.autoAnimateSpeed || 1), void 0 !== fZ.isEnabled && GZ.yE(fZ.isEnabled), GZ._onParsed(fZ, QZ, aZ), GZ
```

#### 504. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8019` → after: `L8019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8019) · [Before (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8019)

```diff
-               for (const tt of this.ert().meshes) tt._resyncLightSource(this)
+               for (const ZZ of this.WfZ().meshes) ZZ._resyncLightSource(this)
```

#### 505. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8022` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8022) · [Before (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8022)

```diff
-             for (const tt of this.ert().meshes) - 1 !== tt.lightSources.indexOf(this) && tt._markSubMeshesAsLightDirty()
+             for (const ZZ of this.WfZ().meshes) - 1 !== ZZ.lightSources.indexOf(this) && ZZ._markSubMeshesAsLightDirty()
```

#### 506. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8025` → after: `L8025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8025) · [Before (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8025)

```diff
-             this._photometricScale = this._getPhotometricScale(), this.ert().resetCachedMaterial()
+             this._photometricScale = this._getPhotometricScale(), this.WfZ().resetCachedMaterial()
```

#### 507. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8065-L8066` → after: `L8065-L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8065-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8065-L8066) · [Before (L8065-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8065-L8066)

```diff
-             const tt = this.ert();
-             0 != this._renderPriority && (tt.requireLightSorting = !0), this.ert().sortLightsByPriority()
+             const ZZ = this.WfZ();
+             0 != this._renderPriority && (ZZ.requireLightSorting = !0), this.WfZ().sortLightsByPriority()
```

#### 508. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8076` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8076) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8076)

```diff
-           Bt = [(0, St.k)()], nt = [(0, St.k)()], Ut = [(0, St.G)()], Mt = [(0, St.G)()], it = [(0, St.G)()], Wt = [(0, St.G)()], ft = [(0, St.G)()], Kt = [(0, St.G)()], Zt = [(0, St.d)("_reorderLightsInScene")], Xt = [(0, St.G)("shadowEnabled")], Qt = [(0, St.G)("excludeWithLaye … [truncated]
+           QZ = [(0, sZ.l)()], CZ = [(0, sZ.l)()], KZ = [(0, sZ.B)()], vZ = [(0, sZ.B)()], uZ = [(0, sZ.B)()], qZ = [(0, sZ.B)()], zZ = [(0, sZ.B)()], hZ = [(0, sZ.B)()], oZ = [(0, sZ.d)("_reorderLightsInScene")], nZ = [(0, sZ.B)("shadowEnabled")], JZ = [(0, sZ.B)("excludeWithLaye … [truncated]
```

#### 509. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8086` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8086) · [Before (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8086)

```diff
-           }, null, jt), (0, kt.g)(tt, null, Wt, {
+           }, null, WZ), (0, aZ.h)(ZZ, null, qZ, {
```

#### 510. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8096` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8096) · [Before (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8096)

```diff
-           }, null, jt), (0, kt.g)(tt, null, ft, {
+           }, null, WZ), (0, aZ.h)(ZZ, null, zZ, {
```

#### 511. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8106` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8106) · [Before (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8106)

```diff
-           }, null, jt), (0, kt.g)(tt, null, Zt, {
+           }, null, WZ), (0, aZ.h)(ZZ, null, oZ, {
```

#### 512. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8119` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8119) · [Before (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8119)

```diff
-           }, Tt, ut), (0, kt.g)(null, null, Bt, {
+           }, PZ, UZ), (0, aZ.h)(null, null, QZ, {
```

#### 513. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8132` → after: `L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8132) · [Before (L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8132)

```diff
-           }, Pt, ct), (0, kt.g)(null, null, nt, {
+           }, SZ, LZ), (0, aZ.h)(null, null, CZ, {
```

#### 514. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8145` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8145) · [Before (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8145)

```diff
-           }, bt, mt), (0, kt.g)(null, null, Ut, {
+           }, eZ, MZ), (0, aZ.h)(null, null, KZ, {
```

#### 515. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8158` → after: `L8158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8158) · [Before (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8158)

```diff
-           }, yt, Ft), (0, kt.g)(null, null, Mt, {
+           }, XZ, dZ), (0, aZ.h)(null, null, vZ, {
```

#### 516. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8171` → after: `L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8171) · [Before (L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8171)

```diff
-           }, pt, st), (0, kt.g)(null, null, Kt, {
+           }, EZ, tZ), (0, aZ.h)(null, null, hZ, {
```

#### 517. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8184` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8184) · [Before (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8184)

```diff
-           }, Ct, Vt), (0, kt.g)(null, null, Xt, {
+           }, iZ, HZ), (0, aZ.h)(null, null, nZ, {
```

#### 518. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8197` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8197) · [Before (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8197)

```diff
-           }, Jt, At), (0, kt.g)(null, null, Qt, {
+           }, kZ, VZ), (0, aZ.h)(null, null, JZ, {
```

#### 519. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8210` → after: `L8210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8210) · [Before (L8210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8210)

```diff
-           }, qt, zt), (0, kt.g)(null, null, wt, {
+           }, DZ, YZ), (0, aZ.h)(null, null, cZ, {
```

#### 520. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8223` → after: `L8223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8223) · [Before (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8223)

```diff
-           }, lt, ot), (0, kt.g)(null, null, ht, {
+           }, OZ, FZ), (0, aZ.h)(null, null, bZ, {
```

#### 521. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8242` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8242) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8242)

```diff
-         })(), tt.FALLOFF_DEFAULT = dt.c.FALLOFF_DEFAULT, tt.FALLOFF_PHYSICAL = dt.c.FALLOFF_PHYSICAL, tt.FALLOFF_GLTF = dt.c.FALLOFF_GLTF, tt.FALLOFF_STANDARD = dt.c.FALLOFF_STANDARD, tt.LIGHTMAP_DEFAULT = dt.c.LIGHTMAP_DEFAULT, tt.LIGHTMAP_SPECULAR = dt.c.LIGHTMAP_SPECULAR, tt.L … [truncated]
+         })(), ZZ.FALLOFF_DEFAULT = gZ.b.FALLOFF_DEFAULT, ZZ.FALLOFF_PHYSICAL = gZ.b.FALLOFF_PHYSICAL, ZZ.FALLOFF_GLTF = gZ.b.FALLOFF_GLTF, ZZ.FALLOFF_STANDARD = gZ.b.FALLOFF_STANDARD, ZZ.LIGHTMAP_DEFAULT = gZ.b.LIGHTMAP_DEFAULT, ZZ.LIGHTMAP_SPECULAR = gZ.b.LIGHTMAP_SPECULAR, ZZ.L … [truncated]
```

#### 522. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8253` → after: `L8253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8253) · [Before (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8253)

```diff
-             super(tt, Bt, St), this.groundColor = (0, kt.k)(this, Yt, new gt.c(0, 0, 0)), this.direction = ((0, kt.k)(this, Dt), (0, kt.k)(this, dt, void 0)), (0, kt.k)(this, xt), this.direction = rt || Nt.o.Up()
+             super(ZZ, QZ, sZ), this.groundColor = (0, aZ.i)(this, rZ, new pZ.c(0, 0, 0)), this.direction = ((0, aZ.i)(this, NZ), (0, aZ.i)(this, gZ, void 0)), (0, aZ.i)(this, IZ), this.direction = fZ || GZ.l.Up()
```

#### 523. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8262` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8262) · [Before (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8262)

```diff
-             return this.direction = Nt.o.Normalize(tt.subtract(Nt.o.Zero())), this.direction
+             return this.direction = GZ.l.Normalize(ZZ.subtract(GZ.l.Zero())), this.direction
```

#### 524. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8268` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8268) · [Before (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8268)

```diff
-             const Bt = Nt.o.Normalize(this.direction);
+             const QZ = GZ.l.Normalize(this.direction);
```

#### 525. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8272` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8272) · [Before (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8272)

```diff
-             const Bt = Nt.o.Normalize(this.direction);
+             const QZ = GZ.l.Normalize(this.direction);
```

#### 526. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8276` → after: `L8276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8276) · [Before (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8276)

```diff
-             return this._worldMatrix || (this._worldMatrix = Nt.b.Identity()), this._worldMatrix
+             return this._worldMatrix || (this._worldMatrix = GZ.c.Identity()), this._worldMatrix
```

#### 527. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8286` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8286) · [Before (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8286)

```diff
-           rt = [(0, St.k)()], Bt = [(0, St.C)()], (0, kt.g)(null, null, rt, {
+           fZ = [(0, sZ.l)()], QZ = [(0, sZ.A)()], (0, aZ.h)(null, null, fZ, {
```

#### 528. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8299` → after: `L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8299) · [Before (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8299)

```diff
-           }, Yt, Dt), (0, kt.g)(null, null, Bt, {
+           }, rZ, NZ), (0, aZ.h)(null, null, QZ, {
```

#### 529. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8321` → after: `L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8321) · [Before (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8321)

```diff
-     Mt || (Mt = !0, Lt.d.AddNodeConstructor("Light_Type_3", ((tt, rt) => () => new Ut(tt, Nt.o.Zero(), rt))), (0, Dt.f)("BABYLON.HemisphericLight", Ut))
+     vZ || (vZ = !0, yZ.e.AddNodeConstructor("Light_Type_3", ((ZZ, fZ) => () => new KZ(ZZ, GZ.l.Zero(), fZ))), (0, NZ.h)("BABYLON.HemisphericLight", KZ))
```

#### 530. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8323` → after: `L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8323) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8323)

```diff
-   43714: (tt, rt, Bt) => {
+   44189: (ZZ, fZ, QZ) => {
```

#### 531. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8325` → after: `L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8325) · [Before (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8325)

```diff
-       c: () => kt
+       b: () => aZ
```

#### 532. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8334` → after: `L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8334) · [Before (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8334)

```diff
-   43538: (tt, rt, Bt) => {
+   44006: (ZZ, fZ, QZ) => {
```

#### 533. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8336` → after: `L8336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8336) · [Before (L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8336)

```diff
-       e: () => Mt
+       d: () => vZ
```

#### 534. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8338-L8343` → after: `L8338-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8338-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8338-L8343) · [Before (L8338-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8338-L8343)

```diff
-     var kt = Bt(43543),
-       St = Bt(43548),
-       Nt = Bt(43367),
-       gt = Bt(43504),
-       Lt = Bt(43372),
-       Yt = Bt(43555);
+     var aZ = QZ(44015),
+       sZ = QZ(44024),
+       GZ = QZ(43819),
+       pZ = QZ(43968),
+       yZ = QZ(43821),
+       rZ = QZ(44039);
```

#### 535. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8358` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8358) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8358)

```diff
-       Htt(tt) {
+       MZZ(ZZ) {
```

#### 536. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8438` → after: `L8438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8438) · [Before (L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8438)

```diff
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Dt.Zero(), this._cachedBaseSize = Dt.Zero(), this._initialSamplingMode = 2, this._texture = dt._IsR … [truncated]
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = NZ.Zero(), this._cachedBaseSize = NZ.Zero(), this._initialSamplingMode = 2, this._texture = gZ._IsR … [truncated]
```

#### 537. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8471-L8472` → after: `L8471-L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8471-L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8471-L8472) · [Before (L8471-L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8471-L8472)

```diff
-     var xt, nt = Bt(43558),
-       Ut = Bt(43417);
+     var IZ, CZ = QZ(44045),
+       KZ = QZ(43862);
```

#### 538. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8548` → after: `L8548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8548) · [Before (L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8548)

```diff
-           this._texture ? this._texture.isCube = tt : this._isCube = tt
+           this._texture ? this._texture.isCube = ZZ : this._isCube = ZZ
```

#### 539. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8573` → after: `L8573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8573) · [Before (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8573)

```diff
-           this.ert()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))
+           this.WfZ()?.markAllMaterialsAsDirty(1, (ZZ => ZZ.hasTexture(this)))
```

#### 540. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8579` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8579) · [Before (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8579)

```diff
-           tt !== this.isRGBD && (this._texture && (this._texture._isRGBD = tt), this.ert()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
+           ZZ !== this.isRGBD && (this._texture && (this._texture._isRGBD = ZZ), this.WfZ()?.markAllMaterialsAsDirty(1, (ZZ => ZZ.hasTexture(this))))
```

#### 541. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8609` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8609) · [Before (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8609)

```diff
-           return this._uid || (this._uid = (0, Yt.c)()), this._uid
+           return this._uid || (this._uid = (0, rZ.e)()), this._uid
```

#### 542. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8618` → after: `L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8618) · [Before (L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8618)

```diff
-           this._onDisposeObserver && this.Hrt.remove(this._onDisposeObserver), this._onDisposeObserver = this.Hrt.add(tt)
+           this._onDisposeObserver && this.SfZ.remove(this._onDisposeObserver), this._onDisposeObserver = this.SfZ.add(ZZ)
```

#### 543. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8631` → after: `L8631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8631) · [Before (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8631)

```diff
-           super(null), this.uniqueId = ((0, kt.k)(this, Vt), (0, kt.k)(this, Tt, void 0)), this.name = ((0, kt.k)(this, ut), (0, kt.k)(this, Jt, void 0)), this.displayName = ((0, kt.k)(this, At), (0, kt.k)(this, qt, void 0)), this.metadata = ((0, kt.k)(this, zt), (0, kt.k)(this,  … [truncated]
+           super(null), this.uniqueId = ((0, aZ.i)(this, HZ), (0, aZ.i)(this, PZ, void 0)), this.name = ((0, aZ.i)(this, UZ), (0, aZ.i)(this, kZ, void 0)), this.displayName = ((0, aZ.i)(this, VZ), (0, aZ.i)(this, DZ, void 0)), this.metadata = ((0, aZ.i)(this, YZ), (0, aZ.i)(this,  … [truncated]
```

#### 544. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8633` → after: `L8633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8633) · [Before (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8633)

```diff
-         ert() {
+         WfZ() {
```

#### 545. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8640` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8640) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8640)

```diff
-           return gt.b.IdentityReadOnly
+           return pZ.c.IdentityReadOnly
```

#### 546. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8643` → after: `L8643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8643) · [Before (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8643)

```diff
-           return gt.b.IdentityReadOnly
+           return pZ.c.IdentityReadOnly
```

#### 547. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8677` → after: `L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8677) · [Before (L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8677)

```diff
-           const tt = this.ert();
+           const ZZ = this.WfZ();
```

#### 548. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8740` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8740) · [Before (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8740)

```diff
-           this.Hrt.notifyObservers(this), this.Hrt.clear(), this.metadata = null, super.dispose()
+           this.SfZ.notifyObservers(this), this.SfZ.clear(), this.metadata = null, super.dispose()
```

#### 549. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8745-L8746` → after: `L8745-L8746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8745-L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8745-L8746) · [Before (L8745-L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8745-L8746)

```diff
-           const rt = nt.c.Serialize(this);
-           return nt.c.AppendSerializedAnimations(this, rt), rt
+           const fZ = CZ.b.Serialize(this);
+           return CZ.b.AppendSerializedAnimations(this, fZ), fZ
```

#### 550. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8767` → after: `L8767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8767) · [Before (L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8767)

```diff
-         rt = [(0, St.G)()], Bt = [(0, St.G)()], Dt = [(0, St.G)()], xt = [(0, St.G)()], Ut = [(0, St.G)("hasAlpha")], Mt = [(0, St.G)("getAlphaFromRGB")], it = [(0, St.G)()], Wt = [(0, St.G)("coordinatesIndex")], ft = [(0, St.G)()], Kt = [(0, St.G)("coordinatesMode")], Zt = [(0,  … [truncated]
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], NZ = [(0, sZ.B)()], IZ = [(0, sZ.B)()], KZ = [(0, sZ.B)("hasAlpha")], vZ = [(0, sZ.B)("getAlphaFromRGB")], uZ = [(0, sZ.B)()], qZ = [(0, sZ.B)("coordinatesIndex")], zZ = [(0, sZ.B)()], hZ = [(0, sZ.B)("coordinatesMode")], oZ = [(0,  … [truncated]
```

#### 551. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8777` → after: `L8777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8777) · [Before (L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8777)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, Xt, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, nZ, {
```

#### 552. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8787` → after: `L8787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8787) · [Before (L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8787)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, ht, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, bZ, {
```

#### 553. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8797` → after: `L8797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8797) · [Before (L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8797)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, Ot, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, AZ, {
```

#### 554. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8807` → after: `L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8807) · [Before (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8807)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, jt, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, WZ, {
```

#### 555. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8817` → after: `L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8817) · [Before (L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8817)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, Pt, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, SZ, {
```

#### 556. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8827` → after: `L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8827) · [Before (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8827)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, mt, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, MZ, {
```

#### 557. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8837` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8837) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8837)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, yt, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, XZ, {
```

#### 558. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8847` → after: `L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8847) · [Before (L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8847)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, Ft, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, dZ, {
```

#### 559. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8857` → after: `L8857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8857) · [Before (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8857)

```diff
-         }, null, Vt), (0, kt.g)(tt, null, pt, {
+         }, null, HZ), (0, aZ.h)(ZZ, null, EZ, {
```

#### 560. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8867` → after: `L8867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8867) · [Before (L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8867)

```diff
-         }, null, Vt), (0, kt.g)(null, null, rt, {
+         }, null, HZ), (0, aZ.h)(null, null, fZ, {
```

#### 561. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8880` → after: `L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8880) · [Before (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8880)

```diff
-         }, Tt, ut), (0, kt.g)(null, null, Bt, {
+         }, PZ, UZ), (0, aZ.h)(null, null, QZ, {
```

#### 562. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8893` → after: `L8893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8893) · [Before (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8893)

```diff
-         }, Jt, At), (0, kt.g)(null, null, Dt, {
+         }, kZ, VZ), (0, aZ.h)(null, null, NZ, {
```

#### 563. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8906` → after: `L8906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8906) · [Before (L8906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8906)

```diff
-         }, qt, zt), (0, kt.g)(null, null, xt, {
+         }, DZ, YZ), (0, aZ.h)(null, null, IZ, {
```

#### 564. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8919` → after: `L8919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8919) · [Before (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8919)

```diff
-         }, lt, ot), (0, kt.g)(null, null, Ut, {
+         }, OZ, FZ), (0, aZ.h)(null, null, KZ, {
```

#### 565. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8932` → after: `L8932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8932) · [Before (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8932)

```diff
-         }, et, Ht), (0, kt.g)(null, null, Mt, {
+         }, TZ, RZ), (0, aZ.h)(null, null, vZ, {
```

#### 566. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8945` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8945) · [Before (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8945)

```diff
-         }, vt, It), (0, kt.g)(null, null, it, {
+         }, mZ, lZ), (0, aZ.h)(null, null, uZ, {
```

#### 567. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8958` → after: `L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8958) · [Before (L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8958)

```diff
-         }, Gt, Rt), (0, kt.g)(null, null, Wt, {
+         }, xZ, wZ), (0, aZ.h)(null, null, qZ, {
```

#### 568. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8971` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8971) · [Before (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8971)

```diff
-         }, Et, tr), (0, kt.g)(null, null, ft, {
+         }, jZ, BZ), (0, aZ.h)(null, null, zZ, {
```

#### 569. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8984` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8984) · [Before (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8984)

```diff
-         }, rr, Br), (0, kt.g)(null, null, Kt, {
+         }, Zf, ff), (0, aZ.h)(null, null, hZ, {
```

#### 570. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8997` → after: `L8997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L8997) · [Before (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L8997)

```diff
-         }, kr, Sr), (0, kt.g)(null, null, Qt, {
+         }, Qf, af), (0, aZ.h)(null, null, JZ, {
```

#### 571. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9010` → after: `L9010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9010) · [Before (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9010)

```diff
-         }, Nr, gr), (0, kt.g)(null, null, wt, {
+         }, sf, Gf), (0, aZ.h)(null, null, cZ, {
```

#### 572. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9023` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9023) · [Before (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9023)

```diff
-         }, Lr, Yr), (0, kt.g)(null, null, ct, {
+         }, pf, yf), (0, aZ.h)(null, null, LZ, {
```

#### 573. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9036` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9036) · [Before (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9036)

```diff
-         }, Dr, dr), (0, kt.g)(null, null, bt, {
+         }, rf, Nf), (0, aZ.h)(null, null, eZ, {
```

#### 574. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9049` → after: `L9049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9049) · [Before (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9049)

```diff
-         }, xr, nr), (0, kt.g)(null, null, st, {
+         }, gf, If), (0, aZ.h)(null, null, tZ, {
```

#### 575. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9070` → after: `L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9070) · [Before (L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9070)

```diff
-     (xt = Mt.prototype).forceSphericalPolynomialsRecompute ?? (xt.forceSphericalPolynomialsRecompute = (0, Ut.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Mt.prototype, "sphericalPolynomial") || Object.defineProperty(Mt.prototype, "sph … [truncated]
+     (IZ = vZ.prototype).forceSphericalPolynomialsRecompute ?? (IZ.forceSphericalPolynomialsRecompute = (0, KZ.g)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(vZ.prototype, "sphericalPolynomial") || Object.defineProperty(vZ.prototype, "sph … [truncated]
```

#### 576. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9072` → after: `L9072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9072) · [Before (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9072)

```diff
-   43362: (tt, rt, Bt) => {
+   43814: (ZZ, fZ, QZ) => {
```

#### 577. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9074` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9074) · [Before (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9074)

```diff
-       d: () => gt
+       b: () => pZ
```

#### 578. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9076` → after: `L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9076) · [Before (L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9076)

```diff
-     var kt, St = Bt(43367);
+     var aZ, sZ = QZ(43819);
```

#### 579. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9153` → after: `L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9153) · [Before (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9153)

```diff
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
```

#### 580. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9230` → after: `L9230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9230) · [Before (L9230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9230)

```diff
-   43475: (tt, rt, Bt) => {
+   43933: (ZZ, fZ, QZ) => {
```

#### 581. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9247-L9250` → after: `L9247-L9250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9247-L9250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9247-L9250) · [Before (L9247-L9250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9247-L9250)

```diff
-       c: () => gt,
-       g: () => kt,
-       k: () => St,
-       o: () => Nt
+       b: () => pZ,
+       e: () => aZ,
+       f: () => sZ,
+       i: () => GZ
```

#### 582. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9253` → after: `L9253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9253) · [Before (L9253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9253)

```diff
-   43784: (tt, rt, Bt) => {
+   44279: (ZZ, fZ, QZ) => {
```

#### 583. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9260-L9261` → after: `L9260-L9261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9260-L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9260-L9261) · [Before (L9260-L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9260-L9261)

```diff
-     var kt = Bt(43666),
-       St = Bt(43504);
+     var aZ = QZ(44152),
+       sZ = QZ(43968);
```

#### 584. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9295-L9296` → after: `L9295-L9296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9295-L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9295-L9296) · [Before (L9295-L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9295-L9296)

```diff
-         const Nt = kt.e.ert()?.floatingOriginOffset || St.o.ZeroReadOnly;
-         tt.setFloat4(rt, Bt.normal.x, Bt.normal.y, Bt.normal.z, Bt.d + St.o.Dot(Bt.normal, Nt))
+         const GZ = aZ.b.WfZ()?.floatingOriginOffset || sZ.l.ZeroReadOnly;
+         ZZ.setFloat4(fZ, QZ.normal.x, QZ.normal.y, QZ.normal.z, QZ.d + sZ.l.Dot(QZ.normal, GZ))
```

#### 585. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9300` → after: `L9300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9300) · [Before (L9300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9300)

```diff
-   43447: (tt, rt, Bt) => {
+   43908: (ZZ, fZ, QZ) => {
```

#### 586. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9305` → after: `L9305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9305) · [Before (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9305)

```diff
-       c: () => kt
+       b: () => aZ
```

#### 587. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9308` → after: `L9308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9308) · [Before (L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9308)

```diff
-   43768: (tt, rt, Bt) => {
+   44264: (ZZ, fZ, QZ) => {
```

#### 588. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9312` → after: `L9312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9312) · [Before (L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9312)

```diff
-     var kt = Bt(43430);
+     var aZ = QZ(43875);
```

#### 589. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9329-L9330` → after: `L9329-L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9329-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9329-L9330) · [Before (L9329-L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9329-L9330)

```diff
-           tt ? rt.dispose() : kt.b.SetImmediate((() => {
-             rt.eW().onEndFrameObservable.addOnce((() => {
+           ZZ ? fZ.dispose() : aZ.c.SetImmediate((() => {
+             fZ.qJ().onEndFrameObservable.addOnce((() => {
```

#### 590. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9339` → after: `L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9339) · [Before (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9339)

```diff
-   43402: (tt, rt, Bt) => {
+   43850: (ZZ, fZ, QZ) => {
```

#### 591. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9341` → after: `L9341-L9342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9341-L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9341-L9342) · [Before (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9341)

```diff
-       e: () => xt,
+       b: () => IZ,
+       f: () => KZ,
```

#### 592. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9343-L9344` → after: `L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9344) · [Before (L9343-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9343-L9344)

```diff
-       j: () => Dt,
-       m: () => dt
+       k: () => gZ
```

#### 593. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9346-L9351` → after: `L9346-L9351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9346-L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9346-L9351) · [Before (L9346-L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9346-L9351)

```diff
-     var kt = Bt(43404),
-       St = Bt(43406),
-       Nt = Bt(43399),
-       gt = Bt(43394),
-       Lt = Bt(43421),
-       Yt = Bt(43410);
+     var aZ = QZ(43852),
+       sZ = QZ(43857),
+       GZ = QZ(43843),
+       pZ = QZ(43838),
+       yZ = QZ(43868),
+       rZ = QZ(43860);
```

#### 594. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9354` → after: `L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9354) · [Before (L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9354)

```diff
-       return (0, St.y)(rt).cachedPipelines[tt]
+       return (0, sZ.G)(fZ).cachedPipelines[ZZ]
```

#### 595. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9361` → after: `L9361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9361) · [Before (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9361)

```diff
-         const tt = (0, St.y)(Bt),
+         const ZZ = (0, sZ.G)(QZ),
```

#### 596. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9369-L9370` → after: `L9369-L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9369-L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9369-L9370) · [Before (L9369-L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9369-L9370)

```diff
-       const xt = (0, kt.m)() ? gt?.getHostDocument() : null;
-       Dt = "string" === typeof rt ? rt : "string" === typeof rt.vertexSource ? "source:" + rt.vertexSource : "string" === typeof rt.vertexElement ? xt?.getElementById(rt.vertexElement) || rt.vertexElement : rt.vertex || rt, dt = "string" === typeof rt ? rt : "string" === typeof r … [truncated]
+       const IZ = (0, aZ.k)() ? pZ?.getHostDocument() : null;
+       NZ = "string" === typeof fZ ? fZ : "string" === typeof fZ.vertexSource ? "source:" + fZ.vertexSource : "string" === typeof fZ.vertexElement ? IZ?.getElementById(fZ.vertexElement) || fZ.vertexElement : fZ.vertex || fZ, gZ = "string" === typeof fZ ? fZ : "string" === typeof f … [truncated]
```

#### 597. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9375-L9376` → after: `L9375-L9376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9375-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9375-L9376) · [Before (L9375-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9375-L9376)

```diff
-             (0, Lt.h)(tt), (0, Lt.m)(kt, tt, ((kt, dt) => {
-               Yt && (Yt._vertexSourceCodeBeforeMigration = dt), Bt && (kt = Bt("vertex", kt)), tt.isFragment = !0, (0, Lt.m)(Dt, tt, ((gt, Dt) => {
+             (0, yZ.e)(ZZ), (0, yZ.h)(aZ, ZZ, ((aZ, gZ) => {
+               rZ && (rZ._vertexSourceCodeBeforeMigration = gZ), QZ && (aZ = QZ("vertex", aZ)), ZZ.isFragment = !0, (0, yZ.h)(NZ, ZZ, ((pZ, NZ) => {
```

#### 598. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9378` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9378) · [Before (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9378)

```diff
-                 const dt = (0, Lt.d)(kt, gt, tt);
+                 const gZ = (0, yZ.c)(aZ, pZ, ZZ);
```

#### 599. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9416` → after: `L9416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9416) · [Before (L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9416)

```diff
-       if (dt = "." === tt[0] || "/" === tt[0] || tt.indexOf("http") > -1 ? tt : Nt.c.GetShadersRepository(gt) + tt, !(Lt = Lt || Yt.g)) throw new Error("loadFileInjection is not defined");
+       if (gZ = "." === ZZ[0] || "/" === ZZ[0] || ZZ.indexOf("http") > -1 ? ZZ : GZ.c.GetShadersRepository(pZ) + ZZ, !(yZ = yZ || rZ.j)) throw new Error("loadFileInjection is not defined");
```

#### 600. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9421` → after: `L9421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9421) · [Before (L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9421)

```diff
-         const Nt = tt.context ? (0, St.y)(tt.context) : null;
+         const GZ = ZZ.context ? (0, sZ.G)(ZZ.context) : null;
```

#### 601. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9430` → after: `L9430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9430) · [Before (L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9430)

```diff
-         throw gt.d.Error("Error compiling effect"), Nt
+         throw pZ.b.Error("Error compiling effect"), GZ
```

#### 602. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9434` → after: `L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9434) · [Before (L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9434)

```diff
-   43388: (tt, rt, Bt) => {
+   43830: (ZZ, fZ, QZ) => {
```

#### 603. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9438-L9442` → after: `L9438-L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9438-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9438-L9442) · [Before (L9438-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9438-L9442)

```diff
-     var kt = Bt(43367),
-       St = Bt(43394),
-       Nt = Bt(43399),
-       gt = Bt(43402),
-       Lt = Bt(43430);
+     var aZ = QZ(43819),
+       sZ = QZ(43838),
+       GZ = QZ(43843),
+       pZ = QZ(43850),
+       yZ = QZ(43875);
```

#### 604. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9450` → after: `L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9450) · [Before (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9450)

```diff
-       get Irt() {
+       get efZ() {
```

#### 605. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9454` → after: `L9454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9454) · [Before (L9454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9454)

```diff
-         return this._onBindObservable || (this._onBindObservable = new kt.c), this._onBindObservable
+         return this._onBindObservable || (this._onBindObservable = new aZ.e), this._onBindObservable
```

#### 606. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9470` → after: `L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9470) · [Before (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9470)

```diff
-         this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new kt.c, this.onErrorObservable = new kt.c, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationF … [truncated]
+         this.defines = "", this.onCompiled = null, this.onError = null, this.onBind = null, this.uniqueId = 0, this.onCompileObservable = new aZ.e, this.onErrorObservable = new aZ.e, this._onBindObservable = null, this._isDisposed = !1, this._refCount = 1, this._bonesComputationF … [truncated]
```

#### 607. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9481` → after: `L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9481) · [Before (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9481)

```diff
-         "WEBGL2" === this._engine.shaderPlatformName && (ft = (0, gt.j)(Wt, this._engine._gl) ?? ft), this._attributeLocationByName = {}, this.uniqueId = Yt._UniqueIdSeed++, ft ? (this._pipelineContext = ft, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
+         "WEBGL2" === this._engine.shaderPlatformName && (zZ = (0, pZ.h)(qZ, this._engine._gl) ?? zZ), this._attributeLocationByName = {}, this.uniqueId = rZ._UniqueIdSeed++, zZ ? (this._pipelineContext = zZ, this._pipelineContext.setEngine(this._engine), this._onRenderingStateCom … [truncated]
```

#### 608. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9483-L9484` → after: `L9483-L9484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9483-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9483-L9484) · [Before (L9483-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9483-L9484)

```diff
-             Bt = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${rt}`);
-           tt && "string" === typeof tt.stack && (Bt.stack = `${Bt.message}\nCaused by: ${tt.stack}`), this._processCompilationErrors(Bt)
+             QZ = new Error(`Effect async shader preparation failed for "${String(this.name)}": ${fZ}`);
+           ZZ && "string" === typeof ZZ.stack && (QZ.stack = `${QZ.message}\nCaused by: ${ZZ.stack}`), this._processCompilationErrors(QZ)
```

#### 609. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9486` → after: `L9486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9486) · [Before (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9486)

```diff
-           this._onReleaseEffectsObserver = null, this.Irt || this.dispose(!0)
+           this._onReleaseEffectsObserver = null, this.efZ || this.dispose(!0)
```

#### 610. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9511` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9511) · [Before (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9511)

```diff
-         (0, gt.e)(St, this.name, this._processFinalCode, ((tt, Bt) => {
+         (0, pZ.b)(sZ, this.name, this._processFinalCode, ((ZZ, QZ) => {
```

#### 611. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9526` → after: `L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9526) · [Before (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9526)

```diff
-         return !!this._engine.Irt || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
+         return !!this._engine.efZ || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
```

#### 612. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9581` → after: `L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9581) · [Before (L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9581)

```diff
-         (0, Lt.f)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (rt => {
+         (0, yZ.g)((() => this._isReadyInternal() || this._isDisposed), (() => {}), (fZ => {
```

#### 613. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9627` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9627) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9627)

```diff
-           const tt = this.eW().scenes;
+           const ZZ = this.qJ().scenes;
```

#### 614. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9651-L9652` → after: `L9651-L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9651-L9652) · [Before (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9651-L9652)

```diff
-           this._pipelineContext = (0, gt.h)({
-             existingPipelineContext: tt ? rt : null,
+           this._pipelineContext = (0, pZ.f)({
+             existingPipelineContext: ZZ ? fZ : null,
```

#### 615. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9679` → after: `L9679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9679) · [Before (L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9679)

```diff
-             kt.length >= rt && (St = `Offending line [${rt}] in ${Bt?"fragment":"vertex"} code: ${kt[rt-1]}`)
+             aZ.length >= fZ && (sZ = `Offending line [${fZ}] in ${QZ?"fragment":"vertex"} code: ${aZ[fZ-1]}`)
```

#### 616. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9689` → after: `L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9689) · [Before (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9689)

```diff
-         if (St.d.Error("Unable to compile effect:"), St.d.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), St.d.Error(`Attributes: ${Bt.join(" ")}`), St.d.Error("Defines:\n" + this.defines), Yt.LogShaderCodeOnCompilationError) {
+         if (sZ.b.Error("Unable to compile effect:"), sZ.b.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), sZ.b.Error(`Attributes: ${QZ.join(" ")}`), sZ.b.Error("Defines:\n" + this.defines), rZ.LogShaderCodeOnCompilationError) {
```

#### 617. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9692` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9692) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9692)

```diff
-           this._pipelineContext?._getVertexShaderCode() && ([tt, rt] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), tt && (St.d.Error("Vertex code:"), St.d.Error(tt))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
+           this._pipelineContext?._getVertexShaderCode() && ([ZZ, fZ] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), ZZ && (sZ.b.Error("Vertex code:"), sZ.b.Error(ZZ))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
```

#### 618. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9694` → after: `L9694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9694) · [Before (L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9694)

```diff
-         St.d.Error("Error: " + this._compilationError);
+         sZ.b.Error("Error: " + this._compilationError);
```

#### 619. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9701` → after: `L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9701) · [Before (L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9701)

```diff
-         rt && (this._pipelineContext = rt, this._isReady = !0, Nt()), kt ? (this._pipelineContext = null, kt.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, St.d.Error("Trying next fallback."), this.defines = kt.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
+         fZ && (this._pipelineContext = fZ, this._isReady = !0, GZ()), aZ ? (this._pipelineContext = null, aZ.hasMoreFallbacks ? (this._allFallbacksProcessed = !1, sZ.b.Error("Trying next fallback."), this.defines = aZ.reduce(this.defines, this), this._prepareEffect()) : (this._al … [truncated]
```

#### 620. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9861` → after: `L9861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9861) · [Before (L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9861)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, gt.m)(this._pipelineContext), this._engine._r … [truncated]
+         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, pZ.k)(this._pipelineContext), this._engine._r … [truncated]
```

#### 621. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9865` → after: `L9865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9865) · [Before (L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9865)

```diff
-         rt && (Nt.c.GetShadersStore(kt)[`${tt}PixelShader`] = rt), Bt && (Nt.c.GetShadersStore(kt)[`${tt}VertexShader`] = Bt)
+         fZ && (GZ.c.GetShadersStore(aZ)[`${ZZ}PixelShader`] = fZ), QZ && (GZ.c.GetShadersStore(aZ)[`${ZZ}VertexShader`] = QZ)
```

#### 622. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9873` → after: `L9873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9873) · [Before (L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9873)

```diff
-   43805: (tt, rt, Bt) => {
+   44295: (ZZ, fZ, QZ) => {
```

#### 623. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9875` → after: `L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9875) · [Before (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9875)

```diff
-       b: () => kt
+       d: () => aZ
```

#### 624. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9896` → after: `L9896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9896) · [Before (L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9896)

```diff
-           const Bt = this._mesh.ert();
+           const QZ = this._mesh.WfZ();
```

#### 625. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9902-L9903` → after: `L9902-L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9902-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9902-L9903) · [Before (L9902-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9902-L9903)

```diff
-                 else if (kt.vrt)
-                 for (const tt of kt.vrt) {
+                 else if (aZ.LfZ)
+                 for (const ZZ of aZ.LfZ) {
```

#### 626. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9921` → after: `L9921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9921) · [Before (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9921)

```diff
-   43666: (tt, rt, Bt) => {
+   44152: (ZZ, fZ, QZ) => {
```

#### 627. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9923-L9925` → after: `L9923-L9925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9923-L9925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9923-L9925) · [Before (L9923-L9925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9923-L9925)

```diff
-       e: () => dt,
-       i: () => ht,
-       j: () => wt
+       b: () => gZ,
+       d: () => bZ,
+       f: () => cZ
```

#### 628. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9927-L9933` → after: `L9927-L9933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9927-L9933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9927-L9933) · [Before (L9927-L9933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9927-L9933)

```diff
-     var kt = Bt(43388),
-       St = Bt(43504),
-       Nt = Bt(43526),
-       gt = Bt(43643);
-     const Lt = new St.b,
-       Yt = new St.b,
-       Dt = new St.b,
+     var aZ = QZ(43830),
+       sZ = QZ(43968),
+       GZ = QZ(43994),
+       pZ = QZ(44130);
+     const yZ = new sZ.c,
+       rZ = new sZ.c,
+       NZ = new sZ.c,
```

#### 629. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9935` → after: `L9935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9935) · [Before (L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9935)

```diff
-         ert: () => {},
+         WfZ: () => {},
```

#### 630. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9940-L9941` → after: `L9940-L9941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9940-L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9940-L9941) · [Before (L9940-L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9940-L9941)

```diff
-       const kt = Bt.ort(),
-         St = rt.ort();
+       const aZ = QZ.AfZ(),
+         sZ = fZ.AfZ();
```

#### 631. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9947` → after: `L9947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9947) · [Before (L9947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9947)

```diff
-       return (0, Nt.h)(rt, Yt), xt(tt, Yt, Dt), (0, Nt.h)(Dt, Bt), Bt
+       return (0, GZ.e)(fZ, rZ), IZ(ZZ, rZ, NZ), (0, GZ.e)(NZ, QZ), QZ
```

#### 632. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9952-L9953` → after: `L9952-L9953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9952-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9952-L9953) · [Before (L9952-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9952-L9953)

```diff
-       const kt = Bt.ort(),
-         St = rt.ort();
+       const aZ = QZ.AfZ(),
+         sZ = fZ.AfZ();
```

#### 633. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9959` → after: `L9959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9959) · [Before (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9959)

```diff
-       return (0, Nt.r)(Ut(tt, rt, kt), Bt, kt), kt
+       return (0, GZ.k)(KZ(ZZ, fZ, aZ), QZ, aZ), aZ
```

#### 634. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9963` → after: `L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9963) · [Before (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9963)

```diff
-       return (0, Nt.h)(Bt, Yt), (0, Nt.r)(rt, Yt, Dt), xt(tt, Dt, Yt), Ut(tt, Bt, Dt), (0, Nt.r)(Yt, Dt, kt), kt
+       return (0, GZ.e)(QZ, rZ), (0, GZ.k)(fZ, rZ, NZ), IZ(ZZ, NZ, rZ), KZ(ZZ, QZ, NZ), (0, GZ.k)(rZ, NZ, aZ), aZ
```

#### 635. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9967` → after: `L9967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9967) · [Before (L9967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9967)

```diff
-       return (0, Nt.h)(Bt, Yt), (0, Nt.r)(rt, Yt, Dt), xt(tt, Dt, Yt), Mt(tt, kt, St, Dt), (0, Nt.r)(Yt, Dt, gt), gt
+       return (0, GZ.e)(QZ, rZ), (0, GZ.k)(fZ, rZ, NZ), IZ(ZZ, NZ, rZ), vZ(ZZ, aZ, sZ, NZ), (0, GZ.k)(rZ, NZ, pZ), pZ
```

#### 636. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9971` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9971) · [Before (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9971)

```diff
-       const Bt = dt.ert();
+       const QZ = gZ.WfZ();
```

#### 637. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L9998` → after: `L9998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L9998) · [Before (L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L9998)

```diff
-     const Kt = gt.b,
+     const hZ = pZ.e,
```

#### 638. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10015` → after: `L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10015) · [Before (L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10015)

```diff
-   43640: (tt, rt, Bt) => {
+   44121: (ZZ, fZ, QZ) => {
```

#### 639. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10017-L10018` → after: `L10017-L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10017-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10017-L10018) · [Before (L10017-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10017-L10018)

```diff
-       e: () => mt,
-       g: () => pt
+       c: () => MZ,
+       f: () => EZ
```

#### 640. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10020-L10025` → after: `L10020-L10025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10020-L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10020-L10025) · [Before (L10020-L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10020-L10025)

```diff
-     var kt = Bt(43543),
-       St = Bt(43548),
-       Nt = Bt(43367),
-       gt = Bt(43572),
-       Lt = Bt(43519),
-       Yt = Bt(43504);
+     var aZ = QZ(44015),
+       sZ = QZ(44024),
+       GZ = QZ(43819),
+       pZ = QZ(44058),
+       yZ = QZ(43990),
+       rZ = QZ(43968);
```

#### 641. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10063` → after: `L10063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10063) · [Before (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10063)

```diff
-       const Bt = Number.isNaN(tt) ? dt : Math.max(tt, dt),
+       const QZ = Number.isNaN(ZZ) ? gZ : Math.max(ZZ, gZ),
```

#### 642. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10069` → after: `L10069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10069) · [Before (L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10069)

```diff
-         Dt[tt][0] <= kt ? St = tt : Nt = tt
+         NZ[ZZ][0] <= aZ ? sZ = ZZ : GZ = ZZ
```

#### 643. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10075-L10078` → after: `L10075-L10078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10075-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10075-L10078) · [Before (L10075-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10075-L10078)

```diff
-         Qt = Yt.k.Lerp(new Yt.k(Ut, Mt), new Yt.k(ft, Kt), Xt),
-         wt = Yt.k.Normalize(new Yt.k(1, it)),
-         ht = Yt.k.Normalize(new Yt.k(1, Zt)),
-         Ot = Yt.k.Normalize(Yt.k.Lerp(wt, ht, Xt)),
+         JZ = rZ.j.Lerp(new rZ.j(KZ, vZ), new rZ.j(zZ, hZ), nZ),
+         cZ = rZ.j.Normalize(new rZ.j(1, uZ)),
+         bZ = rZ.j.Normalize(new rZ.j(1, oZ)),
+         AZ = rZ.j.Normalize(rZ.j.Lerp(cZ, bZ, nZ)),
```

#### 644. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10084` → after: `L10084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10084) · [Before (L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10084)

```diff
-       return new Yt.o(ct / bt, 1, (1 - ct - bt) / bt)
+       return new rZ.l(LZ / eZ, 1, (1 - LZ - eZ) / eZ)
```

#### 645. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10086-L10087` → after: `L10086-L10087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10086-L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10086-L10087) · [Before (L10086-L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10086-L10087)

```diff
-     const Ut = Yt.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
-       Mt = Yt.b.Invert(Ut);
+     const KZ = rZ.c.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
+       vZ = rZ.c.Invert(KZ);
```

#### 646. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10090` → after: `L10090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10090) · [Before (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10090)

```diff
-       const Bt = rt > 0 ? tt / rt : 10;
+       const QZ = fZ > 0 ? ZZ / fZ : 10;
```

#### 647. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10095-L10097` → after: `L10095-L10097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10095-L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10095-L10097) · [Before (L10095-L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10095-L10097)

```diff
-       const Bt = Yt.o.TransformNormal(tt, Ut),
-         kt = Yt.o.TransformNormal(rt, Ut),
-         St = Yt.b.FromArray([it(kt.x, Bt.x), 0, 0, 0, 0, it(kt.y, Bt.y), 0, 0, 0, 0, it(kt.z, Bt.z), 0, 0, 0, 0, 1]);
+       const QZ = rZ.l.TransformNormal(ZZ, KZ),
+         aZ = rZ.l.TransformNormal(fZ, KZ),
+         sZ = rZ.c.FromArray([uZ(aZ.x, QZ.x), 0, 0, 0, 0, uZ(aZ.y, QZ.y), 0, 0, 0, 0, uZ(aZ.z, QZ.z), 0, 0, 0, 0, 1]);
```

#### 648. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10100-L10104` → after: `L10100-L10104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10100-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10100-L10104) · [Before (L10100-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10100-L10104)

```diff
-     const ft = new Yt.o(.95047, 1, 1.08883),
-       Kt = Yt.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Wt(ft, nt(6500, 0))),
-       Zt = Yt.b.Invert(Kt),
-       Xt = Yt.o.TransformNormal(new Yt.o(1, 1, 1), Kt);
-     var Qt = Bt(43558);
+     const zZ = new rZ.l(.95047, 1, 1.08883),
+       hZ = rZ.c.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(qZ(zZ, CZ(6500, 0))),
+       oZ = rZ.c.Invert(hZ),
+       nZ = rZ.l.TransformNormal(new rZ.l(1, 1, 1), hZ);
+     var JZ = QZ(44045);
```

#### 649. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10137` → after: `L10137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10137) · [Before (L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10137)

```diff
-           this._dirty = !0, this._tempColor = new gt.d(0, 0, 0, 0), this._globalCurve = new gt.d(0, 0, 0, 0), this._highlightsCurve = new gt.d(0, 0, 0, 0), this._midtonesCurve = new gt.d(0, 0, 0, 0), this._shadowsCurve = new gt.d(0, 0, 0, 0), this._positiveCurve = new gt.d(0, 0,  … [truncated]
+           this._dirty = !0, this._tempColor = new pZ.f(0, 0, 0, 0), this._globalCurve = new pZ.f(0, 0, 0, 0), this._highlightsCurve = new pZ.f(0, 0, 0, 0), this._midtonesCurve = new pZ.f(0, 0, 0, 0), this._shadowsCurve = new pZ.f(0, 0, 0, 0), this._positiveCurve = new pZ.f(0, 0,  … [truncated]
```

#### 650. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10284` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10284) · [Before (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10284)

```diff
-           return Qt.c.Clone((() => new tt), this)
+           return JZ.b.Clone((() => new ZZ), this)
```

#### 651. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10287` → after: `L10287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10287) · [Before (L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10287)

```diff
-           return Qt.c.Serialize(this)
+           return JZ.b.Serialize(this)
```

#### 652. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10297` → after: `L10297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10297) · [Before (L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10297)

```diff
-         rt = [(0, St.G)()], Bt = [(0, St.G)()], Nt = [(0, St.G)()], Lt = [(0, St.G)()], Yt = [(0, St.G)()], Dt = [(0, St.G)()], dt = [(0, St.G)()], xt = [(0, St.G)()], nt = [(0, St.G)()], Ut = [(0, St.G)()], Mt = [(0, St.G)()], it = [(0, St.G)()], (0, kt.g)(null, null, rt, {
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], GZ = [(0, sZ.B)()], yZ = [(0, sZ.B)()], rZ = [(0, sZ.B)()], NZ = [(0, sZ.B)()], gZ = [(0, sZ.B)()], IZ = [(0, sZ.B)()], CZ = [(0, sZ.B)()], KZ = [(0, sZ.B)()], vZ = [(0, sZ.B)()], uZ = [(0, sZ.B)()], (0, aZ.h)(null, null, fZ, {
```

#### 653. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10310` → after: `L10310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10310) · [Before (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10310)

```diff
-         }, Wt, ft), (0, kt.g)(null, null, Bt, {
+         }, qZ, zZ), (0, aZ.h)(null, null, QZ, {
```

#### 654. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10323` → after: `L10323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10323) · [Before (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10323)

```diff
-         }, Kt, Zt), (0, kt.g)(null, null, Nt, {
+         }, hZ, oZ), (0, aZ.h)(null, null, GZ, {
```

#### 655. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10336` → after: `L10336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10336) · [Before (L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10336)

```diff
-         }, Xt, ht), (0, kt.g)(null, null, Lt, {
+         }, nZ, bZ), (0, aZ.h)(null, null, yZ, {
```

#### 656. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10349` → after: `L10349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10349) · [Before (L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10349)

```diff
-         }, Ot, jt), (0, kt.g)(null, null, Yt, {
+         }, AZ, WZ), (0, aZ.h)(null, null, rZ, {
```

#### 657. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10362` → after: `L10362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10362) · [Before (L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10362)

```diff
-         }, Pt, ct), (0, kt.g)(null, null, Dt, {
+         }, SZ, LZ), (0, aZ.h)(null, null, NZ, {
```

#### 658. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10375` → after: `L10375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10375) · [Before (L10375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10375)

```diff
-         }, bt, mt), (0, kt.g)(null, null, dt, {
+         }, eZ, MZ), (0, aZ.h)(null, null, gZ, {
```

#### 659. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10388` → after: `L10388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10388) · [Before (L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10388)

```diff
-         }, yt, Ft), (0, kt.g)(null, null, xt, {
+         }, XZ, dZ), (0, aZ.h)(null, null, IZ, {
```

#### 660. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10401` → after: `L10401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10401) · [Before (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10401)

```diff
-         }, pt, st), (0, kt.g)(null, null, nt, {
+         }, EZ, tZ), (0, aZ.h)(null, null, CZ, {
```

#### 661. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10414` → after: `L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10414) · [Before (L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10414)

```diff
-         }, Ct, Vt), (0, kt.g)(null, null, Ut, {
+         }, iZ, HZ), (0, aZ.h)(null, null, KZ, {
```

#### 662. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10427` → after: `L10427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10427) · [Before (L10427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10427)

```diff
-         }, Tt, ut), (0, kt.g)(null, null, Mt, {
+         }, PZ, UZ), (0, aZ.h)(null, null, vZ, {
```

#### 663. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10440` → after: `L10440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10440) · [Before (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10440)

```diff
-         }, Jt, At), (0, kt.g)(null, null, it, {
+         }, kZ, VZ), (0, aZ.h)(null, null, uZ, {
```

#### 664. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10468` → after: `L10468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10468) · [Before (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10468)

```diff
-     var jt = Bt(43464);
+     var WZ = QZ(43920);
```

#### 665. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10477` → after: `L10477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10477) · [Before (L10477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10477)

```diff
-     var bt = Bt(43531);
+     var eZ = QZ(43998);
```

#### 666. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10503` → after: `L10503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10503) · [Before (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10503)

```diff
-           Xr = [],
+           of = [],
```

#### 667. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10538` → after: `L10538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10538) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10538)

```diff
-             this.colorCurves = (0, kt.k)(this, Gt, new ht), this._colorCurvesEnabled = ((0, kt.k)(this, Rt), (0, kt.k)(this, Et, !1)), this._colorGradingTexture = ((0, kt.k)(this, tr), (0, kt.k)(this, rr, void 0)), this._colorGradingEnabled = ((0, kt.k)(this, Br), (0, kt.k)(this, … [truncated]
+             this.colorCurves = (0, aZ.i)(this, xZ, new bZ), this._colorCurvesEnabled = ((0, aZ.i)(this, wZ), (0, aZ.i)(this, jZ, !1)), this._colorGradingTexture = ((0, aZ.i)(this, BZ), (0, aZ.i)(this, Zf, void 0)), this._colorGradingEnabled = ((0, aZ.i)(this, ff), (0, aZ.i)(this, … [truncated]
```

#### 668. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10604` → after: `L10604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10604) · [Before (L10604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10604)

```diff
-             tt = Number.isNaN(tt) ? dt : Math.max(tt, dt), this._temperature !== tt && (this._temperature = tt, this._updateParameters())
+             ZZ = Number.isNaN(ZZ) ? gZ : Math.max(ZZ, gZ), this._temperature !== ZZ && (this._temperature = ZZ, this._updateParameters())
```

#### 669. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10616` → after: `L10616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10616) · [Before (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10616)

```diff
-               return Yt.b.GetAsMatrix3x3(kt)
+               return rZ.c.GetAsMatrix3x3(aZ)
```

#### 670. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10698-L10699` → after: `L10698-L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10698-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10698-L10699) · [Before (L10698-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10698-L10699)

```diff
-               const Bt = 1 / (this.outputTextureWidth || tt.eW().getRenderWidth()),
-                 kt = 1 / (this.outputTextureHeight || tt.eW().getRenderHeight());
+               const QZ = 1 / (this.outputTextureWidth || ZZ.qJ().getRenderWidth()),
+                 aZ = 1 / (this.outputTextureHeight || ZZ.qJ().getRenderHeight());
```

#### 671. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10701` → after: `L10701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10701) · [Before (L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10701)

```diff
-                 const St = null != rt ? rt : kt / Bt;
+                 const sZ = null != fZ ? fZ : aZ / QZ;
```

#### 672. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10705` → after: `L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10705) · [Before (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10705)

```diff
-                 gt = (0, jt.k)(gt, Lt, this.vignetteStretch), Nt = (0, jt.k)(Nt, Lt, this.vignetteStretch), tt.setFloat4("vignetteSettings1", gt, Nt, -gt * this.vignetteCenterX, -Nt * this.vignetteCenterY);
+                 pZ = (0, WZ.o)(pZ, yZ, this.vignetteStretch), GZ = (0, WZ.o)(GZ, yZ, this.vignetteStretch), ZZ.setFloat4("vignetteSettings1", pZ, GZ, -pZ * this.vignetteCenterX, -GZ * this.vignetteCenterY);
```

#### 673. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10717` → after: `L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10717) · [Before (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10717)

```diff
-             return Qt.c.Clone((() => new tt), this)
+             return JZ.b.Clone((() => new ZZ), this)
```

#### 674. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10720` → after: `L10720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10720) · [Before (L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10720)

```diff
-             return Qt.c.Serialize(this)
+             return JZ.b.Serialize(this)
```

#### 675. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10730` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10730) · [Before (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10730)

```diff
-           rt = [(0, St.i)()], Bt = [(0, St.G)()], Dt = [(0, St.z)("colorGradingTexture")], Ut = [(0, St.G)()], Mt = [(0, St.G)()], it = [(0, St.G)()], ft = [(0, St.G)()], wt = [(0, St.G)()], bt = [(0, St.G)()], mt = [(0, St.G)()], yt = [(0, St.G)()], Ft = [(0, St.G)()], pt = [(0, … [truncated]
+           fZ = [(0, sZ.k)()], QZ = [(0, sZ.B)()], NZ = [(0, sZ.y)("colorGradingTexture")], KZ = [(0, sZ.B)()], vZ = [(0, sZ.B)()], uZ = [(0, sZ.B)()], zZ = [(0, sZ.B)()], cZ = [(0, sZ.B)()], eZ = [(0, sZ.B)()], MZ = [(0, sZ.B)()], XZ = [(0, sZ.B)()], dZ = [(0, sZ.B)()], EZ = [(0, … [truncated]
```

#### 676. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10743` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10743) · [Before (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10743)

```diff
-           }, Gt, Rt), (0, kt.g)(null, null, Bt, {
+           }, xZ, wZ), (0, aZ.h)(null, null, QZ, {
```

#### 677. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10756` → after: `L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10756) · [Before (L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10756)

```diff
-           }, Et, tr), (0, kt.g)(null, null, Dt, {
+           }, jZ, BZ), (0, aZ.h)(null, null, NZ, {
```

#### 678. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10769` → after: `L10769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10769) · [Before (L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10769)

```diff
-           }, rr, Br), (0, kt.g)(null, null, Ut, {
+           }, Zf, ff), (0, aZ.h)(null, null, KZ, {
```

#### 679. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10782` → after: `L10782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10782) · [Before (L10782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10782)

```diff
-           }, kr, Sr), (0, kt.g)(null, null, Mt, {
+           }, Qf, af), (0, aZ.h)(null, null, vZ, {
```

#### 680. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10795` → after: `L10795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10795) · [Before (L10795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10795)

```diff
-           }, Nr, gr), (0, kt.g)(null, null, it, {
+           }, sf, Gf), (0, aZ.h)(null, null, uZ, {
```

#### 681. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10808` → after: `L10808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10808) · [Before (L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10808)

```diff
-           }, Lr, Yr), (0, kt.g)(null, null, ft, {
+           }, pf, yf), (0, aZ.h)(null, null, zZ, {
```

#### 682. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10821` → after: `L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10821) · [Before (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10821)

```diff
-           }, Dr, dr), (0, kt.g)(null, null, wt, {
+           }, rf, Nf), (0, aZ.h)(null, null, cZ, {
```

#### 683. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10834` → after: `L10834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10834) · [Before (L10834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10834)

```diff
-           }, xr, nr), (0, kt.g)(null, null, bt, {
+           }, gf, If), (0, aZ.h)(null, null, eZ, {
```

#### 684. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10847` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10847) · [Before (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10847)

```diff
-           }, Ur, Mr), (0, kt.g)(null, null, mt, {
+           }, Cf, Kf), (0, aZ.h)(null, null, MZ, {
```

#### 685. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10860` → after: `L10860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10860) · [Before (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10860)

```diff
-           }, ir, Wr), (0, kt.g)(null, null, yt, {
+           }, vf, uf), (0, aZ.h)(null, null, XZ, {
```

#### 686. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10873` → after: `L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10873) · [Before (L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10873)

```diff
-           }, fr, Kr), (0, kt.g)(null, null, Ft, {
+           }, qf, zf), (0, aZ.h)(null, null, dZ, {
```

#### 687. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10886` → after: `L10886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10886) · [Before (L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10886)

```diff
-           }, Zr, Xr), (0, kt.g)(null, null, pt, {
+           }, hf, of), (0, aZ.h)(null, null, EZ, {
```

#### 688. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10899` → after: `L10899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10899) · [Before (L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10899)

```diff
-           }, Qr, wr), (0, kt.g)(null, null, st, {
+           }, nf, Jf), (0, aZ.h)(null, null, tZ, {
```

#### 689. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10912` → after: `L10912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10912) · [Before (L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10912)

```diff
-           }, hr, Or), (0, kt.g)(null, null, Ct, {
+           }, bf, Af), (0, aZ.h)(null, null, iZ, {
```

#### 690. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10925` → after: `L10925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10925) · [Before (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10925)

```diff
-           }, jr, Pr), (0, kt.g)(null, null, Vt, {
+           }, Wf, Sf), (0, aZ.h)(null, null, HZ, {
```

#### 691. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10938` → after: `L10938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10938) · [Before (L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10938)

```diff
-           }, cr, br), (0, kt.g)(null, null, Tt, {
+           }, Lf, ef), (0, aZ.h)(null, null, PZ, {
```

#### 692. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10951` → after: `L10951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10951) · [Before (L10951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10951)

```diff
-           }, mr, yr), (0, kt.g)(null, null, ut, {
+           }, Mf, Xf), (0, aZ.h)(null, null, UZ, {
```

#### 693. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10964` → after: `L10964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10964) · [Before (L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10964)

```diff
-           }, Fr, pr), (0, kt.g)(null, null, Jt, {
+           }, df, Ef), (0, aZ.h)(null, null, kZ, {
```

#### 694. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10977` → after: `L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10977) · [Before (L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10977)

```diff
-           }, ar, sr), (0, kt.g)(null, null, At, {
+           }, tf, Hf), (0, aZ.h)(null, null, VZ, {
```

#### 695. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L10990` → after: `L10990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L10990) · [Before (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L10990)

```diff
-           }, Cr, Vr), (0, kt.g)(null, null, qt, {
+           }, Pf, Uf), (0, aZ.h)(null, null, DZ, {
```

#### 696. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11003` → after: `L11003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11003) · [Before (L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11003)

```diff
-           }, Tr, ur), (0, kt.g)(null, null, zt, {
+           }, kf, Vf), (0, aZ.h)(null, null, YZ, {
```

#### 697. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11016` → after: `L11016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11016) · [Before (L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11016)

```diff
-           }, Jr, Ar), (0, kt.g)(null, null, lt, {
+           }, Df, Yf), (0, aZ.h)(null, null, OZ, {
```

#### 698. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11029` → after: `L11029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11029) · [Before (L11029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11029)

```diff
-           }, qr, zr), (0, kt.g)(null, null, ot, {
+           }, Of, Ff), (0, aZ.h)(null, null, FZ, {
```

#### 699. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11042` → after: `L11042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11042) · [Before (L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11042)

```diff
-           }, lr, or), (0, kt.g)(null, null, et, {
+           }, Tf, Rf), (0, aZ.h)(null, null, TZ, {
```

#### 700. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11055` → after: `L11055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11055) · [Before (L11055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11055)

```diff
-           }, er, Hr), (0, kt.g)(null, null, Ht, {
+           }, mf, lf), (0, aZ.h)(null, null, RZ, {
```

#### 701. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11068` → after: `L11068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11068) · [Before (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11068)

```diff
-           }, vr, Ir), (0, kt.g)(null, null, vt, {
+           }, xf, wf), (0, aZ.h)(null, null, mZ, {
```

#### 702. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11081` → after: `L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11081) · [Before (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11081)

```diff
-           }, Gr, Rr), (0, kt.g)(null, null, It, {
+           }, jf, Bf), (0, aZ.h)(null, null, lZ, {
```

#### 703. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11105` → after: `L11105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11105) · [Before (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11105)

```diff
-       const rt = Qt.c.Parse((() => new mt), tt, null, null);
+       const fZ = JZ.b.Parse((() => new MZ), ZZ, null, null);
```

#### 704. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11110` → after: `L11110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11110) · [Before (L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11110)

```diff
-       yt || (yt = !0, mt.Parse = Ft, Qt.c._ImageProcessingConfigurationParser = Ft, (0, bt.f)("BABYLON.ImageProcessingConfiguration", mt))
+       XZ || (XZ = !0, MZ.Parse = dZ, JZ.b._ImageProcessingConfigurationParser = dZ, (0, eZ.h)("BABYLON.ImageProcessingConfiguration", MZ))
```

#### 705. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11113` → after: `L11113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11113) · [Before (L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11113)

```diff
-   43751: (tt, rt, Bt) => {
+   44245: (ZZ, fZ, QZ) => {
```

#### 706. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11115` → after: `L11115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11115) · [Before (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11115)

```diff
-       b: () => Kt
+       e: () => hZ
```

#### 707. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11117-L11127` → after: `L11117-L11127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11117-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11117-L11127) · [Before (L11117-L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11117-L11127)

```diff
-     var kt = Bt(43543),
-       St = Bt(43548),
-       Nt = Bt(43616),
-       gt = Bt(43367),
-       Lt = Bt(43372),
-       Yt = Bt(43760),
-       Dt = Bt(43643),
-       dt = Bt(43394),
-       xt = Bt(43709),
-       nt = Bt(43768),
-       Ut = Bt(43558);
+     var aZ = QZ(44015),
+       sZ = QZ(44024),
+       GZ = QZ(44107),
+       pZ = QZ(43819),
+       yZ = QZ(43821),
+       rZ = QZ(44251),
+       NZ = QZ(44130),
+       gZ = QZ(43838),
+       IZ = QZ(44186),
+       CZ = QZ(44264),
+       KZ = QZ(44045);
```

#### 708. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11133` → after: `L11133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11133) · [Before (L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11133)

```diff
-           this._func = (0, kt.k)(this, Wt), this.reset()
+           this._func = (0, aZ.i)(this, qZ), this.reset()
```

#### 709. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11214` → after: `L11214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11214) · [Before (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11214)

```diff
-           Ut.c.Clone((() => tt), this)
+           KZ.b.Clone((() => ZZ), this)
```

#### 710. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11217` → after: `L11217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11217) · [Before (L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11217)

```diff
-           return Ut.c.Serialize(this)
+           return KZ.b.Serialize(this)
```

#### 711. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11220` → after: `L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11220) · [Before (L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11220)

```diff
-           Ut.c.Parse((() => this), tt, rt, Bt)
+           KZ.b.Parse((() => this), ZZ, fZ, QZ)
```

#### 712. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11224` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11224) · [Before (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11224)

```diff
-         rt = [(0, St.G)()], Bt = [(0, St.G)()], Nt = [(0, St.G)()], gt = [(0, St.G)()], Lt = [(0, St.G)()], Yt = [(0, St.G)()], Dt = [(0, St.G)()], dt = [(0, St.G)()], xt = [(0, St.G)()], nt = [(0, St.G)()], Mt = [(0, St.G)()], it = [(0, St.G)()], (0, kt.g)(tt, null, rt, {
+         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], GZ = [(0, sZ.B)()], pZ = [(0, sZ.B)()], yZ = [(0, sZ.B)()], rZ = [(0, sZ.B)()], NZ = [(0, sZ.B)()], gZ = [(0, sZ.B)()], IZ = [(0, sZ.B)()], CZ = [(0, sZ.B)()], vZ = [(0, sZ.B)()], uZ = [(0, sZ.B)()], (0, aZ.h)(ZZ, null, fZ, {
```

#### 713. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11234` → after: `L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11234) · [Before (L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11234)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, Bt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, QZ, {
```

#### 714. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11244` → after: `L11244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11244) · [Before (L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11244)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, Nt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, GZ, {
```

#### 715. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11254` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11254) · [Before (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11254)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, gt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, pZ, {
```

#### 716. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11264` → after: `L11264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11264) · [Before (L11264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11264)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, Lt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, yZ, {
```

#### 717. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11274` → after: `L11274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11274) · [Before (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11274)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, Yt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, rZ, {
```

#### 718. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11284` → after: `L11284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9467c6a8a8698ea441cd41e758c1ffb06def9ee5...build/bloxd.io/vulf6.a745cd61#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/335.js#L11284) · [Before (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9467c6a8a8698ea441cd41e758c1ffb06def9ee5/bundles/bloxd.io/chunks/js/335.js#L11284)

```diff
-         }, null, Wt), (0, kt.g)(tt, null, Dt, {
+         }, null, qZ), (0, aZ.h)(ZZ, null, NZ, {
```
