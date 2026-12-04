# Changed — Bundle Modifications Report (Part 068 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `68 / 144` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (606 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 172. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2028-L2029` → after: `L5592-L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5592-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5592-L5594) · [Before (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2028-L2029)

```diff
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
+       _updateInt2ForEffect(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+         this._currentEffect.setInt2(FF + KF, cF, IF)
```

#### 173. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2031-L2055` → after: `L5596-L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5596-L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5596-L5597) · [Before (L2031-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2031-L2055)

```diff
-       _sharedInit(ss) {
-         super._sharedInit(ss),
-           function(ss, ds, xs) {
-             ss._onCanvasFocus = () => {
-               ss.onCanvasFocusObservable.notifyObservers(ss)
-             }, ss._onCanvasBlur = () => {
-               ss.onCanvasBlurObservable.notifyObservers(ss)
-             }, ss._onCanvasContextMenu = ds => {
-               ss.disableContextMenu && ds.preventDefault()
-             }, ds.addEventListener("focus", ss._onCanvasFocus), ds.addEventListener("blur", ss._onCanvasBlur), ds.addEventListener("contextmenu", ss._onCanvasContextMenu), ss._onBlur = () => {
-               ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.disable(), ss._windowIsBackground = !0
-             }, ss._onFocus = () => {
-               ss.disablePerformanceMonitorInBackground && ss.performanceMonitor.enable(), ss._windowIsBackground = !1
-             }, ss._onCanvasPointerOut = xs => {
-               document.elementFromPoint(xs.clientX, xs.clientY) !== ds && ss.onCanvasPointerOutObservable.notifyObservers(xs)
-             };
- ... (9 more removed lines; see GitHub link above)
+       _updateInt2ForUniform(FF, cF, IF) {
+         AF._TempBufferInt32View[0] = cF, AF._TempBufferInt32View[1] = IF, this.updateUniform(FF, AF._TempBuffer, 2)
```

#### 174. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2057-L2078` → after: `L5599-L5601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5599-L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5599-L5601) · [Before (L2057-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2057-L2078)

```diff
-       resizeImageBitmap(ss, ds, xs) {
-         return function(ss, ds, xs, fs) {
-           const Bs = ss.createCanvas(xs, fs).getContext("2d");
-           if (!Bs) throw new Error("Unable to get 2d context for resizeImageBitmap");
-           return Bs.drawImage(ds, 0, 0), Bs.getImageData(0, 0, xs, fs).data
-         }(this, ss, ds, xs)
-       }
-       async _createImageBitmapFromSource(ss, ds) {
-         return await async function(ss, ds, xs) {
-           return await new Promise(((fs, Bs) => {
-             const Gs = new Image;
-             Gs.onload = () => {
-               Gs.decode().then((() => {
-                 ss.createImageBitmap(Gs, xs).then((ss => {
-                   fs(ss)
-                 }))
- ... (6 more removed lines; see GitHub link above)
+       _updateInt3ForEffect(FF, cF, IF, KF) {
+         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
+         this._currentEffect.setInt3(FF + sF, cF, IF, KF)
```

#### 175. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2080-L2081` → after: `L5603-L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5603-L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5603-L5604) · [Before (L2080-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2080-L2081)

```diff
-       switchFullscreen(ss) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(ss)
+       _updateInt3ForUniform(FF, cF, IF, KF) {
+         AF._TempBufferInt32View[0] = cF, AF._TempBufferInt32View[1] = IF, AF._TempBufferInt32View[2] = KF, this.updateUniform(FF, AF._TempBuffer, 3)
```

#### 176. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2083-L2087` → after: `L5606-L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5606-L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5606-L5608) · [Before (L2083-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2083-L2087)

```diff
-       enterFullscreen(ss) {
-         this.isFullscreen || (this._pointerLockRequested = ss, this._renderingCanvas && function(ss) {
-           const ds = ss.requestFullscreen || ss.webkitRequestFullscreen;
-           ds && ds.call(ss)
-         }(this._renderingCanvas))
+       _updateInt4ForEffect(FF, cF, IF, KF, sF) {
+         let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
+         this._currentEffect.setInt4(FF + AF, cF, IF, KF, sF)
```

#### 177. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2089-L2093` → after: `L5610-L5611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5610-L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5610-L5611) · [Before (L2089-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2089-L2093)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const ss = document;
-           document.exitFullscreen ? document.exitFullscreen() : ss.webkitCancelFullScreen && ss.webkitCancelFullScreen()
-         }()
+       _updateInt4ForUniform(FF, cF, IF, KF, sF) {
+         AF._TempBufferInt32View[0] = cF, AF._TempBufferInt32View[1] = IF, AF._TempBufferInt32View[2] = KF, AF._TempBufferInt32View[3] = sF, this.updateUniform(FF, AF._TempBuffer, 4)
```

#### 178. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2095-L2096` → after: `L5613-L5615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5613-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5613-L5615) · [Before (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2095-L2096)

```diff
-       setDitheringState(ss) {
-         ss ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
+       _updateUIntForEffect(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+         this._currentEffect.setUInt(FF + IF, cF)
```

#### 179. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2098-L2099` → after: `L5617-L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5617-L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5617-L5618) · [Before (L2098-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2098-L2099)

```diff
-       setRasterizerState(ss) {
-         ss ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       _updateUIntForUniform(FF, cF) {
+         AF._TempBufferUInt32View[0] = cF, this.updateUniform(FF, AF._TempBuffer, 1)
```

#### 180. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2101-L2103` → after: `L5620-L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5620-L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5620-L5622) · [Before (L2101-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2101-L2103)

```diff
-       setDirectViewport(ss, ds, xs, fs) {
-         const Bs = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(ss, ds, xs, fs), Bs
+       _updateUInt2ForEffect(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+         this._currentEffect.setUInt2(FF + KF, cF, IF)
```

#### 181. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2105-L2106` → after: `L5624-L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5624-L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5624-L5625) · [Before (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2105-L2106)

```diff
-       scissorClear(ss, ds, xs, fs, Bs) {
-         this.enableScissor(ss, ds, xs, fs), this.clear(Bs, !0, !0, !0), this.disableScissor()
+       _updateUInt2ForUniform(FF, cF, IF) {
+         AF._TempBufferUInt32View[0] = cF, AF._TempBufferUInt32View[1] = IF, this.updateUniform(FF, AF._TempBuffer, 2)
```

#### 182. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2108-L2110` → after: `L5627-L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5627-L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5627-L5629) · [Before (L2108-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2108-L2110)

```diff
-       getVertexShaderSource(ss) {
-         const ds = this._gl.getAttachedShaders(ss);
-         return ds ? this._gl.getShaderSource(ds[0]) : null
+       _updateUInt3ForEffect(FF, cF, IF, KF) {
+         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
+         this._currentEffect.setUInt3(FF + sF, cF, IF, KF)
```

#### 183. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2112-L2114` → after: `L5631-L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5631-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5631-L5632) · [Before (L2112-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2112-L2114)

```diff
-       getFragmentShaderSource(ss) {
-         const ds = this._gl.getAttachedShaders(ss);
-         return ds ? this._gl.getShaderSource(ds[1]) : null
+       _updateUInt3ForUniform(FF, cF, IF, KF) {
+         AF._TempBufferUInt32View[0] = cF, AF._TempBufferUInt32View[1] = IF, AF._TempBufferUInt32View[2] = KF, this.updateUniform(FF, AF._TempBuffer, 3)
```

#### 184. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2116-L2117` → after: `L5634-L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5634-L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5634-L5636) · [Before (L2116-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2116-L2117)

```diff
-       set framebufferDimensionsObject(ss) {
-         this._framebufferDimensionsObject = ss, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
+       _updateUInt4ForEffect(FF, cF, IF, KF, sF) {
+         let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
+         this._currentEffect.setUInt4(FF + AF, cF, IF, KF, sF)
```

#### 185. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2119-L2122` → after: `L5638-L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5638-L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5638-L5639) · [Before (L2119-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2119-L2122)

```diff
-       _rebuildBuffers() {
-         for (const ss of this.scenes) ss.resetCachedMaterial(), ss._rebuildGeometries();
-         for (const ss of this._virtualScenes) ss.resetCachedMaterial(), ss._rebuildGeometries();
-         super._rebuildBuffers()
+       _updateUInt4ForUniform(FF, cF, IF, KF, sF) {
+         AF._TempBufferUInt32View[0] = cF, AF._TempBufferUInt32View[1] = IF, AF._TempBufferUInt32View[2] = KF, AF._TempBufferUInt32View[3] = sF, this.updateUniform(FF, AF._TempBuffer, 4)
```

#### 186. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2124-L2125` → after: `L5641-L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5641-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5641-L5642) · [Before (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2124-L2125)

```diff
-       getFontOffset(ss) {
-         return Ls(ss)
+       setTexture(FF, cF) {
+         this._currentEffect.setTexture(FF, cF)
```

#### 187. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2127-L2128` → after: `L5644-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5644-L5645) · [Before (L2127-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2127-L2128)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && Fs(this._renderingCanvas)
+       setTextureArray(FF, cF) {
+         this._currentEffect.setTextureArray(FF, cF)
```

#### 188. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2130-L2131` → after: `L5647-L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5647-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5647-L5648) · [Before (L2130-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2130-L2131)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
+       bindTexture(FF, cF) {
+         this._currentEffect._bindTexture(FF, cF)
```

#### 189. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2133-L2134` → after: `L5650-L5651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5650-L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5650-L5651) · [Before (L2133-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2133-L2134)

```diff
-       lH() {
-         this._measureFps(), super.lH()
+       updateUniformDirectly(FF, cF) {
+         this.updateUniform(FF, cF, cF.length), this.update()
```

#### 190. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2136-L2138` → after: `L5653-L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5653-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5653-L5654) · [Before (L2136-L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2136-L2138)

```diff
-       _deletePipelineContext(ss) {
-         const ds = ss;
-         ds && ds.program && ds.transformFeedback && (this.deleteTransformFeedback(ds.transformFeedback), ds.transformFeedback = null), super._deletePipelineContext(ss)
+       bindToEffect(FF, cF) {
+         this._currentEffect = FF, this._currentEffectName = cF
```

#### 191. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2140-L2144` → after: `L5656-L5657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5656-L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5656-L5657) · [Before (L2140-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2140-L2144)

```diff
-       createShaderProgram(ss, ds, xs, fs, Bs) {
-         let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         Bs = Bs || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const Ys = super.createShaderProgram(ss, ds, xs, fs, Bs, Gs);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), Ys
+       bindUniformBuffer() {
+         !this._noUBO && this._buffer && this._currentEffect && this._currentEffect.bindUniformBuffer(this._buffer, this._currentEffectName)
```

#### 192. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2146-L2152` → after: `L5659-L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5659-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5659-L5665) · [Before (L2146-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2146-L2152)

```diff
-       _createShaderProgram(ss, ds, xs, fs) {
-         let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const Gs = fs.createProgram();
-         if (ss.program = Gs, !Gs) throw new Error("Unable to create program");
-         if (fs.attachShader(Gs, ds), fs.attachShader(Gs, xs), this.Fw > 1 && Bs) {
-           const ds = this.createTransformFeedback();
-           this.bindTransformFeedback(ds), this.setTranformFeedbackVaryings(Gs, Bs), ss.transformFeedback = ds
+       unbindEffect() {
+         this._currentEffect = void 0, this._currentEffectName = void 0
+       }
+       setDataBuffer(FF) {
+         if (!this._buffers) return this._buffer === FF;
+         for (let cF = 0; cF < this._buffers.length; ++cF) {
+           if (this._buffers[cF][0] === FF) return this._bufferIndex = cF, this._buffer = FF, this._createBufferOnWrite = !1, this._currentEffect = void 0, this._buffers.length > 1 && this._buffers[cF][1] && (this._bufferData.set(this._buffers[cF][1]), this._dataGeneration++), thi … [truncated]
```

#### 193. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2154` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5667) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2154)

```diff
-         return fs.linkProgram(Gs), this.Fw > 1 && Bs && this.bindTransformFeedback(null), ss.context = fs, ss.vertexShader = ds, ss.fragmentShader = xs, ss.isParallelCompiled || this._finalizePipelineContext(ss), Gs
+         return !1
```

#### 194. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2156-L2157` → after: `L5669-L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5669-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5669-L5670) · [Before (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2156-L2157)

```diff
-       _releaseTexture(ss) {
-         super._releaseTexture(ss)
+       has(FF) {
+         return void 0 !== this._uniformLocations[FF]
```

#### 195. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2159-L2186` → after: `L5672-L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5672-L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5672-L5789) · [Before (L2159-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2159-L2186)

```diff
-       _releaseRenderTargetWrapper(ss) {
-         super._releaseRenderTargetWrapper(ss);
-         for (const ds of this.scenes) {
-           for (const xs of ds.postProcesses) xs._outputTexture === ss && (xs._outputTexture = null);
-           for (const xs of ds.cameras)
-             for (const ds of xs._postProcesses) ds && ds._outputTexture === ss && (ds._outputTexture = null)
-         }
-       }
-       _rescaleTexture(ss, ds, xs, fs, Bs) {
-         this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, this._gl.LINEAR), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_WRAP_S, this._gl.CLAMP_TO_EDG … [truncated]
-         const Gs = this.createRenderTargetTexture({
-           width: ds.width,
-           height: ds.height
-         }, {
-           generateMipMaps: !1,
-           type: 0,
- ... (12 more removed lines; see GitHub link above)
+       dispose() {
+         if (this._noUBO) return;
+         const FF = this._engine._uniformBuffers,
+           cF = FF.indexOf(this);
+         if (-1 !== cF && (FF[cF] = FF[FF.length - 1], FF.pop()), this._trackUBOsInFrame && this._buffers) {
+           this._resetOwnerSlots();
+           for (let FF = 0; FF < this._buffers.length; ++FF) {
+             const cF = this._buffers[FF][0];
+             this._engine._releaseBuffer(cF)
+           }
+           this._buffers = [], this._buffer = null, this._bufferIndex = -1
+         } else this._buffer && this._engine._releaseBuffer(this._buffer) && (this._buffer = null)
+       }
+     }
+     AF._MAX_UNIFORM_SIZE = 256, AF._TempBuffer = new Float32Array(AF._MAX_UNIFORM_SIZE), AF._TempBufferInt32View = new Int32Array(AF._TempBuffer.buffer), AF._TempBufferUInt32View = new Uint32Array(AF._TempBuffer.buffer)
+   },
+ ... (102 more added lines; see GitHub link above)
```

#### 196. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2188-L2191` → after: `L5791-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5791-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5791-L5872) · [Before (L2188-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2188-L2191)

```diff
-             Xs = this._rescalePostProcess.getEffect();
-           Xs ? Xs.executeWhenCompiled(Ys) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((ss => {
-             ss.executeWhenCompiled(Ys)
-           }))
+             set(cF) {
+               "function" === typeof this[sF]?.equals && this[sF].equals(cF) || this[sF] !== cF && (this[sF] = cF, this[FF]())
+             }
+           }
+         }
+       }(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     }
+ 
+     function uF(FF) {
+       return sF(0, FF)
+     }
+ 
+     function iF(FF) {
+       return sF(1, FF)
+     }
+ 
+ ... (66 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2194-L2234` → after: `L5875-L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5875-L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5875-L5922) · [Before (L2194-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2194-L2234)

```diff
-       wrapWebGLTexture(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Ys = new Ns.b(ss, this._gl),
-           Xs = new fs.b(this, 15, !0);
-         return Xs._hardwareTexture = Ys, Xs.baseWidth = Bs, Xs.baseHeight = Gs, Xs.width = Bs, Xs.height = Gs, Xs.isReady = !0, Xs.useMipMaps = ds, this.updateTextureSamplingMode(xs, Xs), Xs
-       }
-       updateWrappedWebGLTexture(ss, ds) {
-         if (15 !== ss.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const fs of this._renderTargetWrapperCache)
-           if (fs.textures?.includes(ss)) {
-             if (fs.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (fs._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } ss._hardwareTexture = new Ns.b(ds, this._gl), ss.isReady = !0, ss._cachedCoordinatesMode = null, ss._cachedWrapU = null, ss._cachedWrapV = null, ss._cachedWrapR = null, ss._cachedAnisotropicFilteringLevel = null;
- ... (25 more removed lines; see GitHub link above)
+     }
+     SF.filter = function(FF) {
+       return (cF, IF) => JF(cF, IF, ((cF, IF) => function() {
+         for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
+         return FF(...sF) ? cF(...sF) : IF.apply(this, sF)
+       }))
+     }
+   },
+   43481: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => oF
+     });
+     var KF = IF(43351),
+       sF = IF(43486),
+       AF = IF(40184),
+       uF = IF(40071),
+ ... (32 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2236-L2239` → after: `L5924-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5924-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5924-L5934) · [Before (L2236-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2236-L2239)

```diff
-       updateTextureComparisonFunction(ss, ds) {
-         if (1 === this.Fw) return void qs.d.Error("WebGL 1 does not support texture comparison.");
-         const xs = this._gl;
-         ss.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ss, !0), 0 === ds ? (xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_COMPARE_FUNC, 515), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_COMPARE_MODE, xs.NONE)) : (xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs … [truncated]
+       return AF
+     };
+     class oF {
+       static AppendSerializedAnimations(FF, cF) {
+         if (FF.animations) {
+           cF.animations = [];
+           for (let IF = 0; IF < FF.animations.length; IF++) {
+             const KF = FF.animations[IF];
+             cF.animations.push(KF.serialize())
+           }
+         }
```

#### 199. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2241-L2245` → after: `L5936-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5936-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5936-L5968) · [Before (L2241-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2241-L2245)

```diff
-       createInstancesBuffer(ss) {
-         const ds = this._gl.createBuffer();
-         if (!ds) throw new Error("Unable to create instance buffer");
-         const xs = new Es.e(ds);
-         return xs.capacity = ss, this.bindArrayBuffer(xs), this._gl.bufferData(this._gl.ARRAY_BUFFER, ss, this._gl.DYNAMIC_DRAW), xs.references = 1, xs
+       static Serialize(FF, cF) {
+         cF || (cF = {}), sF.d && (cF.tags = sF.d.GetTags(FF));
+         const IF = (0, iF.d)(FF);
+         for (const KF in IF) {
+           const sF = IF[KF],
+             AF = sF.sourceName || KF,
+             uF = sF.type,
+             iF = FF[KF];
+           if (void 0 !== iF && null !== iF && ("uniqueId" !== KF || oF.AllowLoadingUniqueId)) switch (uF) {
+             case 0:
+               Array.isArray(iF) ? cF[AF] = iF.slice() : cF[AF] = iF;
+               break;
+             case 1:
+             case 3:
+             case 7:
+             case 9:
+ ... (17 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2247-L2248` → after: `L5970-L6023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5970-L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5970-L6023) · [Before (L2247-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2247-L2248)

```diff
-       deleteInstancesBuffer(ss) {
-         this._gl.deleteBuffer(ss)
+       static ParseProperties(FF, cF, IF, KF) {
+         KF || (KF = "");
+         const sF = (0, iF.d)(cF);
+         for (const iF in sF) {
+           const bF = sF[iF],
+             rF = FF[bF.sourceName || iF],
+             GF = bF.type;
+           if (void 0 !== rF && null !== rF && ("uniqueId" !== iF || oF.AllowLoadingUniqueId)) {
+             const FF = cF;
+             switch (GF) {
+               case 0:
+                 FF[iF] = rF;
+                 break;
+               case 1:
+                 IF && (FF[iF] = oF._TextureParser(rF, IF, KF));
+                 break;
+ ... (38 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2250-L2260` → after: `L6025-L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6025-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6025-L6028) · [Before (L2250-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2250-L2260)

```diff
-       async _clientWaitAsync(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10;
-         const fs = this._gl;
-         return await new Promise(((Bs, Gs) => {
-           (0, Os.e)((() => {
-             const xs = fs.clientWaitSync(ss, ds, 0);
-             if (xs == fs.WAIT_FAILED) throw new Error("clientWaitSync failed");
-             return xs != fs.TIMEOUT_EXPIRED
-           }), Bs, Gs, xs)
-         }))
+       static Parse(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const AF = FF();
+         return sF.d && sF.d.AddTagsTo(AF, cF.tags), oF.ParseProperties(cF, AF, IF, KF), AF
```

#### 202. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2262-L2268` → after: `L6030-L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6030-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6030-L6031) · [Before (L2262-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2262-L2268)

```diff
-       _readPixelsAsync(ss, ds, xs, fs, Bs, Gs, Ys) {
-         if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
-         const Xs = this._gl,
-           rs = Xs.createBuffer();
-         Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, rs), Xs.bufferData(Xs.PIXEL_PACK_BUFFER, Ys.byteLength, Xs.STREAM_READ), Xs.readPixels(ss, ds, xs, fs, Bs, Gs, 0), Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, null);
-         const Es = Xs.fenceSync(Xs.SYNC_GPU_COMMANDS_COMPLETE, 0);
-         return Es ? (Xs.flush(), this._clientWaitAsync(Es, 0, 10).then((() => (Xs.deleteSync(Es), Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, rs), Xs.getBufferSubData(Xs.PIXEL_PACK_BUFFER, 0, Ys), Xs.bindBuffer(Xs.PIXEL_PACK_BUFFER, null), Xs.deleteBuffer(rs), Ys)))) : null
+       static Clone(FF, cF) {
+         return bF(FF, cF, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
```

#### 203. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2270-L2276` → after: `L6033-L6034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6033-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6033-L6034) · [Before (L2270-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2270-L2276)

```diff
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(ss, ds) {
-             1 === Bs.c.Instances.length && Ks.e.audioEngine && (Ks.e.audioEngine.dispose(), Ks.e.audioEngine = null);
-             const xs = ss.getHostWindow();
-             xs && "function" === typeof xs.removeEventListener && (xs.removeEventListener("blur", ss._onBlur), xs.removeEventListener("focus", ss._onFocus)), ds && (ds.removeEventListener("focus", ss._onCanvasFocus), ds.removeEventListener("blur", ss._onCanvasBlur), ds.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       static Instanciate(FF, cF) {
+         return bF(FF, cF, !0)
```

#### 204. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2279` → after: `L6037-L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6037-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6037-L6045) · [Before (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2279)

```diff
-     gs.ALPHA_DISABLE = 0, gs.ALPHA_ADD = 1, gs.ALPHA_COMBINE = 2, gs.ALPHA_SUBTRACT = 3, gs.ALPHA_MULTIPLY = 4, gs.ALPHA_MAXIMIZED = 5, gs.ALPHA_ONEONE = 6, gs.ALPHA_PREMULTIPLIED = 7, gs.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, gs.ALPHA_INTERPOLATE = 9, gs.ALPHA_SCREENMODE = 10, gs.D … [truncated]
+     oF.AllowLoadingUniqueId = !1, oF._ImageProcessingConfigurationParser = FF => {
+       throw (0, KF.j)("ImageProcessingConfiguration")
+     }, oF._FresnelParametersParser = FF => {
+       throw (0, KF.j)("FresnelParameters")
+     }, oF._ColorCurvesParser = FF => {
+       throw (0, KF.j)("ColorCurves")
+     }, oF._TextureParser = (FF, cF, IF) => {
+       throw (0, KF.j)("Texture")
+     }
```

#### 205. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2281` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6047) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2281)

```diff
-   43701: (ss, ds, xs) => {
+   43413: (FF, cF, IF) => {
```

#### 206. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2285` → after: `L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6051) · [Before (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2285)

```diff
-     var fs = xs(43665);
+     var KF = IF(43371);
```

#### 207. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2287-L2294` → after: `L6053-L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6053-L6054) · [Before (L2287-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2287-L2294)

```diff
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(ss) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, s … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
+       get min() {
+         return this._min
```

#### 208. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2296-L2297` → after: `L6056-L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6056-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6056-L6057) · [Before (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2296-L2297)

```diff
-       get isCube() {
-         return this._isCube
+       get max() {
+         return this._max
```

#### 209. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2299-L2300` → after: `L6059-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6059-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6059-L6060) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2299-L2300)

```diff
-       get isMulti() {
-         return this._isMulti
+       get average() {
+         return this._average
```

#### 210. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2302-L2303` → after: `L6062-L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6062-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6062-L6063) · [Before (L2302-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2302-L2303)

```diff
-       get is2DArray() {
-         return this.layers > 0
+       get lastSecAverage() {
+         return this._lastSecAverage
```

#### 211. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2305-L2306` → after: `L6065-L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6065-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6065-L6066) · [Before (L2305-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2305-L2306)

```diff
-       get is3D() {
-         return this.depth > 0
+       get current() {
+         return this._current
```

#### 212. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2308-L2309` → after: `L6068-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6068-L6069) · [Before (L2308-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2308-L2309)

```diff
-       get size() {
-         return this.width
+       get total() {
+         return this._totalAccumulated
```

#### 213. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2311-L2312` → after: `L6071-L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6071-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6071-L6072) · [Before (L2311-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2311-L2312)

```diff
-       get width() {
-         return this._size.width ?? this._size
+       get count() {
+         return this._totalValueCount
```

#### 214. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2314-L2318` → after: `L6074-L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6074-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6074-L6075) · [Before (L2314-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2314-L2318)

```diff
-       get height() {
-         return this._size.height ?? this._size
-       }
-       get layers() {
-         return this._size.layers || 0
+       constructor() {
+         this._startMonitoringTime = 0, this._min = 0, this._max = 0, this._hasResult = !1, this._hasCurrentValue = !1, this._average = 0, this._lastSecAverage = 0, this._current = 0, this._totalValueCount = 0, this._totalAccumulated = 0, this._lastSecAccumulated = 0, this._lastSe … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2320-L2321` → after: `L6077-L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6077-L6078) · [Before (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2320-L2321)

```diff
-       get depth() {
-         return this._size.depth || 0
+       fetchNewFrame() {
+         this._totalValueCount++, this._current = 0, this._hasCurrentValue = sF.Enabled, this._lastSecValueCount++
```

#### 216. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2323-L2324` → after: `L6080-L6081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6080-L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6080-L6081) · [Before (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2323-L2324)

```diff
-       get texture() {
-         return this._textures?.[0] ?? null
+       addCount(FF, cF) {
+         sF.Enabled && (this._current += FF, this._hasCurrentValue = !0, cF && this._fetchResult())
```

#### 217. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2326-L2327` → after: `L6083-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6083-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6083-L6084) · [Before (L2326-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2326-L2327)

```diff
-       get textures() {
-         return this._textures
+       beginMonitoring() {
+         sF.Enabled && (this._startMonitoringTime = KF.e.Now)
```

#### 218. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2329-L2330` → after: `L6086-L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6086-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6086-L6091) · [Before (L2329-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2329-L2330)

```diff
-       get faceIndices() {
-         return this._faceIndices
+       endMonitoring() {
+         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (!sF.Enabled) return;
+         FF && this.fetchNewFrame();
+         const cF = KF.e.Now;
+         this._current = cF - this._startMonitoringTime, this._hasCurrentValue = !0, FF && this._fetchResult()
```

#### 219. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2332-L2333` → after: `L6093-L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6093-L6094) · [Before (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2332-L2333)

```diff
-       get layerIndices() {
-         return this._layerIndices
+       lG() {
+         this._fetchResult()
```

#### 220. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2335-L2340` → after: `L6096-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6096-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6096-L6100) · [Before (L2335-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2335-L2340)

```diff
-       getBaseArrayLayer(ss) {
-         if (!this._textures) return -1;
-         const ds = this._textures[ss],
-           xs = this._layerIndices?.[ss] ?? 0,
-           fs = this._faceIndices?.[ss] ?? 0;
-         return ds.isCube ? 6 * xs + fs : ds.is3D ? 0 : xs
+       _fetchResult() {
+         if (!this._hasCurrentValue) return;
+         this._totalAccumulated += this._current, this._lastSecAccumulated += this._current, this._hasResult ? (this._min = Math.min(this._min, this._current), this._max = Math.max(this._max, this._current)) : (this._min = this._current, this._max = this._current, this._hasResult  … [truncated]
+         const FF = KF.e.Now;
+         FF - this._lastSecTime > 1e3 && (this._lastSecAverage = this._lastSecAccumulated / this._lastSecValueCount, this._lastSecTime = FF, this._lastSecAccumulated = 0, this._lastSecValueCount = 0)
```

#### 221. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2342-L2343` → after: `L6102-L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6102-L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6102-L6112) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2342-L2343)

```diff
-       get samples() {
-         return this._samples
+     }
+     sF.Enabled = !0
+   },
+   43571: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => sF,
+       f: () => KF
+     });
+     class KF {
+       constructor(FF) {
+         this.length = 0, this.data = new Array(FF), this._id = KF._GlobalId++
```

#### 222. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2345-L2350` → after: `L6114-L6115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6114-L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6114-L6115) · [Before (L2345-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2345-L2350)

```diff
-       setSamples(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.samples === ss && !xs) return ss;
-         const fs = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, ss, ds) : this._engine.updateRenderTargetTextureSampleCount(this, ss);
-         return this._samples = ss, fs
+       push(FF) {
+         this.data[this.length++] = FF, this.length > this.data.length && (this.data.length *= 2)
```

#### 223. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2352-L2353` → after: `L6117-L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6117-L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6117-L6118) · [Before (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2352-L2353)

```diff
-       resolveMSAATextures() {
-         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
+       forEach(FF) {
+         for (let cF = 0; cF < this.length; cF++) FF(this.data[cF])
```

#### 224. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2355-L2356` → after: `L6120-L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6120-L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6120-L6121) · [Before (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2355-L2356)

```diff
-       generateMipMaps() {
-         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
+       sort(FF) {
+         this.data.sort(FF)
```

#### 225. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2358-L2359` → after: `L6123-L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6123-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6123-L6124) · [Before (L2358-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2358-L2359)

```diff
-       constructor(ss, ds, xs, fs, Bs) {
-         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
+       reset() {
+         this.length = 0
```

#### 226. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2361-L2362` → after: `L6126-L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6126-L6127) · [Before (L2361-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2361-L2362)

```diff
-       setTextures(ss) {
-         Array.isArray(ss) ? this._textures = ss : this._textures = ss ? [ss] : null
+       dispose() {
+         this.reset(), this.data && (this.data.length = 0)
```

#### 227. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2364-L2367` → after: `L6129-L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6129-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6129-L6133) · [Before (L2364-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2364-L2367)

```diff
-       setTexture(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._textures || (this._textures = []), this._textures[ds] !== ss && (this._textures[ds] && xs && this._textures[ds].dispose(), this._textures[ds] = ss)
+       concat(FF) {
+         if (0 !== FF.length) {
+           this.length + FF.length > this.data.length && (this.data.length = 2 * (this.length + FF.length));
+           for (let cF = 0; cF < FF.length; cF++) this.data[this.length++] = (FF.data || FF)[cF]
+         }
```

#### 228. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2369-L2370` → after: `L6135-L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6135-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6135-L6137) · [Before (L2369-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2369-L2370)

```diff
-       setLayerAndFaceIndices(ss, ds) {
-         this._layerIndices = ss, this._faceIndices = ds
+       indexOf(FF) {
+         const cF = this.data.indexOf(FF);
+         return cF >= this.length ? -1 : cF
```

#### 229. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2372-L2376` → after: `L6139-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6139-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6139-L6140) · [Before (L2372-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2372-L2376)

```diff
-       setLayerAndFaceIndex() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ds = arguments.length > 1 ? arguments[1] : void 0,
-           xs = arguments.length > 2 ? arguments[2] : void 0;
-         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== ds && ds >= 0 && (this._layerIndices[ss] = ds), void 0 !== xs && xs >= 0 && (this._faceIndices[ss] = xs)
+       contains(FF) {
+         return -1 !== this.indexOf(FF)
```

#### 230. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2378-L2399` → after: `L6142-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6142-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6142-L6146) · [Before (L2378-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2378-L2399)

```diff
-       createDepthStencilTexture() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Gs = arguments.length > 5 ? arguments[5] : void 0;
-         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = xs, this._depthStencilTextureLabel = Gs, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
-           bilinearFiltering: ds,
-           comparisonFunction: ss,
-           generateStencil: xs,
-           isCube: this._isCube,
-           samples: fs,
-           depthTextureFormat: Bs,
-           label: Gs
-         }, this), this._depthStencilTexture
- ... (6 more removed lines; see GitHub link above)
+     }
+     KF._GlobalId = 0;
+     class sF extends KF {
+       constructor() {
+         super(...arguments), this._duplicateId = 0
```

#### 231. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2401-L2402` → after: `L6148-L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6148-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6148-L6149) · [Before (L2401-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2401-L2402)

```diff
-       _swapAndDie(ss) {
-         this.texture && this.texture._swapAndDie(ss), this._textures = null, this.dispose(!0)
+       push(FF) {
+         super.push(FF), FF.__smartArrayFlags || (FF.__smartArrayFlags = {}), FF.__smartArrayFlags[this._id] = this._duplicateId
```

#### 232. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2404-L2468` → after: `L6151-L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6151-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6151-L6152) · [Before (L2404-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2404-L2468)

```diff
-       _cloneRenderTargetWrapper() {
-         let ss = null;
-         if (this._isMulti) {
-           const ds = this.textures;
-           if (ds && ds.length > 0) {
-             let xs = !1,
-               fs = ds.length,
-               Bs = -1;
-             const Gs = ds[ds.length - 1]._source;
-             14 !== Gs && 12 !== Gs || (xs = !0, Bs = ds[ds.length - 1].format, fs--);
-             const Ys = [],
-               Xs = [],
-               rs = [],
-               Es = [],
-               qs = [],
-               Ns = [],
- ... (49 more removed lines; see GitHub link above)
+       pushNoDuplicate(FF) {
+         return (!FF.__smartArrayFlags || FF.__smartArrayFlags[this._id] !== this._duplicateId) && (this.push(FF), !0)
```

#### 233. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2470-L2473` → after: `L6154-L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6154-L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6154-L6155) · [Before (L2470-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2470-L2473)

```diff
-       _swapRenderTargetWrapper(ss) {
-         if (this._textures && ss._textures)
-           for (let ds = 0; ds < this._textures.length; ++ds) this._textures[ds]._swapAndDie(ss._textures[ds], !1), ss._textures[ds].isReady = !0;
-         this._depthStencilTexture && ss._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ss._depthStencilTexture), ss._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       reset() {
+         super.reset(), this._duplicateId++
```

#### 234. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2475-L2482` → after: `L6157-L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6157-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6157-L6162) · [Before (L2475-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2475-L2482)

```diff
-       _rebuild() {
-         const ss = this._cloneRenderTargetWrapper();
-         if (ss) {
-           if (this._depthStencilTexture) {
-             const ds = this._depthStencilTexture.samplingMode,
-               xs = this._depthStencilTexture.format,
-               fs = 2 === ds || 3 === ds || 11 === ds;
-             ss.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, fs, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, xs, this._depthStencilTextureLabel)
+       concatWithNoDuplicate(FF) {
+         if (0 !== FF.length) {
+           this.length + FF.length > this.data.length && (this.data.length = 2 * (this.length + FF.length));
+           for (let cF = 0; cF < FF.length; cF++) {
+             const IF = (FF.data || FF)[cF];
+             this.pushNoDuplicate(IF)
```

#### 235. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2497` → after: `L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6168) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2497)

```diff
-   44167: (ss, ds, xs) => {
+   43486: (FF, cF, IF) => {
```

#### 236. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2502-L2503` → after: `L6173-L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6173-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6173-L6205) · [Before (L2502-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2502-L2503)

```diff
-       static get ForceFullSceneLoadingForIncremental() {
-         return fs._ForceFullSceneLoadingForIncremental
+       static Eval(FF, cF) {
+         return "true" === (FF = FF.match(/\([^()]*\)/g) ? FF.replace(/\([^()]*\)/g, (FF => (FF = FF.slice(1, FF.length - 1), KF._HandleParenthesisContent(FF, cF)))) : KF._HandleParenthesisContent(FF, cF)) || "false" !== FF && KF.Eval(FF, cF)
+       }
+       static _HandleParenthesisContent(FF, cF) {
+         let IF;
+         cF = cF || (FF => "true" === FF);
+         const sF = FF.split("||");
+         for (const AF in sF)
+           if (Object.prototype.hasOwnProperty.call(sF, AF)) {
+             let FF = KF._SimplifyNegation(sF[AF].trim());
+             const uF = FF.split("&&");
+             if (uF.length > 1)
+               for (let sF = 0; sF < uF.length; ++sF) {
+                 const AF = KF._SimplifyNegation(uF[sF].trim());
+                 if (IF = "true" !== AF && "false" !== AF ? "!" === AF[0] ? !cF(AF.substring(1)) : cF(AF) : "true" === AF, !IF) {
+                   FF = "false";
+ ... (17 more added lines; see GitHub link above)
```

#### 237. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2505-L2506` → after: `L6207-L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6207-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6207-L6215) · [Before (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2505-L2506)

```diff
-       static set ForceFullSceneLoadingForIncremental(ss) {
-         fs._ForceFullSceneLoadingForIncremental = ss
+       static DisableFor(FF) {
+         delete FF._tags, delete FF.hasTags, delete FF.addTags, delete FF.removeTags, delete FF.matchesTagsQuery
+       }
+       static HasTags(FF) {
+         if (!FF._tags) return !1;
+         const cF = FF._tags;
+         for (const IF in cF)
+           if (Object.prototype.hasOwnProperty.call(cF, IF)) return !0;
+         return !1
```

#### 238. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2508-L2509` → after: `L6217-L6225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6217-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6217-L6225) · [Before (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2508-L2509)

```diff
-       static get ShowLoadingScreen() {
-         return fs._ShowLoadingScreen
+       static GetTags(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!FF._tags) return null;
+         if (cF) {
+           const cF = [];
+           for (const IF in FF._tags) Object.prototype.hasOwnProperty.call(FF._tags, IF) && !0 === FF._tags[IF] && cF.push(IF);
+           return cF.join(" ")
+         }
+         return FF._tags
```

#### 239. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2511-L2512` → after: `L6227-L6231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6227-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6227-L6231) · [Before (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2511-L2512)

```diff
-       static set ShowLoadingScreen(ss) {
-         fs._ShowLoadingScreen = ss
+       static AddTagsTo(FF, cF) {
+         if (!cF) return;
+         if ("string" !== typeof cF) return;
+         const IF = cF.split(" ");
+         for (const KF of IF) sF._AddTagTo(FF, KF)
```

#### 240. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2514-L2515` → after: `L6233-L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6233-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6233-L6234) · [Before (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2514-L2515)

```diff
-       static get loggingLevel() {
-         return fs._LoggingLevel
+       static _AddTagTo(FF, cF) {
+         "" !== (cF = cF.trim()) && "true" !== cF && "false" !== cF && (cF.match(/[\s]/) || cF.match(/^([!]|([|]|[&]){2})/) || (sF.EnableFor(FF), FF._tags[cF] = !0))
```

#### 241. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2517-L2518` → after: `L6236-L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6236-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6236-L6239) · [Before (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2517-L2518)

```diff
-       static set loggingLevel(ss) {
-         fs._LoggingLevel = ss
+       static RemoveTagsFrom(FF, cF) {
+         if (!sF.HasTags(FF)) return;
+         const IF = cF.split(" ");
+         for (const KF in IF) sF._RemoveTagFrom(FF, IF[KF])
```

#### 242. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2520-L2521` → after: `L6241-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6241-L6242) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2520-L2521)

```diff
-       static get CleanBoneMatrixWeights() {
-         return fs._CleanBoneMatrixWeights
+       static _RemoveTagFrom(FF, cF) {
+         delete FF._tags[cF]
```

#### 243. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2523-L2524` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6244-L6245) · [Before (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2523-L2524)

```diff
-       static set CleanBoneMatrixWeights(ss) {
-         fs._CleanBoneMatrixWeights = ss
+       static MatchesQuery(FF, cF) {
+         return void 0 === cF || ("" === cF ? sF.HasTags(FF) : KF.Eval(cF, (cF => sF.HasTags(FF) && FF._tags[cF])))
```

#### 244. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2529` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6249) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2529)

```diff
-   43804: (ss, ds, xs) => {
+   43600: (FF, cF, IF) => {
```

#### 245. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2533-L2561` → after: `L6253-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6253-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6253-L6257) · [Before (L2533-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2533-L2561)

```diff
-     var fs = xs(42004);
-     const Bs = new Map;
- 
-     function Gs(ss, ds) {
-       (function(ss) {
-         return Bs.delete(ss)
-       })(ss) && fs.d.Warn(`Extension with the name '${ss}' already exists`), Bs.set(ss, ds)
-     }
- 
-     function Ys(ss, ds) {
-       "image/ktx" !== ds && "image/ktx2" !== ds || (ss = ".ktx"), Bs.has(ss) || (ss.endsWith(".ies") && Gs(".ies", (async () => await xs.e(662).then((() => xs(56686))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Gs(".dds", (async () => await xs.e(660).then((( … [truncated]
-       const fs = Bs.get(ss);
-       return fs ? Promise.resolve(fs(ds)) : null
-     }
-   },
-   44190: (ss, ds, xs) => {
- ... (13 more removed lines; see GitHub link above)
+     var KF = IF(43592),
+       sF = IF(40097);
+     class AF {
+       constructor(FF) {
+         this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new sF.c, this._scene = FF
```

#### 246. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2563-L2564` → after: `L6259-L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6259-L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6259-L6262) · [Before (L2563-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2563-L2564)

```diff
-       getChildren() {
-         return this.dfs
+       _prepareBuffers() {
+         if (this._vertexBuffers[KF.o.PositionKind]) return;
+         const FF = [];
+         FF.push(1, 1), FF.push(-1, 1), FF.push(-1, -1), FF.push(1, -1), this._vertexBuffers[KF.o.PositionKind] = new KF.o(this._scene.gY(), FF, KF.o.PositionKind, !1, !1, 2), this._buildIndexBuffer()
```

#### 247. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2566-L2567` → after: `L6264-L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6264-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6264-L6266) · [Before (L2566-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2566-L2567)

```diff
-       constructor(ss, ds) {
-         super(ss, ds, !0), this._waitingSubMaterialsUniqueIds = [], this.x_().addMultiMaterial(this), this.dfs = [], this._storeEffectOnSubMeshes = !0
+       _buildIndexBuffer() {
+         const FF = [];
+         FF.push(0), FF.push(1), FF.push(2), FF.push(0), FF.push(2), FF.push(3), this._indexBuffer = this._scene.gY().createIndexBuffer(FF)
```

#### 248. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2569-L2580` → after: `L6268-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6268-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6268-L6273) · [Before (L2569-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2569-L2580)

```diff
-       _hookArray(ss) {
-         var ds = this;
-         const xs = ss.push;
-         ss.push = function() {
-           for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
-           const Ys = xs.apply(ss, Bs);
-           return ds._markAllSubMeshesAsTexturesDirty(), Ys
-         };
-         const fs = ss.splice;
-         ss.splice = (ds, xs) => {
-           const Bs = fs.call(ss, ds, xs ?? ss.length);
-           return this._markAllSubMeshesAsTexturesDirty(), Bs
+       _getActivePostProcesses(FF) {
+         const cF = this._activePostProcesses;
+         cF.length = 0;
+         for (let IF = 0; IF < FF.length; IF++) {
+           const KF = FF[IF];
+           KF && cF.push(KF)
```

#### 249. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2583-L2596` → after: `L6277-L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6277-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6277-L6279) · [Before (L2583-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2583-L2596)

```diff
-       getSubMaterial(ss) {
-         return ss < 0 || ss >= this.dfs.length ? this.x_().defaultMaterial : this.dfs[ss]
-       }
-       getActiveTextures() {
-         return super.getActiveTextures().concat(...this.dfs.map((ss => ss ? ss.getActiveTextures() : [])))
-       }
-       hasTexture(ss) {
-         if (super.hasTexture(ss)) return !0;
-         for (let ds = 0; ds < this.dfs.length; ds++)
-           if (this.dfs[ds]?.hasTexture(ss)) return !0;
-         return !1
-       }
-       getClassName() {
-         return "MultiMaterial"
+       _rebuild() {
+         const FF = this._vertexBuffers[KF.o.PositionKind];
+         FF && (FF._rebuild(), this._buildIndexBuffer())
```

#### 250. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2598-L2609` → after: `L6281-L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6281-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6281-L6285) · [Before (L2598-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2598-L2609)

```diff
-       isReadyForSubMesh(ss, ds, xs) {
-         for (let fs = 0; fs < this.dfs.length; fs++) {
-           const Bs = this.dfs[fs];
-           if (Bs) {
-             if (Bs._storeEffectOnSubMeshes) {
-               if (!Bs.isReadyForSubMesh(ss, ds, xs)) return !1;
-               continue
-             }
-             if (!Bs.isReady(ss)) return !1
-           }
-         }
-         return !0
+       _prepareFrame() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const IF = this._scene.activeCamera;
+         return !!IF && (cF = cF || this._getActivePostProcesses(IF._postProcesses), !(!cF || 0 === cF.length || !this._scene.postProcessesEnabled) && (cF[0].activate(IF, FF, null !== cF && void 0 !== cF), !0))
```

#### 251. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2611-L2616` → after: `L6287-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6287-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6287-L6299) · [Before (L2611-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2611-L2616)

```diff
-       clone(ss, ds) {
-         const xs = new Ys(ss, this.x_());
-         for (let fs = 0; fs < this.dfs.length; fs++) {
-           let Bs;
-           const Gs = this.dfs[fs];
-           Bs = ds && Gs ? Gs.clone(ss + "-" + Gs.name) : this.dfs[fs], xs.dfs.push(Bs)
+       directRender(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+           AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FF.length;
+         const iF = this._scene.gY();
+         for (let bF = 0; bF < uF; bF++) {
+           bF < FF.length - 1 ? FF[bF + 1].activate(this._scene.activeCamera || this._scene, cF?.texture) : (cF ? iF.bindFramebuffer(cF, KF, void 0, void 0, IF, sF) : AF || iF.restoreDefaultFramebuffer(), iF._debugInsertMarker?.(`post process ${FF[bF].name} output`));
+           const uF = FF[bF],
+             oF = uF.apply();
+           oF && (uF.onBeforeRenderObservable.notifyObservers(oF), this._prepareBuffers(), iF.bindBuffers(this._vertexBuffers, this._indexBuffer, oF), iF.drawElementsType(0, 0, 6), uF.onAfterRenderObservable.notifyObservers(oF))
```

#### 252. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2618` → after: `L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6301) · [Before (L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2618)

```diff
-         return xs
+         iF.setDepthBuffer(!0), iF.setDepthWrite(!0)
```

#### 253. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2620-L2625` → after: `L6303-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6303-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6303-L6313) · [Before (L2620-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2620-L2625)

```diff
-       serialize() {
-         const ss = {};
-         ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, Bs.c && (ss.tags = Bs.c.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
-         for (let ds = 0; ds < this.dfs.length; ds++) {
-           const xs = this.dfs[ds];
-           xs ? (ss.materialsUniqueIds.push(xs.uniqueId), ss.materials.push(xs.id)) : (ss.materialsUniqueIds.push(null), ss.materials.push(null))
+       _finalizeFrame(FF, cF, IF, KF) {
+         let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const AF = this._scene.activeCamera;
+         if (!AF) return;
+         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (KF = KF || this._getActivePostProcesses(AF._postProcesses)).length || !this._scene.postProcessesEnabled) return;
+         const uF = this._scene.gY();
+         for (let iF = 0, bF = KF.length; iF < bF; iF++) {
+           const oF = KF[iF];
+           if (iF < bF - 1 ? oF._outputTexture = KF[iF + 1].activate(AF, cF?.texture) : (cF ? (uF.bindFramebuffer(cF, IF, void 0, void 0, sF), oF._outputTexture = cF) : (uF.restoreDefaultFramebuffer(), oF._outputTexture = null), uF._debugInsertMarker?.(`post process ${KF[iF].name} … [truncated]
+           const rF = oF.apply();
+           rF && (oF.onBeforeRenderObservable.notifyObservers(rF), this._prepareBuffers(), uF.bindBuffers(this._vertexBuffers, this._indexBuffer, rF), uF.drawElementsType(0, 0, 6), oF.onAfterRenderObservable.notifyObservers(rF))
```

#### 254. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2627` → after: `L6315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6315) · [Before (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2627)

```diff
-         return ss
+         uF.setDepthBuffer(!0), uF.setDepthWrite(!0), uF.setAlphaMode(0)
```

#### 255. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2629-L2638` → after: `L6317-L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6317-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6317-L6319) · [Before (L2629-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2629-L2638)

```diff
-       dispose(ss, ds, xs) {
-         const fs = this.x_();
-         if (!fs) return;
-         if (xs)
-           for (let Gs = 0; Gs < this.dfs.length; Gs++) {
-             const xs = this.dfs[Gs];
-             xs && xs.dispose(ss, ds)
-           }
-         const Bs = fs.multiMaterials.indexOf(this);
-         Bs >= 0 && fs.multiMaterials.splice(Bs, 1), super.dispose(ss, ds)
+       dispose() {
+         const FF = this._vertexBuffers[KF.o.PositionKind];
+         FF && (FF.dispose(), this._vertexBuffers[KF.o.PositionKind] = null), this._indexBuffer && (this._scene.gY()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
```

#### 256. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2644-L2652` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6334) · [Before (L2644-L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2644-L2652)

```diff
-       const xs = new Ys(ss.name, ds);
-       if (xs.id = ss.id, xs._loadedUniqueId = ss.uniqueId, Bs.c && Bs.c.AddTagsTo(xs, ss.tags), ss.materialsUniqueIds) xs._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
-       else
-         for (const fs of ss.materials) xs.dfs.push(ds.getLastMaterialById(fs));
-       return xs
-     }
- 
-     function Es() {
-       Xs || (Xs = !0, Ys.ParseMultiMaterial = rs, (0, Gs.e)("BABYLON.MultiMaterial", Ys))
+       for (; FF.length < cF;) FF.push(void 0)
```

#### 257. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2680-L2681` → after: `L6337-L6338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6337-L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6337-L6338) · [Before (L2680-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2680-L2681)

```diff
-       constructor() {
-         this.preScaled = !1, this.l00 = fs.o.Zero(), this.l1_1 = fs.o.Zero(), this.l10 = fs.o.Zero(), this.l11 = fs.o.Zero(), this.l2_2 = fs.o.Zero(), this.l2_1 = fs.o.Zero(), this.l20 = fs.o.Zero(), this.l21 = fs.o.Zero(), this.l22 = fs.o.Zero()
+       set opaqueSortCompareFn(FF) {
+         this._opaqueSortCompareFn = FF || oF.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
```

#### 258. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2683-L2687` → after: `L6340-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6340-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6340-L6341) · [Before (L2683-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2683-L2687)

```diff
-       addLight(ss, ds, xs) {
-         fs.k.kK[0].set(ds.r, ds.g, ds.b);
-         const Bs = fs.k.kK[0],
-           Gs = fs.k.kK[1];
-         Bs.scaleToRef(xs, Gs), Gs.scaleToRef(Ys(0, ss), fs.k.kK[2]), this.l00.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(1, ss), fs.k.kK[2]), this.l1_1.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(2, ss), fs.k.kK[2]), this.l10.addInPlace(fs.k.kK[2]), Gs.scaleToRef(Ys(3, ss), fs.k.kK[2] … [truncated]
+       set alphaTestSortCompareFn(FF) {
+         this._alphaTestSortCompareFn = FF || oF.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
```

#### 259. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2689-L2690` → after: `L6343-L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6343-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6343-L6401) · [Before (L2689-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2689-L2690)

```diff
-       scaleInPlace(ss) {
-         this.l00.scaleInPlace(ss), this.l1_1.scaleInPlace(ss), this.l10.scaleInPlace(ss), this.l11.scaleInPlace(ss), this.l2_2.scaleInPlace(ss), this.l2_1.scaleInPlace(ss), this.l20.scaleInPlace(ss), this.l21.scaleInPlace(ss), this.l22.scaleInPlace(ss)
+       set transparentSortCompareFn(FF) {
+         this._transparentSortCompareFn = FF || oF.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
+       }
+       constructor(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         this.index = FF, this._opaqueSubMeshes = new KF.f(256), this._transparentSubMeshes = new KF.f(256), this._alphaTestSubMeshes = new KF.f(256), this._depthOnlySubMeshes = new KF.f(256), this._particleSystems = new KF.f(256), this._spriteManagers = new KF.f(256), this._empty … [truncated]
+       }
+       render(FF, cF, IF, KF) {
+         let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           uF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           iF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           bF = arguments.length > 8 ? arguments[8] : void 0;
+         if (FF) return void FF(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
+ ... (43 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2692-L2693` → after: `L6403-L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6403-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6403-L6419) · [Before (L2692-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2692-L2693)

```diff
-       convertIncidentRadianceToIrradiance() {
-         this.l00.scaleInPlace(Xs[0]), this.l1_1.scaleInPlace(Xs[1]), this.l10.scaleInPlace(Xs[2]), this.l11.scaleInPlace(Xs[3]), this.l2_2.scaleInPlace(Xs[4]), this.l2_1.scaleInPlace(Xs[5]), this.l20.scaleInPlace(Xs[6]), this.l21.scaleInPlace(Xs[7]), this.l22.scaleInPlace(Xs[8])
+       static _DrawSorted(FF, cF, IF, KF) {
+         let sF;
+         const AF = FF[0].getMesh().vN();
+         for (let uF = 0; uF < cF; uF++) {
+           if (sF = FF[uF], AF._activeMeshesFrozenButKeepClipping && !sF.isInFrustum(AF._frustumPlanes)) continue;
+           let cF = !1;
+           if (IF) {
+             const FF = sF.Kz();
+             if (FF && FF.needDepthPrePass && !KF) {
+               cF = !0;
+               const IF = FF.vN().gY();
+               IF.setColorWrite(!1), IF.setAlphaMode(0), sF.render(!1), IF.setColorWrite(!0)
+             }
+           }
+           const iF = sF._renderingMesh;
+           !cF && iF._renderRunFollower(sF, IF) || sF.render(IF)
+ ... (1 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2695-L2696` → after: `L6421-L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6421-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6421-L6461) · [Before (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2695-L2696)

```diff
-       convertIrradianceToLambertianRadiance() {
-         this.scaleInPlace(1 / Math.PI)
+       static _StableSort(FF, cF, IF) {
+         for (let KF = 0; KF < cF; KF += 16) {
+           const sF = Math.min(KF + 16, cF);
+           for (let cF = KF + 1; cF < sF; cF++) {
+             const sF = FF[cF];
+             let AF = KF,
+               uF = cF;
+             for (; AF < uF;) {
+               const cF = AF + uF >>> 1;
+               IF(sF, FF[cF]) < 0 ? uF = cF : AF = cF + 1
+             }
+             for (let IF = cF; IF > AF; IF--) FF[IF] = FF[IF - 1];
+             FF[AF] = sF
+           }
+         }
+         if (!(cF <= 16)) {
+ ... (25 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2698-L2699` → after: `L6463-L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6463-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6463-L6464) · [Before (L2698-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2698-L2699)

```diff
-       preScaleForRendering() {
-         this.preScaled = !0, this.l00.scaleInPlace(Bs[0]), this.l1_1.scaleInPlace(Bs[1]), this.l10.scaleInPlace(Bs[2]), this.l11.scaleInPlace(Bs[3]), this.l2_2.scaleInPlace(Bs[4]), this.l2_1.scaleInPlace(Bs[5]), this.l20.scaleInPlace(Bs[6]), this.l21.scaleInPlace(Bs[7]), this.l22 … [truncated]
+       static defaultTransparentSortCompare(FF, cF) {
+         return FF._alphaIndex > cF._alphaIndex ? 1 : FF._alphaIndex < cF._alphaIndex ? -1 : oF.backToFrontSortCompare(FF, cF)
```

#### 263. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2701-L2702` → after: `L6466-L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6466-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6466-L6467) · [Before (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2701-L2702)

```diff
-       updateFromArray(ss) {
-         return fs.o.FromArrayToRef(ss[0], 0, this.l00), fs.o.FromArrayToRef(ss[1], 0, this.l1_1), fs.o.FromArrayToRef(ss[2], 0, this.l10), fs.o.FromArrayToRef(ss[3], 0, this.l11), fs.o.FromArrayToRef(ss[4], 0, this.l2_2), fs.o.FromArrayToRef(ss[5], 0, this.l2_1), fs.o.FromArrayTo … [truncated]
+       static backToFrontSortCompare(FF, cF) {
+         return FF._distanceToCamera < cF._distanceToCamera ? 1 : FF._distanceToCamera > cF._distanceToCamera ? -1 : 0
```

#### 264. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2704-L2705` → after: `L6469-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6469-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6469-L6470) · [Before (L2704-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2704-L2705)

```diff
-       updateFromFloatsArray(ss) {
-         return fs.o.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), fs.o.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), fs.o.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), fs.o.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), fs.o.FromFloatsToRef(ss[12], ss[13], ss[14], this. … [truncated]
+       static frontToBackSortCompare(FF, cF) {
+         return FF._distanceToCamera < cF._distanceToCamera ? -1 : FF._distanceToCamera > cF._distanceToCamera ? 1 : 0
```

#### 265. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2707-L2708` → after: `L6472-L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6472-L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6472-L6475) · [Before (L2707-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2707-L2708)

```diff
-       static FromArray(ss) {
-         return (new rs).updateFromArray(ss)
+       static PainterSortCompare(FF, cF) {
+         const IF = FF.getMesh(),
+           KF = cF.getMesh();
+         return IF.material && KF.material ? IF.material.uniqueId - KF.material.uniqueId : IF.uniqueId - KF.uniqueId
```

#### 266. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2710-L2712` → after: `L6477-L6478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6477-L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6477-L6478) · [Before (L2710-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2710-L2712)

```diff
-       static FromPolynomial(ss) {
-         const ds = new rs;
-         return ds.l00 = ss.xx.scale(.376127).add(ss.yy.scale(.376127)).add(ss.zz.scale(.376126)), ds.l1_1 = ss.y.scale(.977204), ds.l10 = ss.z.scale(.977204), ds.l11 = ss.x.scale(.977204), ds.l2_2 = ss.xy.scale(1.16538), ds.l2_1 = ss.yz.scale(1.16538), ds.l20 = ss.zz.scale(1.3456 … [truncated]
+       prepare() {
+         this._opaqueSubMeshes.reset(), this._transparentSubMeshes.reset(), this._alphaTestSubMeshes.reset(), this._depthOnlySubMeshes.reset(), this._particleSystems.reset(), this.prepareSprites(), this._edgesRenderers.reset(), this._empty = !0
```

#### 267. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2714-L2717` → after: `L6480-L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6480-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6480-L6481) · [Before (L2714-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2714-L2717)

```diff
-     }
-     class Es {
-       constructor() {
-         this.x = fs.o.Zero(), this.y = fs.o.Zero(), this.z = fs.o.Zero(), this.xx = fs.o.Zero(), this.yy = fs.o.Zero(), this.zz = fs.o.Zero(), this.xy = fs.o.Zero(), this.yz = fs.o.Zero(), this.zx = fs.o.Zero()
+       prepareSprites() {
+         this._spriteManagers.reset()
```

#### 268. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2719-L2720` → after: `L6483-L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6483-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6483-L6484) · [Before (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2719-L2720)

```diff
-       get preScaledHarmonics() {
-         return this._harmonics || (this._harmonics = rs.FromPolynomial(this)), this._harmonics.preScaled || this._harmonics.preScaleForRendering(), this._harmonics
+       dispose() {
+         this._opaqueSubMeshes.dispose(), this._transparentSubMeshes.dispose(), this._alphaTestSubMeshes.dispose(), this._depthOnlySubMeshes.dispose(), this._particleSystems.dispose(), this._spriteManagers.dispose(), this._edgesRenderers.dispose()
```

#### 269. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2722-L2725` → after: `L6486-L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6486-L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6486-L6487) · [Before (L2722-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2722-L2725)

```diff
-       addAmbient(ss) {
-         fs.k.kK[0].Bfs(ss.r, ss.g, ss.b);
-         const ds = fs.k.kK[0];
-         this.xx.addInPlace(ds), this.yy.addInPlace(ds), this.zz.addInPlace(ds)
+       dispatch(FF, cF, IF) {
+         void 0 === cF && (cF = FF.getMesh()), void 0 === IF && (IF = FF.Kz()), null !== IF && void 0 !== IF && (IF.needAlphaBlendingForMesh(cF) ? this._transparentSubMeshes.push(FF) : IF.needAlphaTestingForMesh(cF) ? (IF.needDepthPrePass && !this.disableDepthPrePass && this._dept … [truncated]
```

#### 270. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2727-L2728` → after: `L6489-L6490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6489-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6489-L6490) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2727-L2728)

```diff
-       scaleInPlace(ss) {
-         this.x.scaleInPlace(ss), this.y.scaleInPlace(ss), this.z.scaleInPlace(ss), this.xx.scaleInPlace(ss), this.yy.scaleInPlace(ss), this.zz.scaleInPlace(ss), this.yz.scaleInPlace(ss), this.zx.scaleInPlace(ss), this.xy.scaleInPlace(ss)
+       dispatchSprites(FF) {
+         this._spriteManagers.push(FF), this._empty = !1
```

#### 271. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2730-L2731` → after: `L6492-L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6492-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6492-L6493) · [Before (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2730-L2731)

```diff
-       updateFromHarmonics(ss) {
-         return this._harmonics = ss, this.x.Xk(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.Xk(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.Xk(ss.l10), this.z.scaleInPlace(1.02333), this.xx.Xk(ss.l00), fs.k.kK[0].Xk(ss.l20).scaleInPlace(.24770 … [truncated]
+       dispatchParticles(FF) {
+         this._particleSystems.push(FF), this._empty = !1
```

#### 272. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2733-L2734` → after: `L6495-L6505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6495-L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6495-L6505) · [Before (L2733-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2733-L2734)

```diff
-       static FromHarmonics(ss) {
-         return (new Es).updateFromHarmonics(ss)
+       _renderParticles(FF) {
+         if (0 === this._particleSystems.length) return;
+         const cF = this._scene.activeCamera;
+         this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+         for (let IF = 0; IF < this._particleSystems.length; IF++) {
+           const KF = this._particleSystems.data[IF];
+           if (0 === (cF && cF.layerMask & KF.layerMask)) continue;
+           const sF = KF.emitter;
+           sF.position && FF && -1 === FF.indexOf(sF) || this._scene._activeParticles.addCount(KF.render(), !1)
+         }
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
```

#### 273. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2736-L2738` → after: `L6507-L6515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6507-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6507-L6515) · [Before (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2736-L2738)

```diff
-       static FromArray(ss) {
-         const ds = new Es;
-         return fs.o.FromArrayToRef(ss[0], 0, ds.x), fs.o.FromArrayToRef(ss[1], 0, ds.y), fs.o.FromArrayToRef(ss[2], 0, ds.z), fs.o.FromArrayToRef(ss[3], 0, ds.xx), fs.o.FromArrayToRef(ss[4], 0, ds.yy), fs.o.FromArrayToRef(ss[5], 0, ds.zz), fs.o.FromArrayToRef(ss[6], 0, ds.yz), fs … [truncated]
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const FF = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let cF = 0; cF < this._spriteManagers.length; cF++) {
+           const IF = this._spriteManagers.data[cF];
+           0 !== (FF && FF.layerMask & IF.layerMask) && IF.render()
+         }
+         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
```

#### 274. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2742` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6520) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2742)

```diff
-   44178: (ss, ds, xs) => {
+   43608: (FF, cF, IF) => {
```

#### 275. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2744-L2745` → after: `L6522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6522) · [Before (L2744-L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2744-L2745)

```diff
-       c: () => Ts,
-       g: () => Zs
+       e: () => AF
```

#### 276. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2747-L2755` → after: `L6524-L6525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6524-L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6524-L6525) · [Before (L2747-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2747-L2755)

```diff
-     var fs = xs(43720),
-       Bs = xs(40298),
-       Gs = xs(40273),
-       Ys = xs(43867),
-       Xs = xs(44152),
-       rs = xs(44183),
-       Es = xs(43862),
-       qs = xs(44038),
-       Ns = xs(43853);
+     var KF = IF(43614);
+     class sF {}
```

#### 277. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2757-L2805` → after: `L6527-L6528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6527-L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6527-L6528) · [Before (L2757-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2757-L2805)

```diff
-       constructor() {
-         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Gs.o(0, 0, 0), this._diffPositionForCollisions = new Gs.o(0, 0, 0), this._collisionResponse = !0
-       }
-     }
-     var ws, Ls, Vs, Fs = xs(43610),
-       is = xs(43787),
-       Os = xs(44049),
-       ps = xs(40390),
-       us = xs(40277),
-       gs = xs(43935),
-       es = xs(42004),
-       Rs = xs(43723),
-       Ss = xs(43623),
-       bs = xs(40317);
- 
-     function Ws(ss, ds) {
- ... (33 more removed lines; see GitHub link above)
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
```

#### 278. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2807-L2816` → after: `L6530-L6532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6530-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6530-L6532) · [Before (L2807-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2807-L2816)

```diff
-       return !0
-     }
-     class vs {
-       constructor() {
-         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Gs.o.Zero(), this.subDiv = {
-           max: 1,
-           X: 1,
-           Y: 1,
-           Z: 1
-         }, this.facetDepthSort = !1, this.facetDepthSortEnabled = !1
+       set disableDepthPrePass(FF) {
+         this._disableDepthPrePass = FF;
+         for (const cF of this._renderingGroups) cF.disableDepthPrePass = FF
```

#### 279. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2818-L2821` → after: `L6534-L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6534-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6534-L6535) · [Before (L2818-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2818-L2821)

```diff
-     }
-     class Us {
-       constructor() {
-         this._hasVertexAlpha = !1, this._useVertexColors = !0, this._numBoneInfluencers = 4, this._applyFog = !0, this._receiveShadows = !1, this._facetData = new vs, this._visibility = 1, this._skeleton = null, this._layerMask = 268435455, this._computeBonesUsingShaders = !0, th … [truncated]
+       get maintainStateBetweenFrames() {
+         return this._maintainStateBetweenFrames
```

#### 280. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2823-L3668` → after: `L6537-L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6537-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6537-L6581) · [Before (L2823-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2823-L3668)

```diff
-     }
-     let Ts = (() => {
-         var ss;
-         let ds, Ks = rs.d,
-           ws = [];
-         return ss = class extends Ks {
-           static get BILLBOARDMODE_NONE() {
-             return rs.d.BILLBOARDMODE_NONE
-           }
-           static get BILLBOARDMODE_X() {
-             return rs.d.BILLBOARDMODE_X
-           }
-           static get BILLBOARDMODE_Y() {
-             return rs.d.BILLBOARDMODE_Y
-           }
-           static get BILLBOARDMODE_Z() {
- ... (830 more removed lines; see GitHub link above)
+       set maintainStateBetweenFrames(FF) {
+         FF !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = FF, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
+       }
+       restoreDispachedFlags() {
+         for (const FF of this._scene.meshes)
+           if (FF.dL)
+             for (const cF of FF.dL) cF._wasDispatched = !1;
+         if (this._scene.spriteManagers)
+           for (const FF of this._scene.spriteManagers) FF._wasDispatched = !1;
+         for (const FF of this._scene.uC) FF._wasDispatched = !1
+       }
+       constructor(FF) {
+         this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderin … [truncated]
+         for (let cF = AF.MIN_RENDERINGGROUPS; cF < AF.MAX_RENDERINGGROUPS; cF++) this._autoClearDepthStencil[cF] = {
+           autoClear: !0,
+           depth: !0,
+ ... (29 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3670-L3674` → after: `L6583-L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6583-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6583-L6590) · [Before (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3670-L3674)

```diff
-           alignWithNormal(ss, ds) {
-             ds || (ds = gs.d.Y);
-             const xs = Gs.k.kK[0],
-               fs = Gs.k.kK[1];
-             return Gs.o.CrossToRef(ds, ss, fs), Gs.o.CrossToRef(ss, fs, xs), this.rotationQuaternion ? Gs.f.RotationQuaternionFromAxisToRef(xs, ss, fs, this.rotationQuaternion) : Gs.o.RotationFromAxisToRef(xs, ss, fs, this.rotation), this
+         for (let QF = AF.MIN_RENDERINGGROUPS; QF < AF.MAX_RENDERINGGROUPS; QF++) {
+           this._depthStencilBufferAlreadyCleaned = QF === AF.MIN_RENDERINGGROUPS;
+           const rF = this._renderingGroups[QF];
+           if (!rF || rF._empty) continue;
+           const kF = 1 << QF;
+           if (GF.renderingGroupId = QF, this._scene.onBeforeRenderingGroupObservable.notifyObservers(GF, kF), AF.AUTOCLEAR) {
+             const FF = this._useSceneAutoClearSetup ? this._scene.getAutoClearDepthStencilSetup(QF) : this._autoClearDepthStencil[QF];
+             FF && FF.autoClear && this._clearDepthStencilBuffer(FF.depth, FF.stencil)
```

#### 282. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3676-L3677` → after: `L6592-L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6592-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6592-L6593) · [Before (L3676-L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3676-L3677)

```diff
-           _checkOcclusionQuery() {
-             return !1
+           for (let FF = 0, cF = this._scene._beforeRenderingGroupDrawStage; FF < cF.length; FF++) {
+             cF[FF].action(QF)
```

#### 283. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3679-L3680` → after: `L6595-L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6595-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6595-L6597) · [Before (L3679-L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3679-L3680)

```diff
-           disableEdgesRendering() {
-             throw (0, Fs.h)("EdgesRenderer")
+           rF.render(FF, KF, IF, cF, sF, uF, iF, bF, oF);
+           for (let FF = 0, cF = this._scene._afterRenderingGroupDrawStage; FF < cF.length; FF++) {
+             cF[FF].action(QF)
```

#### 284. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3682-L3683` → after: `L6599-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6599-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6599-L6606) · [Before (L3682-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3682-L3683)

```diff
-           enableEdgesRendering(ss, ds, xs) {
-             throw (0, Fs.h)("EdgesRenderer")
+           this._scene.onAfterRenderingGroupObservable.notifyObservers(GF, kF)
+         }
+       }
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let FF = AF.MIN_RENDERINGGROUPS; FF < AF.MAX_RENDERINGGROUPS; FF++) {
+             const cF = this._renderingGroups[FF];
+             cF && cF.prepare()
```

#### 285. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3685-L3686` → after: `L6608-L6613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6608-L6613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6608-L6613) · [Before (L3685-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3685-L3686)

```diff
-           getConnectedParticleSystems() {
-             return this._scene.pU.filter((ss => ss.emitter === this))
+       }
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let FF = AF.MIN_RENDERINGGROUPS; FF < AF.MAX_RENDERINGGROUPS; FF++) {
+             const cF = this._renderingGroups[FF];
+             cF && cF.prepareSprites()
```

#### 286. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3688-L3714` → after: `L6615-L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6615-L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6615-L6659) · [Before (L3688-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3688-L3714)

```diff
-         }, (() => {
-           const xs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ks[Symbol.metadata] ?? null) : void 0;
-           ds = [Rs.h.filter((function() {
-             return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 3 ? void 0 : arguments[3]) && !Array.isArray(arguments.length <= 4 ? void 0 : arguments[4]) && !Array.isArray(arguments.length <= 5 ? void 0 : arguments[5]) && ! … [truncated]
-           }))], (0, fs.h)(ss, null, ds, {
-             kind: "method",
-             name: "_ApplySkeleton",
-             static: !0,
-             private: !1,
-             access: {
-               has: ss => "_ApplySkeleton" in ss,
-               get: ss => ss._ApplySkeleton
-             },
-             metadata: xs
-           }, null, ws), xs && Object.defineProperty(ss, Symbol.metadata, {
-             enumerable: !0,
- ... (11 more removed lines; see GitHub link above)
+       }
+       dispose() {
+         this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
+       }
+       freeRenderingGroups() {
+         for (let FF = AF.MIN_RENDERINGGROUPS; FF < AF.MAX_RENDERINGGROUPS; FF++) {
+           const cF = this._renderingGroups[FF];
+           cF && cF.dispose()
+         }
+       }
+       _prepareRenderingGroup(FF) {
+         void 0 === this._renderingGroups[FF] && (this._renderingGroups[FF] = new KF.c(FF, this._scene, this._customOpaqueSortCompareFn[FF], this._customAlphaTestSortCompareFn[FF], this._customTransparentSortCompareFn[FF]), this._renderingGroups[FF].disableDepthPrePass = this._dis … [truncated]
+       }
+       dispatchSprites(FF) {
+         this.maintainStateBetweenFrames && FF._wasDispatched || (FF._wasDispatched = !0, this.getRenderingGroup(FF.renderingGroupId).dispatchSprites(FF))
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3716` → after: `L6661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6661) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3716)

```diff
-   44161: (ss, ds, xs) => {
+   43378: (FF, cF, IF) => {
```

#### 288. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3718` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6663) · [Before (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3718)

```diff
-       e: () => is
+       d: () => KF
```

#### 289. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3735-L3746` → after: `L6666-L6667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6666-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6666-L6667) · [Before (L3735-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3735-L3746)

```diff
-       get boundingBias() {
-         return this._boundingBias
-       }
-       set boundingBias(ss) {
-         this._boundingBias ? this._boundingBias.Xk(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
-       }
-       static CreateGeometryForMesh(ss) {
-         const ds = new is(is.RandomId(), ss.x_());
-         return ds.applyToMesh(ss), ds
-       }
-       get meshes() {
-         return this._meshes
+       constructor(FF) {
+         this._supportBlendParametersPerTarget = FF, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
```

#### 290. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3748-L3755` → after: `L6669-L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6669-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6669-L6670) · [Before (L3748-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3748-L3755)

```diff
-       constructor(ss, ds, xs) {
-         let Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         this.delayLoadState = 0, this._totalVertices = 0, this._isDisposed = !1, this._extend = {
-           minimum: new fs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-           maximum: new fs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
-         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = ds || Ls.c.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
+       get isDirty() {
+         return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
```

#### 291. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3757-L3758` → after: `L6672-L6673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6672-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6672-L6673) · [Before (L3757-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3757-L3758)

```diff
-       get extend() {
-         return this._extend
+       get alphaBlend() {
+         return this._numTargetEnabled > 0
```

#### 292. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3760-L3761` → after: `L6675-L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6675-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6675-L6676) · [Before (L3760-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3760-L3761)

```diff
-       x_() {
-         return this._scene
+       set alphaBlend(FF) {
+         this.setAlphaBlend(FF)
```

#### 293. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3763-L3764` → after: `L6678-L6680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6678-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6678-L6680) · [Before (L3763-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3763-L3764)

```diff
-       IK() {
-         return this._engine
+       setAlphaBlend(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this._alphaBlend[cF] !== FF && (FF ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[cF] = FF, this._isAlphaBlendDirty = !0)
```

#### 294. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3766-L3767` → after: `L6682-L6683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6682-L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6682-L6683) · [Before (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3766-L3767)

```diff
-       isReady() {
-         return 1 === this.delayLoadState || 0 === this.delayLoadState
+       setAlphaBlendConstants(FF, cF, IF, KF) {
+         this._blendConstants[0] === FF && this._blendConstants[1] === cF && this._blendConstants[2] === IF && this._blendConstants[3] === KF || (this._blendConstants[0] = FF, this._blendConstants[1] = cF, this._blendConstants[2] = IF, this._blendConstants[3] = KF, this._isBlendCo … [truncated]
```

#### 295. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3769-L3772` → after: `L6685-L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6685-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6685-L6687) · [Before (L3769-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3769-L3772)

```diff
-       get doNotSerialize() {
-         for (let ss = 0; ss < this._meshes.length; ss++)
-           if (!this._meshes[ss].doNotSerialize) return !1;
-         return !0
+       setAlphaBlendFunctionParameters(FF, cF, IF, KF) {
+         const sF = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
+         this._blendFunctionParameters[sF + 0] === FF && this._blendFunctionParameters[sF + 1] === cF && this._blendFunctionParameters[sF + 2] === IF && this._blendFunctionParameters[sF + 3] === KF || (this._blendFunctionParameters[sF + 0] = FF, this._blendFunctionParameters[sF +  … [truncated]
```

#### 296. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3774-L3780` → after: `L6689-L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6689-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6689-L6691) · [Before (L3774-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3774-L3780)

```diff
-       _rebuild() {
-         this._vertexArrayObjects && (this._vertexArrayObjects = {}), 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer"));
-         const ss = new Set;
-         for (const ds in this._vertexBuffers) ss.add(this._vertexBuffers[ds].getWrapperBuffer());
-         ss.forEach((ss => {
-           ss._rebuild()
-         }))
+       setAlphaEquationParameters(FF, cF) {
+         const IF = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
+         this._blendEquationParameters[IF + 0] === FF && this._blendEquationParameters[IF + 1] === cF || (this._blendEquationParameters[IF + 0] = FF, this._blendEquationParameters[IF + 1] = cF, this._isBlendEquationParametersDirty = !0)
```

#### 297. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3782-L3783` → after: `L6693-L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6693-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6693-L6694) · [Before (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3782-L3783)

```diff
-       setAllVerticesData(ss, ds) {
-         ss.applyToGeometry(this, ds), this._notifyUpdate()
+       reset() {
+         this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this. … [truncated]
```

#### 298. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3785-L3810` → after: `L6696-L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6696-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6696-L6708) · [Before (L3785-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3785-L3810)

```diff
-       setVerticesData(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fs = arguments.length > 3 ? arguments[3] : void 0;
-         xs && Array.isArray(ds) && (ds = new Float32Array(ds));
-         const Bs = new Ys.l(this._engine, ds, ss, {
-           updatable: xs,
-           postponeInternalCreation: 0 === this._meshes.length,
-           stride: fs,
-           label: "Geometry_" + this.id + "_" + ss
-         });
-         this.setVerticesBuffer(Bs)
-       }
-       removeVerticesData(ss) {
-         this._vertexBuffers[ss] && (this._vertexBuffers[ss].dispose(), delete this._vertexBuffers[ss]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
-       }
-       setVerticesBuffer(ss) {
- ... (10 more removed lines; see GitHub link above)
+       apply(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._numTargets !== cF && (this._numTargets = cF, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== IF && (this._blendDisabledTargetsMask = IF, this._isAlphaBlendDirty = !0), !this.isDirty) return;
+         if (this._isBlendConstantsDirty && (FF.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === cF || !this._supportBlendParametersPerTarget) {
+           if (this._isAlphaBlendDirty) {
+             if (cF > 1 && 0 !== IF && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
+             this._alphaBlend[0] && 0 === (1 & IF) ? FF.enable(FF.BLEND) : FF.disable(FF.BLEND), this._isAlphaBlendDirty = !1
+           }
+           return this._isBlendFunctionParametersDirty && (FF.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEq … [truncated]
+         }
+         const KF = FF;
+         if (this._isAlphaBlendDirty) {
```

#### 299. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3812-L3813` → after: `L6710-L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6710-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6710-L6711) · [Before (L3812-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3812-L3813)

```diff
-             const ds = Gs[ss];
-             ds.buildBoundingInfo(xs, Bs), ds._createGlobalSubMesh(ds.isUnIndexed), ds.computeWorldMatrix(!0), ds.synchronizeInstances()
+             const cF = sF < this._numTargetEnabled ? sF : 0;
+             this._alphaBlend[cF] && 0 === (IF & 1 << sF) ? KF.enableIndexed(FF.BLEND, sF) : KF.disableIndexed(FF.BLEND, sF)
```

#### 300. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3816-L3834` → after: `L6715-L6725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6715-L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6715-L6725) · [Before (L3816-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3816-L3834)

```diff
-         this._notifyUpdate(Bs)
-       }
-       updateVerticesDataDirectly(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Bs = this.getVertexBuffer(ss);
-         Bs && (Bs.updateDirectly(ds, xs, fs), this._notifyUpdate(ss))
-       }
-       updateVerticesData(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const fs = this.getVertexBuffer(ss);
-         fs && (fs.update(ds), ss === Ys.l.PositionKind && this._updateBoundingInfo(xs, ds), this._notifyUpdate(ss))
-       }
-       _updateBoundingInfo(ss, ds) {
-         if (ss && this._updateExtend(ds), this._resetPointsArrayCache(), ss) {
-           const ss = this._meshes;
-           for (const ds of ss) {
- ... (3 more removed lines; see GitHub link above)
+         if (this._isBlendFunctionParametersDirty) {
+           for (let FF = 0; FF < cF; FF++) {
+             const cF = FF < this._numTargetEnabled ? 4 * FF : 0;
+             KF.blendFuncSeparateIndexed(FF, this._blendFunctionParameters[cF + 0], this._blendFunctionParameters[cF + 1], this._blendFunctionParameters[cF + 2], this._blendFunctionParameters[cF + 3])
+           }
+           this._isBlendFunctionParametersDirty = !1
+         }
+         if (this._isBlendEquationParametersDirty) {
+           for (let FF = 0; FF < cF; FF++) {
+             const cF = FF < this._numTargetEnabled ? 2 * FF : 0;
+             KF.blendEquationSeparateIndexed(FF, this._blendEquationParameters[cF + 0], this._blendEquationParameters[cF + 1])
```

#### 301. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3838-L3846` → after: `L6730-L6796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6730-L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6730-L6796) · [Before (L3838-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3838-L3846)

```diff
-       _bind(ss, ds, xs, fs) {
-         if (!ss) return;
-         void 0 === ds && (ds = this._indexBuffer);
-         const Bs = this.getVertexBuffers();
-         if (!Bs) return;
-         if (ds != this._indexBuffer || !this._vertexArrayObjects && !fs) return void this._engine.bindBuffers(Bs, ds, ss, xs);
-         const Gs = fs || this._vertexArrayObjects,
-           Ys = this._engine;
-         Gs[ss.key] || (Gs[ss.key] = Ys.recordVertexArrayObject(Bs, ds, ss, xs)), Ys.bindVertexArrayObject(Gs[ss.key], ds)
+       setAlphaMode(FF, cF) {
+         let IF = 32774;
+         switch (FF) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, cF);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, cF);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, cF);
+             break;
+           case 6:
+ ... (51 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3848-L3849` → after: `L6798-L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6798-L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6798-L6819) · [Before (L3848-L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3848-L3849)

```diff
-       getTotalVertices() {
-         return this.isReady() ? this._totalVertices : 0
+     }
+   },
+   43644: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => KF
+     });
+     class KF {}
+     KF._IsPickingAvailable = !1
+   },
+   43549: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => iI,
+       g: () => AI
+     });
+     var KF = IF(43558),
+       sF = IF(43358),
+ ... (6 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3851-L3853` → after: `L6821-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6821-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6821-L6822) · [Before (L3851-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3851-L3853)

```diff
-       getVerticesData(ss, ds, xs) {
-         const fs = this.getVertexBuffer(ss);
-         return fs ? fs.getFloatData(this._totalVertices, xs || ds && 1 !== this._meshes.length) : null
+       vy(FF) {
+         this.clear(), FF.forEach(((FF, cF) => this.add(FF, cF)))
```

#### 304. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3855-L3860` → after: `L6824-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6824-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6824-L6826) · [Before (L3855-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3855-L3860)

```diff
-       copyVerticesData(ss, ds) {
-         const xs = this.getVertexBuffer(ss);
-         if (!xs) return;
-         ds[ss] || (ds[ss] = new Float32Array(this._totalVertices * xs.getSize()));
-         const fs = xs.getData();
-         fs && (0, Fs.h)(fs, xs.getSize(), xs.type, xs.byteOffset, xs.byteStride, xs.normalized, this._totalVertices, ds[ss])
+       get(FF) {
+         const cF = this._data[FF];
+         if (void 0 !== cF) return cF
```

#### 305. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3862-L3864` → after: `L6828-L6830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6828-L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6828-L6830) · [Before (L3862-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3862-L3864)

```diff
-       isVertexBufferUpdatable(ss) {
-         const ds = this._vertexBuffers[ss];
-         return !!ds && ds.isUpdatable()
+       getOrAddWithFactory(FF, cF) {
+         let IF = this.get(FF);
+         return void 0 !== IF || (IF = cF(FF), IF && this.add(FF, IF)), IF
```

#### 306. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3866-L3867` → after: `L6832-L6834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6832-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6832-L6834) · [Before (L3866-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3866-L3867)

```diff
-       getVertexBuffer(ss) {
-         return this.isReady() ? this._vertexBuffers[ss] : null
+       getOrAdd(FF, cF) {
+         const IF = this.get(FF);
+         return void 0 !== IF ? IF : (this.add(FF, cF), cF)
```

#### 307. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3869-L3870` → after: `L6836-L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6836-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6836-L6837) · [Before (L3869-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3869-L3870)

```diff
-       getVertexBuffers() {
-         return this.isReady() ? this._vertexBuffers : null
+       contains(FF) {
+         return void 0 !== this._data[FF]
```

#### 308. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3872-L3873` → after: `L6839-L6840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6839-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6839-L6840) · [Before (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3872-L3873)

```diff
-       isVerticesDataPresent(ss) {
-         return this._vertexBuffers ? void 0 !== this._vertexBuffers[ss] : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
+       add(FF, cF) {
+         return void 0 === this._data[FF] && (this._data[FF] = cF, ++this._count, !0)
```

#### 309. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3875-L3882` → after: `L6842-L6843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6842-L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6842-L6843) · [Before (L3875-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3875-L3882)

```diff
-       getVerticesDataKinds() {
-         const ss = [];
-         let ds;
-         if (!this._vertexBuffers && this._delayInfo)
-           for (ds in this._delayInfo) ss.push(ds);
-         else
-           for (ds in this._vertexBuffers) ss.push(ds);
-         return ss
+       set(FF, cF) {
+         return void 0 !== this._data[FF] && (this._data[FF] = cF, !0)
```

#### 310. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3884-L3897` → after: `L6845-L6847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6845-L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6845-L6847) · [Before (L3884-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3884-L3897)

```diff
-       updateIndices(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this._indexBuffer)
-           if (this._indexBufferIsUpdatable) {
-             const fs = ss.length !== this._indices.length;
-             if (xs || (this._indices = ss.slice()), this._engine.updateDynamicIndexBuffer(this._indexBuffer, ss, ds), fs)
-               for (const ss of this._meshes) ss._createGlobalSubMesh(!0)
-           } else this.setIndices(ss, null, !0)
-       }
-       setIndexBuffer(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._indices = [], this._indexBufferIsUpdatable = !1, this._indexBuffer = ss, this._totalVertices = ds, this._totalIndices = xs, ss.is32Bits = null === fs ? ds > 65535 : fs;
-         for (const Bs of this._meshes) Bs._createGlobalSubMesh(!0), Bs.synchronizeInstances();
-         this._notifyUpdate()
+       getAndRemove(FF) {
+         const cF = this.get(FF);
+         return void 0 !== cF ? (delete this._data[FF], --this._count, cF) : null
```

#### 311. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3899-L3905` → after: `L6849-L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6849-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6849-L6850) · [Before (L3899-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3899-L3905)

```diff
-       setIndices(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indices = ss, this._indexBufferIsUpdatable = xs, 0 !== this._meshes.length && this._indices && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, xs, "Geometry_" + this.id + "_Index … [truncated]
-         for (const Bs of this._meshes) Bs._createGlobalSubMesh(!fs), Bs.synchronizeInstances();
-         this._notifyUpdate()
+       remove(FF) {
+         return !!this.contains(FF) && (delete this._data[FF], --this._count, !0)
```

#### 312. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3907-L3908` → after: `L6852-L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6852-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6852-L6853) · [Before (L3907-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3907-L3908)

```diff
-       getTotalIndices() {
-         return this.isReady() ? void 0 !== this._totalIndices ? this._totalIndices : this._indices.length : 0
+       clear() {
+         this._data = {}, this._count = 0
```

#### 313. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3910-L3913` → after: `L6855-L6856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6855-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6855-L6856) · [Before (L3910-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3910-L3913)

```diff
-       HGs(ss, ds) {
-         if (!this.isReady()) return null;
-         const xs = this._indices;
-         return ds || ss && 1 !== this._meshes.length ? xs.slice() : xs
+       get count() {
+         return this._count
```

#### 314. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3915-L3916` → after: `L6858-L6861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6858-L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6858-L6861) · [Before (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3915-L3916)

```diff
-       getIndexBuffer() {
-         return this.isReady() ? this._indexBuffer : null
+       forEach(FF) {
+         for (const cF in this._data) {
+           FF(cF, this._data[cF])
+         }
```

#### 315. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3918-L3920` → after: `L6863-L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6863-L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6863-L6868) · [Before (L3918-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3918-L3920)

```diff
-       _releaseVertexArrayObject() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         ss && this._vertexArrayObjects && this._vertexArrayObjects[ss.key] && (this._engine.releaseVertexArrayObject(this._vertexArrayObjects[ss.key]), delete this._vertexArrayObjects[ss.key])
+       first(FF) {
+         for (const cF in this._data) {
+           const IF = FF(cF, this._data[cF]);
+           if (IF) return IF
+         }
+         return null
```

#### 316. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3922-L3924` → after: `L6870-L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6870-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6870-L6878) · [Before (L3922-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3922-L3924)

```diff
-       releaseForMesh(ss, ds) {
-         const xs = this._meshes,
-           fs = xs.indexOf(ss); - 1 !== fs && (xs.splice(fs, 1), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject(), ss._geometry = null, 0 === xs.length && ds && this.dispose())
+     }
+     var oF = IF(43486),
+       rF = IF(40071),
+       GF = IF(43573),
+       kF = IF(43585),
+       QF = IF(43589);
+     class YF {
+       constructor(FF, cF, IF, KF, sF, AF) {
+         this.source = FF, this.pointerX = cF, this.pointerY = IF, this.meshUnderPointer = KF, this.sourceEvent = sF, this.additionalData = AF
```

#### 317. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3926-L3931` → after: `L6880-L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6880-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6880-L6882) · [Before (L3926-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3926-L3931)

```diff
-       applyToMesh(ss) {
-         if (ss._geometry === this) return;
-         const ds = ss._geometry;
-         ds && ds.releaseForMesh(ss), this._vertexArrayObjects && ss._invalidateInstanceVertexArrayObject();
-         const xs = this._meshes;
-         ss._geometry = this, ss._internalAbstractMeshDataInfo._positions = null, this._scene.pushGeometry(this), xs.push(ss), this.isReady() ? this._applyToMesh(ss) : this._boundingInfo && ss.setBoundingInfo(this._boundingInfo)
+       static CreateNew(FF, cF, IF) {
+         const KF = FF.vN();
+         return new YF(FF, KF.pointerX, KF.pointerY, KF.meshUnderPointer || FF, cF, IF)
```

#### 318. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3933-L3942` → after: `L6884-L6891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6884-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6884-L6891) · [Before (L3933-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3933-L3942)

```diff
-       _updateExtend() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (this.useBoundingInfoFromGeometry && this._boundingInfo) this._extend = {
-           minimum: this._boundingInfo.minimum.clone(),
-           maximum: this._boundingInfo.maximum.clone()
-         };
-         else {
-           if (!ss && (ss = this.getVerticesData(Ys.l.PositionKind), !ss)) return;
-           this._extend = (0, ws.f)(ss, 0, this._totalVertices, this.boundingBias, 3)
-         }
+       static CreateNewFromSprite(FF, cF, IF, KF) {
+         return new YF(FF, cF.pointerX, cF.pointerY, cF.meshUnderPointer, IF, KF)
+       }
+       static CreateNewFromScene(FF, cF) {
+         return new YF(null, FF.pointerX, FF.pointerY, FF.meshUnderPointer, cF)
+       }
+       static CreateNewFromPrimitive(FF, cF, IF, KF) {
+         return new YF(FF, cF.x, cF.y, null, IF, KF)
```

#### 319. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3944-L3948` → after: `L6893-L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6893-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6893-L6904) · [Before (L3944-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3944-L3948)

```diff
-       _applyToMesh(ss) {
-         for (const ds in this._vertexBuffers) {
-           const xs = this._vertexBuffers[ds];
-           xs._buffer.getBuffer() || xs.create(), ds === Ys.l.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
-         }!this._indexBuffer && this._indices && this._indices.length > 0 && (this._indexBuffer = this._engine.createIndexBuffer(this._indices, this._updatable, "Geometry_" + this.id + "_IndexBuffer")), ss._syncGeometryWithMorphTargetManager(), ss.synchronizeInstances()
+     }
+     var zF = IF(43600),
+       BF = IF(43606),
+       JF = IF(43608),
+       SF = IF(43620),
+       VF = IF(43328),
+       tF = IF(40093),
+       RF = IF(43351),
+       pF = IF(43623);
+     class fF {
+       constructor() {
+         this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
```

#### 320. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3950-L3952` → after: `L6906-L6909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6906-L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6906-L6909) · [Before (L3950-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3950-L3952)

```diff
-       _notifyUpdate(ss) {
-         this.onGeometryUpdated && this.onGeometryUpdated(this, ss), this._vertexArrayObjects && this._disposeVertexArrayObjects();
-         for (const ds of this._meshes) ds._markSubMeshesAsAttributesDirty()
+       static get HasTriggers() {
+         for (const FF in fF.Triggers)
+           if (Object.prototype.hasOwnProperty.call(fF.Triggers, FF)) return !0;
+         return !1
```

#### 321. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3954-L3955` → after: `L6911-L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6911-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6911-L6916) · [Before (L3954-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3954-L3955)

```diff
-       load(ss, ds) {
-         2 !== this.delayLoadState && (this.isReady() ? ds && ds() : (this.delayLoadState = 2, this._queueLoad(ss, ds)))
+       static get HasPickTriggers() {
+         for (const FF in fF.Triggers)
+           if (Object.prototype.hasOwnProperty.call(fF.Triggers, FF)) {
+             const cF = parseInt(FF);
+             if (cF >= 1 && cF <= 7) return !0
+           } return !1
```

#### 322. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3957-L3970` → after: `L6918-L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6918-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6918-L6922) · [Before (L3957-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3957-L3970)

```diff
-       _queueLoad(ss, ds) {
-         this.delayLoadingFile && (ss.addPendingData(this), (async () => {
-           try {
-             const xs = await ss._loadDelayedFileAsync(this.delayLoadingFile, !1, !0);
-             if (!this._delayLoadingFunction) return void ss.removePendingData(this);
-             this._delayLoadingFunction(JSON.parse(xs), this), this.delayLoadState = 1, this._delayInfo = [], ss.removePendingData(this);
-             const fs = this._meshes,
-               Bs = fs.length;
-             for (let ss = 0; ss < Bs; ss++) this._applyToMesh(fs[ss]);
-             ds && ds()
-           } catch (xs) {
-             ss.removePendingData(this), ss.vy || Ns.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${xs}`)
-           }
-         })())
+       static HasSpecificTrigger(FF) {
+         for (const cF in fF.Triggers)
+           if (Object.prototype.hasOwnProperty.call(fF.Triggers, cF)) {
+             if (parseInt(cF) === FF) return !0
+           } return !1
```

#### 323. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3972-L3984` → after: `L6924-L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6924-L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6924-L6959) · [Before (L3972-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3972-L3984)

```diff
-       toLeftHanded() {
-         const ss = this.HGs(!1);
-         if (null != ss && ss.length > 0) {
-           for (let ds = 0; ds < ss.length; ds += 3) {
-             const xs = ss[ds + 0];
-             ss[ds + 0] = ss[ds + 2], ss[ds + 2] = xs
-           }
-           this.setIndices(ss)
-         }
-         const ds = this.getVerticesData(Ys.l.PositionKind, !1);
-         if (null != ds && ds.length > 0) {
-           for (let ss = 0; ss < ds.length; ss += 3) ds[ss + 2] = -ds[ss + 2];
-           this.setVerticesData(Ys.l.PositionKind, ds, !1)
+     }
+     fF.Triggers = {};
+     var MF, eF, DF, LF, CF, xF, aF, qF = IF(43628);
+     ! function(FF) {
+       FF[FF.Generic = 0] = "Generic", FF[FF.Keyboard = 1] = "Keyboard", FF[FF.Mouse = 2] = "Mouse", FF[FF.Touch = 3] = "Touch", FF[FF.DualShock = 4] = "DualShock", FF[FF.Xbox = 5] = "Xbox", FF[FF.Switch = 6] = "Switch", FF[FF.DualSense = 7] = "DualSense"
+     }(MF || (MF = {})),
+     function(FF) {
+       FF[FF.Horizontal = 0] = "Horizontal", FF[FF.Vertical = 1] = "Vertical", FF[FF.LeftClick = 2] = "LeftClick", FF[FF.MiddleClick = 3] = "MiddleClick", FF[FF.RightClick = 4] = "RightClick", FF[FF.BrowserBack = 5] = "BrowserBack", FF[FF.BrowserForward = 6] = "BrowserForward", FF … [truncated]
+     }(eF || (eF = {})),
+     function(FF) {
+       FF[FF.Horizontal = 0] = "Horizontal", FF[FF.Vertical = 1] = "Vertical", FF[FF.LeftClick = 2] = "LeftClick", FF[FF.MiddleClick = 3] = "MiddleClick", FF[FF.RightClick = 4] = "RightClick", FF[FF.BrowserBack = 5] = "BrowserBack", FF[FF.BrowserForward = 6] = "BrowserForward", FF … [truncated]
+     }(DF || (DF = {})),
+     function(FF) {
+       FF[FF.Cross = 0] = "Cross", FF[FF.Circle = 1] = "Circle", FF[FF.Square = 2] = "Square", FF[FF.Triangle = 3] = "Triangle", FF[FF.L1 = 4] = "L1", FF[FF.R1 = 5] = "R1", FF[FF.L2 = 6] = "L2", FF[FF.R2 = 7] = "R2", FF[FF.Share = 8] = "Share", FF[FF.Options = 9] = "Options", FF[F … [truncated]
+     }(LF || (LF = {})),
+     function(FF) {
+ ... (20 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3986-L3989` → after: `L6961-L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6961-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6961-L6978) · [Before (L3986-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3986-L3989)

```diff
-         const xs = this.getVerticesData(Ys.l.NormalKind, !1);
-         if (null != xs && xs.length > 0) {
-           for (let ss = 0; ss < xs.length; ss += 3) xs[ss + 2] = -xs[ss + 2];
-           this.setVerticesData(Ys.l.NormalKind, xs, !1)
+       }
+       static _CreatePointerEvent(FF, cF, IF, KF, sF, AF, uF) {
+         const iF = this._CreateMouseEvent(FF, cF, IF, KF, sF, AF);
+         FF === MF.Mouse ? (iF.deviceType = MF.Mouse, iF.pointerId = 1, iF.pointerType = "mouse") : (iF.deviceType = MF.Touch, iF.pointerId = uF ?? cF, iF.pointerType = "touch");
+         let bF = 0;
+         return bF += sF.pollInput(FF, cF, eF.LeftClick), bF += 2 * sF.pollInput(FF, cF, eF.RightClick), bF += 4 * sF.pollInput(FF, cF, eF.MiddleClick), iF.buttons = bF, IF === eF.Move ? iF.type = "pointermove" : IF >= eF.LeftClick && IF <= eF.RightClick && (iF.type = 1 === KF ? " … [truncated]
+       }
+       static _CreateWheelEvent(FF, cF, IF, KF, sF, AF) {
+         const uF = this._CreateMouseEvent(FF, cF, IF, KF, sF, AF);
+         switch (uF.pointerId = 1, uF.type = "wheel", uF.deltaMode = PF.e.DOM_DELTA_PIXEL, uF.deltaX = 0, uF.deltaY = 0, uF.deltaZ = 0, IF) {
+           case eF.MouseWheelX:
+             uF.deltaX = KF;
+             break;
+           case eF.MouseWheelY:
+             uF.deltaY = KF;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3992-L3993` → after: `L6982-L7004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6982-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L6982-L7004) · [Before (L3992-L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3992-L3993)

```diff
-       _resetPointsArrayCache() {
-         this._positions = null
+       static _CreateMouseEvent(FF, cF, IF, KF, sF, AF) {
+         const uF = this._CreateEvent(AF),
+           iF = sF.pollInput(FF, cF, eF.Horizontal),
+           bF = sF.pollInput(FF, cF, eF.Vertical);
+         return AF ? (uF.movementX = 0, uF.movementY = 0, uF.offsetX = uF.movementX - AF.getBoundingClientRect().x, uF.offsetY = uF.movementY - AF.getBoundingClientRect().y) : (uF.movementX = sF.pollInput(FF, cF, 10), uF.movementY = sF.pollInput(FF, cF, 11), uF.offsetX = 0, uF.off … [truncated]
+       }
+       static _CreateKeyboardEvent(FF, cF, IF, KF) {
+         const sF = this._CreateEvent(KF);
+         return this._CheckNonCharacterKeys(sF, IF), sF.deviceType = MF.Keyboard, sF.deviceSlot = 0, sF.inputIndex = FF, sF.type = 1 === cF ? "keydown" : "keyup", sF.key = String.fromCharCode(FF), sF.keyCode = FF, sF
+       }
+       static _CheckNonCharacterKeys(FF, cF) {
+         const IF = cF.isDeviceAvailable(MF.Keyboard),
+           KF = IF && 1 === cF.pollInput(MF.Keyboard, 0, 18),
+           sF = IF && 1 === cF.pollInput(MF.Keyboard, 0, 17),
+           AF = IF && (1 === cF.pollInput(MF.Keyboard, 0, 91) || 1 === cF.pollInput(MF.Keyboard, 0, 92) || 1 === cF.pollInput(MF.Keyboard, 0, 93)),
+           uF = IF && 1 === cF.pollInput(MF.Keyboard, 0, 16);
+ ... (7 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3995-L4001` → after: `L7006-L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7006-L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7006-L7012) · [Before (L3995-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L3995-L4001)

```diff
-       _generatePointsArray() {
-         if (this._positions) return !0;
-         const ss = this.getVerticesData(Ys.l.PositionKind);
-         if (!ss || 0 === ss.length) return !1;
-         for (let ds = 3 * this._positionsCache.length, xs = this._positionsCache.length; ds < ss.length; ds += 3, ++xs) this._positionsCache[xs] = fs.o.FromArray(ss, ds);
-         for (let ds = 0, xs = 0; ds < ss.length; ds += 3, ++xs) this._positionsCache[xs].set(ss[0 + ds], ss[1 + ds], ss[2 + ds]);
-         return this._positionsCache.length = ss.length / 3, this._positions = this._positionsCache, !0
+     }
+     class dF {
+       constructor(FF, cF, IF) {
+         this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(FF, cF, ((FF, cF, KF, sF) => {
+           const AF = TF.CreateDeviceEvent(FF, cF, KF, sF, this);
+           IF(FF, cF, AF)
+         })) : this._createDummyNativeInput()
```

#### 327. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4003-L4004` → after: `L7014-L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7014-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7014-L7015) · [Before (L4003-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4003-L4004)

```diff
-       vy() {
-         return this._isDisposed
+       pollInput(FF, cF, IF) {
+         return this._nativeInput.pollInput(FF, cF, IF)
```

#### 328. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4006-L4013` → after: `L7017-L7018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7017-L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7017-L7018) · [Before (L4006-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4006-L4013)

```diff
-       _disposeVertexArrayObjects() {
-         if (this._vertexArrayObjects) {
-           for (const xs in this._vertexArrayObjects) this._engine.releaseVertexArrayObject(this._vertexArrayObjects[xs]);
-           this._vertexArrayObjects = {};
-           const ss = this._meshes,
-             ds = ss.length;
-           for (let xs = 0; xs < ds; xs++) ss[xs]._invalidateInstanceVertexArrayObject()
-         }
+       isDeviceAvailable(FF) {
+         return FF === MF.Mouse || FF === MF.Touch
```

#### 329. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4016-L4063` → after: `L7021-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7021-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7021-L7027) · [Before (L4016-L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4016-L4063)

```diff
-         const ss = this._meshes,
-           ds = ss.length;
-         let xs;
-         for (xs = 0; xs < ds; xs++) this.releaseForMesh(ss[xs]);
-         this._meshes.length = 0, this._disposeVertexArrayObjects();
-         for (const fs in this._vertexBuffers) this._vertexBuffers[fs].dispose();
-         if (this._vertexBuffers = {}, this._totalVertices = 0, this._indexBuffer && this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null, this._indices = [], this.delayLoadState = 0, this.delayLoadingFile = null, this._delayLoadingFunction = null, this._delayI … [truncated]
-           const ss = this._parentContainer.geometries.indexOf(this);
-           ss > -1 && this._parentContainer.geometries.splice(ss, 1), this._parentContainer = null
-         }
-         this._isDisposed = !0
-       }
-       copy(ss) {
-         const ds = new is(ss, this._scene),
-           xs = this.HGs(void 0, !0);
-         xs && ds.setIndices(xs);
- ... (32 more removed lines; see GitHub link above)
+         this._nativeInput.dispose()
+       }
+       _createDummyNativeInput() {
+         return {
+           pollInput: () => 0,
+           isDeviceAvailable: () => !1,
+           dispose: () => {}
```

#### 330. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4068-L4070` → after: `L7030-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7030-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7030-L7036) · [Before (L4068-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4068-L4070)

```diff
-       serialize() {
-         const ss = {};
-         return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, Ks.c && Ks.c.HasTags(this) && (ss.tags = Ks.c.GetTags(this)), ss
+     }
+     const XF = Object.keys(eF).length / 2;
+     class yF {
+       constructor(FF, cF, IF, sF) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = KF.l.IsSafari(), this._usingMacOs = (0, VF.g)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = FF => {}, this._keyboardUpEvent = FF => {}, this._k … [truncated]
+           this._enableEvents()
+         })
```

#### 331. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4072-L4073` → after: `L7038-L7044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7038-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7038-L7044) · [Before (L4072-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4072-L4073)

```diff
-       _toNumberArray(ss) {
-         return Array.isArray(ss) ? ss : Array.prototype.slice.call(ss)
+       pollInput(FF, cF, IF) {
+         const sF = this._inputs[FF][cF];
+         if (!sF) throw `Unable to find device ${MF[FF]}`;
+         FF >= MF.DualShock && FF <= MF.DualSense && this._updateDevice(FF, cF, IF);
+         const AF = sF[IF];
+         if (void 0 === AF) throw `Unable to find input ${IF} for device ${MF[FF]} in slot ${cF}`;
+         return IF === eF.Move && KF.l.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), AF
```

#### 332. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4075-L4077` → after: `L7046-L7047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7046-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7046-L7047) · [Before (L4075-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4075-L4077)

```diff
-       clearCachedData() {
-         this._totalIndices = this._indices.length, this._indices = [], this._resetPointsArrayCache();
-         for (const ss in this._vertexBuffers) Object.prototype.hasOwnProperty.call(this._vertexBuffers, ss) && (this._vertexBuffers[ss]._buffer._data = null)
+       isDeviceAvailable(FF) {
+         return void 0 !== this._inputs[FF]
```

#### 333. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4079-L4081` → after: `L7049-L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7049-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7049-L7050) · [Before (L4079-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4079-L4081)

```diff
-       serializeVerticeData() {
-         const ss = this.serialize();
-         return this.isVerticesDataPresent(Ys.l.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(Ys.l.PositionKind)), this.isVertexBufferUpdatable(Ys.l.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(Ys.l.NormalKind) && (ss.norma … [truncated]
+       dispose() {
+         this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
```

#### 334. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4083-L4085` → after: `L7052-L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7052-L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7052-L7064) · [Before (L4083-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4083-L4085)

```diff
-       static ExtractFromMesh(ss, ds) {
-         const xs = ss._geometry;
-         return xs ? xs.copy(ds) : null
+       _enableEvents() {
+         const FF = this?._engine.getInputElement();
+         if (FF && (!this._eventsAttached || this._elementToAttachTo !== FF)) {
+           if (this._disableEvents(), this._inputs)
+             for (const FF of this._inputs)
+               if (FF)
+                 for (const cF in FF) {
+                   const IF = FF[+cF];
+                   if (IF)
+                     for (let FF = 0; FF < IF.length; FF++) IF[FF] = 0
+                 }
+           this._elementToAttachTo = FF, this._elementToAttachTo.tabIndex = -1 !== this._elementToAttachTo.tabIndex ? this._elementToAttachTo.tabIndex : this._engine.canvasTabIndex, this._handleKeyActions(), this._handlePointerActions(), this._handleGamepadActions(), this._eventsA … [truncated]
+         }
```

#### 335. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4087-L4088` → after: `L7066-L7067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7066-L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7066-L7067) · [Before (L4087-L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4087-L4088)

```diff
-       static RandomId() {
-         return qs.f.RandomId()
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
```

#### 336. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4090-L4093` → after: `L7069-L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7069-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7069-L7074) · [Before (L4090-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4090-L4093)

```diff
-       static _GetGeometryByLoadedUniqueId(ss, ds) {
-         for (let xs = 0; xs < ds.geometries.length; xs++)
-           if (ds.geometries[xs]._loadedUniqueId === ss) return ds.geometries[xs];
-         return null
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const FF = navigator.getGamepads();
+           for (const cF of FF) cF && this._addGamePad(cF)
+         }
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(MF.Mouse, 0, 0, 0)
```

#### 337. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4095-L4163` → after: `L7076-L7103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7076-L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7076-L7103) · [Before (L4095-L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4095-L4163)

```diff
-       static _ImportGeometry(ss, ds) {
-         const xs = ds.x_(),
-           fs = ss.geometryUniqueId,
-           Gs = ss.geometryId;
-         if (fs || Gs) {
-           const ss = fs ? this._GetGeometryByLoadedUniqueId(fs, xs) : xs.getGeometryById(Gs);
-           ss && ss.applyToMesh(ds)
-         } else if (ss instanceof ArrayBuffer) {
-           const xs = ds._binaryInfo;
-           if (xs.positionsAttrDesc && xs.positionsAttrDesc.count > 0) {
-             const fs = new Float32Array(ss, xs.positionsAttrDesc.offset, xs.positionsAttrDesc.count);
-             ds.setVerticesData(Ys.l.PositionKind, fs, !1)
-           }
-           if (xs.normalsAttrDesc && xs.normalsAttrDesc.count > 0) {
-             const fs = new Float32Array(ss, xs.normalsAttrDesc.offset, xs.normalsAttrDesc.count);
-             ds.setVerticesData(Ys.l.NormalKind, fs, !1)
- ... (53 more removed lines; see GitHub link above)
+       _addGamePad(FF) {
+         const cF = this._getGamepadDeviceType(FF.id),
+           IF = FF.index;
+         this._gamepads = this._gamepads || new Array(FF.index + 1), this._registerDevice(cF, IF, FF.buttons.length + FF.axes.length), this._gamepads[IF] = cF
+       }
+       _addPointerDevice(FF, cF, IF, KF) {
+         this._pointerActive || (this._pointerActive = !0), this._registerDevice(FF, cF, XF);
+         const sF = this._inputs[FF][cF];
+         sF[0] = IF, sF[1] = KF
+       }
+       _registerDevice(FF, cF, IF) {
+         if (void 0 === cF) throw `Unable to register device ${MF[FF]} to undefined slot.`;
+         if (this._inputs[FF] || (this._inputs[FF] = {}), !this._inputs[FF][cF]) {
+           const KF = new Array(IF);
+           KF.fill(0), this._inputs[FF][cF] = KF, this._onDeviceConnected(FF, cF)
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4165-L4191` → after: `L7105-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7105-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7105-L7116) · [Before (L4165-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4165-L4191)

```diff
-           if (xs.matricesIndicesExtraAttrDesc && xs.matricesIndicesExtraAttrDesc.count > 0) {
-             const fs = new Int32Array(ss, xs.matricesIndicesExtraAttrDesc.offset, xs.matricesIndicesExtraAttrDesc.count),
-               Bs = [];
-             for (let ss = 0; ss < fs.length; ss++) {
-               const ds = fs[ss];
-               Bs.push(255 & ds), Bs.push((65280 & ds) >> 8), Bs.push((16711680 & ds) >> 16), Bs.push(ds >> 24 & 255)
-             }
-             ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, Bs, !1)
-           }
-           if (xs.matricesWeightsAttrDesc && xs.matricesWeightsAttrDesc.count > 0) {
-             const fs = new Float32Array(ss, xs.matricesWeightsAttrDesc.offset, xs.matricesWeightsAttrDesc.count);
-             ds.setVerticesData(Ys.l.MatricesWeightsKind, fs, !1)
-           }
-           if (xs.indicesAttrDesc && xs.indicesAttrDesc.count > 0) {
-             const fs = new Int32Array(ss, xs.indicesAttrDesc.offset, xs.indicesAttrDesc.count);
-             ds.setIndices(fs, null)
- ... (11 more removed lines; see GitHub link above)
+         }, this._keyboardUpEvent = FF => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(MF.Keyboard, 0, 255));
+           const cF = this._inputs[MF.Keyboard][0];
+           if (cF) {
+             cF[FF.keyCode] = 0;
+             const IF = FF;
+             if (IF.inputIndex = FF.keyCode, this._usingMacOs && "Meta" === FF.key && this._metaKeys.length > 0) {
+               for (const FF of this._metaKeys) {
+                 const IF = TF.CreateDeviceEvent(MF.Keyboard, 0, FF, 0, this, this._elementToAttachTo);
+                 cF[FF] = 0, this._onInputChanged(MF.Keyboard, 0, IF)
+               }
+               this._metaKeys.splice(0, this._metaKeys.length)
```

#### 339. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4194-L4201` → after: `L7120-L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7120-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7120-L7205) · [Before (L4194-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4194-L4201)

```diff
-         } else if (ss.positions && ss.normals && ss.indices) {
-           if (ds.setVerticesData(Ys.l.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), ds.setVerticesData(Ys.l.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && ds.setVerticesData(Ys.l.TangentKind, ss.tangents, ss. … [truncated]
-             if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, ds.setVerticesData(Ys.l.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
-             else {
-               const xs = [];
-               for (let ds = 0; ds < ss.matricesIndices.length; ds++) {
-                 const fs = ss.matricesIndices[ds];
-                 xs.push(255 & fs), xs.push((65280 & fs) >> 8), xs.push((16711680 & fs) >> 16), xs.push(fs >> 24 & 255)
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const FF = this._inputs[MF.Keyboard][0];
+             for (let cF = 0; cF < FF.length; cF++)
+               if (0 !== FF[cF]) {
+                 FF[cF] = 0;
+                 const IF = TF.CreateDeviceEvent(MF.Keyboard, 0, cF, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(MF.Keyboard, 0, IF)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
+           }
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, VF.g)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         for (let KF = 0; KF < this._maxTouchPoints; KF++) this._activeTouchIds[KF] = -1;
+         this._pointerMoveEvent = FF => {
+ ... (70 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4203-L4210` → after: `L7207-L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7207-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7207-L7229) · [Before (L4203-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4203-L4210)

```diff
-               ds.setVerticesData(Ys.l.MatricesIndicesKind, xs, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
-             } if (ss.matricesIndicesExtra)
-             if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable ||  … [truncated]
-             else {
-               const xs = [];
-               for (let ds = 0; ds < ss.matricesIndicesExtra.length; ds++) {
-                 const fs = ss.matricesIndicesExtra[ds];
-                 xs.push(255 & fs), xs.push((65280 & fs) >> 8), xs.push((16711680 & fs) >> 16), xs.push(fs >> 24 & 255)
+           } else this._pointerCancelTouch(FF.pointerId)
+         }, this._pointerLeaveEvent = FF => {
+           "pen" === FF.pointerType && this._pointerCancelTouch(FF.pointerId)
+         }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
+         let FF = !1;
+         const cF = function() {};
+         try {
+           const IF = Object.defineProperty({}, "passive", {
+             get: function() {
+               FF = !0
+             }
+           });
+           this._elementToAttachTo.addEventListener("test", cF, IF), this._elementToAttachTo.removeEventListener("test", cF, IF)
+         } catch (IF) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(MF.Mouse)) {
+ ... (7 more added lines; see GitHub link above)
```

#### 341. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4224-L4245` → after: `L7281-L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7281-L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7281-L7306) · [Before (L4224-L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4224-L4245)

```diff
-       static _CleanMatricesWeights(ss, ds) {
-         const xs = .001;
-         if (!rs.d.CleanBoneMatrixWeights) return;
-         let fs;
-         if (!(ss.skeletonId > -1)) return;
-         {
-           const xs = ds.x_().getLastSkeletonById(ss.skeletonId);
-           if (!xs) return;
-           fs = xs.bones.length
-         }
-         const Bs = ds.getVerticesData(Ys.l.MatricesIndicesKind),
-           Gs = ds.getVerticesData(Ys.l.MatricesIndicesExtraKind),
-           Xs = ss.matricesWeights,
-           Es = ss.matricesWeightsExtra,
-           qs = ss.numBoneInfluencer,
-           Ns = Xs.length;
- ... (6 more removed lines; see GitHub link above)
+       _getGamepadDeviceType(FF) {
+         return -1 !== FF.indexOf("054c") ? -1 !== FF.indexOf("0ce6") ? MF.DualSense : MF.DualShock : -1 !== FF.indexOf("Xbox One") || -1 !== FF.search("Xbox 360") || -1 !== FF.search("xinput") || -1 !== FF.indexOf("045e") && -1 === FF.indexOf("Surface Dock") ? MF.Xbox : -1 !== FF … [truncated]
+       }
+       _getPointerType(FF) {
+         let cF = MF.Mouse;
+         return ("touch" === FF.pointerType || "pen" === FF.pointerType || FF.touches) && (cF = MF.Touch), cF
+       }
+     }
+     class lF {
+       constructor(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = cF, this.deviceSlot = IF, this.onInputChangedObservable = new uF.c, this._deviceInputSystem = FF
+       }
+       getInput(FF) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, FF)
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4247-L4250` → after: `L7308-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7308-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7308-L7319) · [Before (L4247-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4247-L4250)

```diff
-           if (Es)
-             for (let fs = 0; fs < 4; fs++) {
-               const Bs = Es[Ys + fs];
-               ss += Bs, Bs < xs && ds < 0 && (ds = fs + 4)
+           this._registeredManagers.push(FF)
+         }, this.unregisterManager = FF => {
+           const cF = this._registeredManagers.indexOf(FF);
+           cF > -1 && this._registeredManagers.splice(cF, 1)
+         };
+         const cF = Object.keys(MF).length / 2;
+         this._devices = new Array(cF);
+         const IF = (FF, cF) => {
+             this._devices[FF] || (this._devices[FF] = new Array), this._devices[FF][cF] || (this._devices[FF][cF] = cF);
+             for (const IF of this._registeredManagers) {
+               const KF = new lF(this._deviceInputSystem, FF, cF);
+               IF._addDevice(KF)
```

#### 343. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4252-L4254` → after: `L7321-L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7321-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7321-L7383) · [Before (L4252-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4252-L4254)

```diff
-           if ((ds < 0 || ds > qs - 1) && (ds = qs - 1), ss > xs) {
-             const ds = 1 / ss;
-             for (let ss = 0; ss < 4; ss++) Xs[Ys + ss] *= ds;
+           },
+           KF = (FF, cF) => {
+             this._devices[FF]?.[cF] && delete this._devices[FF][cF];
+             for (const IF of this._registeredManagers) IF._removeDevice(FF, cF)
+           },
+           sF = (FF, cF, IF) => {
+             if (IF)
+               for (const KF of this._registeredManagers) KF._onInputChanged(FF, cF, IF)
+           };
+         "undefined" !== typeof _native ? this._deviceInputSystem = new dF(IF, KF, sF) : this._deviceInputSystem = new yF(FF, IF, KF, sF)
+       }
+       dispose() {
+         this._deviceInputSystem.dispose()
+       }
+     }
+     class OF {
+ ... (47 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4256-L4257` → after: `L7385-L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7385-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7385-L7390) · [Before (L4256-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4256-L4257)

```diff
-               for (let ss = 0; ss < 4; ss++) Es[Ys + ss] *= ds
-           } else ds >= 4 ? (Es[Ys + ds - 4] = 1 - ss, Gs[Ys + ds - 4] = fs) : (Xs[Ys + ds] = 1 - ss, Bs[Ys + ds] = fs)
+               for (let IF = 0; IF < cF.length; IF++)
+                 if (cF[IF]) {
+                   this._firstDevice[FF] = IF;
+                   break
+                 } break
+           }
```

#### 345. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4261-L4263` → after: `L7393-L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7393-L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7393-L7435) · [Before (L4261-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4261-L4263)

```diff
-       static Parse(ss, ds, xs) {
-         const Bs = new is(ss.id, ds, void 0, ss.updatable);
-         return Bs._loadedUniqueId = ss.uniqueId, Ks.c && Ks.c.AddTagsTo(Bs, ss.tags), ss.delayLoadingFile ? (Bs.delayLoadState = 4, Bs.delayLoadingFile = xs + ss.delayLoadingFile, Bs._boundingInfo = new Es.e(fs.o.FromArray(ss.boundingBoxMinimum), fs.o.FromArray(ss.boundingBoxMaxi … [truncated]
+     }
+     var UF = IF(43644);
+     class hF {
+       constructor() {
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
+       }
+       get singleClick() {
+         return this._singleClick
+       }
+       get sG() {
+         return this._doubleClick
+       }
+       get hasSwiped() {
+         return this._hasSwiped
+       }
+       get ignore() {
+ ... (27 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4265-L4289` → after: `L7437-L7438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7437-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7437-L7438) · [Before (L4265-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4265-L4289)

```diff
-     }
-   },
-   44213: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ns,
-       e: () => Ls
-     });
-     var fs = xs(40273),
-       Bs = xs(42004),
-       Gs = xs(44178),
-       Ys = xs(44140),
-       Xs = xs(42002),
-       rs = xs(44183),
-       Es = xs(43867),
-       qs = xs(40317);
-     class Ns extends Gs.c {
- ... (9 more removed lines; see GitHub link above)
+       get pointerX() {
+         return this._pointerX
```

#### 347. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4291-L4292` → after: `L7440-L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7440-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7440-L7441) · [Before (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4291-L4292)

```diff
-       getClassName() {
-         return "InstancedMesh"
+       set pointerX(FF) {
+         this._pointerX = FF
```

#### 348. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4294-L4295` → after: `L7443-L7444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7443-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7443-L7444) · [Before (L4294-L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4294-L4295)

```diff
-       get lightSources() {
-         return this._sourceMesh._lightSources
+       get pointerY() {
+         return this._pointerY
```

#### 349. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4297-L4301` → after: `L7446-L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7446-L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7446-L7447) · [Before (L4297-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4297-L4301)

```diff
-       _resyncLightSources() {}
-       _resyncLightSource() {}
-       _removeLightSource() {}
-       get receiveShadows() {
-         return this._sourceMesh.receiveShadows
+       set pointerY(FF) {
+         this._pointerY = FF
```

#### 350. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4303-L4304` → after: `L7449-L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7449-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7449-L7451) · [Before (L4303-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4303-L4304)

```diff
-       set receiveShadows(ss) {
-         this._sourceMesh?.receiveShadows !== ss && Bs.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
+       _updatePointerPosition(FF) {
+         const cF = this._scene.gY().getInputElementClientRect();
+         cF && (this._pointerX = FF.clientX - cF.left, this._pointerY = FF.clientY - cF.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
```

#### 351. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4306-L4307` → after: `L7453-L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7453-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7453-L7465) · [Before (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4306-L4307)

```diff
-       get material() {
-         return this._sourceMesh.material
+       _processPointerMove(FF, cF) {
+         const IF = this._scene,
+           KF = IF.gY(),
+           sF = KF.getInputElement();
+         sF && (sF.tabIndex = KF.canvasTabIndex, IF.doNotHandleCursors || (sF.style.cursor = IF.defaultCursor)), this._setCursorAndPointerOverMesh(FF, cF, IF);
+         for (const iF of IF._pointerMoveStage) {
+           FF = FF || this._pickMove(cF);
+           const IF = !!FF?.pickedMesh;
+           FF = iF.action(this._unTranslatedPointerX, this._unTranslatedPointerY, FF, IF, sF)
+         }
+         const AF = cF.inputIndex >= eF.MouseWheelX && cF.inputIndex <= eF.MouseWheelZ ? pF.d.POINTERWHEEL : pF.d.POINTERMOVE;
+         let uF;
+         IF.onPointerMove && (FF = FF || this._pickMove(cF), IF.onPointerMove(cF, FF, AF)), FF ? (uF = new pF.i(AF, cF, FF), this._setRayOnPointerInfo(FF, cF)) : (uF = new pF.i(AF, cF, null, this), this._movePointerInfo = uF), IF.onPointerObservable.hasObservers() && IF.onPointerO … [truncated]
```

#### 352. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4309-L4310` → after: `L7467-L7469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7467-L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7467-L7469) · [Before (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4309-L4310)

```diff
-       set material(ss) {
-         this._sourceMesh?.material !== ss && Bs.d.Warn("Setting material on an instanced mesh has no effect")
+       _setRayOnPointerInfo(FF, cF) {
+         const IF = this._scene;
+         FF && UF.c._IsPickingAvailable && (FF.ray || (FF.ray = IF.createPickingRay(cF.offsetX, cF.offsetY, rF.e.Identity(), IF.activeCamera)))
```

#### 353. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4312-L4313` → after: `L7471-L7472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7471-L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7471-L7472) · [Before (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4312-L4313)

```diff
-       get visibility() {
-         return this._sourceMesh.visibility
+       _addCameraPointerObserver(FF, cF) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(FF, cF)
```

#### 354. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4315-L4316` → after: `L7474-L7475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7474-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7474-L7475) · [Before (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4315-L4316)

```diff
-       set visibility(ss) {
-         this._sourceMesh?.visibility !== ss && Bs.d.Warn("Setting visibility on an instanced mesh has no effect")
+       _removeCameraPointerObserver(FF) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(FF)
```

#### 355. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4318-L4319` → after: `L7477-L7478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7477-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7477-L7478) · [Before (L4318-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4318-L4319)

```diff
-       get skeleton() {
-         return this._sourceMesh.skeleton
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
```

#### 356. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4321-L4322` → after: `L7480-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7480-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7480-L7483) · [Before (L4321-L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4321-L4322)

```diff
-       set skeleton(ss) {
-         this._sourceMesh?.skeleton !== ss && Bs.d.Warn("Setting skeleton on an instanced mesh has no effect")
+       _checkPrePointerObservable(FF, cF, IF) {
+         const KF = this._scene,
+           sF = new pF.h(IF, cF, this._unTranslatedPointerX, this._unTranslatedPointerY);
+         return FF && (sF.originalPickingInfo = FF, sF.ray = FF.ray, "xr-near" === cF.pointerType && FF.originMesh && (sF.nearInteractionPickingInfo = FF)), KF.onPrePointerObservable.notifyObservers(sF, IF), !!sF.skipOnPointerObservable
```

#### 357. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4324-L4325` → after: `L7485-L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7485-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7485-L7547) · [Before (L4324-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4324-L4325)

```diff
-       get renderingGroupId() {
-         return this._sourceMesh.renderingGroupId
+       _pickMove(FF) {
+         const cF = this._scene,
+           IF = cF.qQ(this._unTranslatedPointerX, this._unTranslatedPointerY, cF.pointerMovePredicate, cF.pointerMoveFastCheck, cF.cameraToUseForPointers, cF.pointerMoveTrianglePredicate);
+         return this._setCursorAndPointerOverMesh(IF, FF, cF), IF
+       }
+       _updateMeshUnderPointer() {
+         const FF = this._scene;
+         if (!FF.constantlyUpdateMeshUnderPointer || 0 === this._latestPointerMoveEvents.size || FF.skipPointerMovePicking || !FF.cameraToUseForPointers && !FF.activeCamera) return;
+         this._ensurePointerMovePredicate();
+         const cF = this._pointerX,
+           IF = this._pointerY,
+           KF = this._unTranslatedPointerX,
+           sF = this._unTranslatedPointerY;
+         for (const AF of this._latestPointerMoveEvents.values()) this._pointerX = AF.pointerX, this._pointerY = AF.pointerY, this._unTranslatedPointerX = AF.unTranslatedPointerX, this._unTranslatedPointerY = AF.unTranslatedPointerY, this._pickMove(AF.event);
+         this._pointerX = cF, this._pointerY = IF, this._unTranslatedPointerX = KF, this._unTranslatedPointerY = sF
+       }
+ ... (47 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4327-L4328` → after: `L7549-L7550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7549-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7549-L7550) · [Before (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4327-L4328)

```diff
-       set renderingGroupId(ss) {
-         this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && Bs.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
+       _isPointerSwiping() {
+         return this._isSwiping
```

#### 359. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4330-L4331` → after: `L7552-L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7552-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7552-L7587) · [Before (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4330-L4331)

```diff
-       get meshBlendingTag() {
-         return this._sourceMesh.meshBlendingTag
+       simulatePointerUp(FF, cF, IF) {
+         const KF = new PointerEvent("pointerup", cF);
+         KF.inputIndex = eF.Move;
+         const sF = new hF;
+         IF ? sF.sG = !0 : sF.singleClick = !0, this._checkPrePointerObservable(FF, KF, pF.d.POINTERUP) || this._processPointerUp(FF, KF, sF)
+       }
+       _processPointerUp(FF, cF, IF) {
+         const KF = this._scene;
+         if (FF?.pickedMesh) {
+           if (this._pickedUpMesh = FF.pickedMesh, this._pickedDownMesh === this._pickedUpMesh && (KF.onPointerPick && KF.onPointerPick(cF, FF), IF.singleClick && !IF.ignore && KF.onPointerObservable.observers.length > this._cameraObserverCount)) {
+             const IF = pF.d.POINTERPICK,
+               sF = new pF.i(IF, cF, FF);
+             this._setRayOnPointerInfo(FF, cF), KF.onPointerObservable.notifyObservers(sF, IF)
+           }
+           const sF = FF.pickedMesh._getActionManagerForTrigger();
+           if (sF && !IF.ignore) {
+ ... (20 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4333-L4334` → after: `L7589-L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7589-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7589-L7591) · [Before (L4333-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4333-L4334)

```diff
-       set meshBlendingTag(ss) {
-         this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && Bs.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
+       isPointerCaptured() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[FF]
```

#### 361. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4336-L4337` → after: `L7593-L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7593-L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7593-L7706) · [Before (L4336-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4336-L4337)

```diff
-       getTotalVertices() {
-         return this._sourceMesh ? this._sourceMesh.getTotalVertices() : 0
+       attachControl() {
+         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const sF = this._scene,
+           AF = sF.gY();
+         KF || (KF = AF.getInputElement()), this._alreadyAttached && this.detachControl(), KF && (this._alreadyAttachedTo = KF), this._deviceSourceManager = new OF(AF), this._initActionManager = FF => {
+           if (!this._meshPickProceed) {
+             const cF = sF.skipPointerUpPicking || 0 === sF._registeredActions && !this._checkForPicking() && !sF.onPointerUp ? null : sF.qQ(this._unTranslatedPointerX, this._unTranslatedPointerY, sF.pointerUpPredicate, sF.pointerUpFastCheck, sF.cameraToUseForPointers, sF.pointerU … [truncated]
+             this._currentPickResult = cF, cF && (FF = cF.hit && cF.pickedMesh ? cF.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
+           }
+           return FF
+         }, this._delayedSimpleClick = (FF, cF, IF) => {
+           if ((Date.now() - this._previousStartingPointerTime > mF.DoubleClickDelay && !this._doubleClickOccured || FF !== this._previousButtonPressed) && (this._doubleClickOccured = !1, cF.singleClick = !0, cF.ignore = !1, this._delayedClicks[FF])) {
+             const cF = this._delayedClicks[FF].evt,
+ ... (98 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4339-L4340` → after: `L7708-L7709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7708-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7708-L7709) · [Before (L4339-L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4339-L4340)

```diff
-       getTotalIndices() {
-         return this._sourceMesh.getTotalIndices()
+       detachControl() {
+         this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAtta … [truncated]
```

#### 363. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4342-L4343` → after: `L7711-L7726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7711-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7711-L7726) · [Before (L4342-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4342-L4343)

```diff
-       get VEs() {
-         return this._sourceMesh
+       setPointerOverMesh(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           IF = arguments.length > 2 ? arguments[2] : void 0,
+           KF = arguments.length > 3 ? arguments[3] : void 0;
+         if (this._meshUnderPointerId[cF] === FF && (!FF || !FF._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting)) return;
+         const sF = this._meshUnderPointerId[cF];
+         let AF;
+         sF && (AF = sF._getActionManagerForTrigger(10), AF && AF.processTrigger(10, new YF(sF, this._pointerX, this._pointerY, FF, KF, {
+           pointerId: cF
+         }))), FF ? (this._meshUnderPointerId[cF] = FF, this._pointerOverMesh = FF, AF = FF._getActionManagerForTrigger(9), AF && AF.processTrigger(9, new YF(FF, this._pointerX, this._pointerY, FF, KF, {
+           pointerId: cF,
+           pickResult: IF
+         }))) : (delete this._meshUnderPointerId[cF], this._pointerOverMesh = null), this._scene.onMeshUnderPointerUpdatedObservable.hasObservers() && this._scene.onMeshUnderPointerUpdatedObservable.notifyObservers({
+           mesh: FF,
+           pointerId: cF
+         })
```

#### 364. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4345-L4346` → after: `L7728-L7729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7728-L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7728-L7729) · [Before (L4345-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4345-L4346)

```diff
-       get geometry() {
-         return this._sourceMesh._geometry
+       getPointerOverMesh() {
+         return this.meshUnderPointer
```

#### 365. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4348-L4349` → after: `L7731-L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7731-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7731-L7733) · [Before (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4348-L4349)

```diff
-       createInstance(ss) {
-         return this._sourceMesh.createInstance(ss)
+       _invalidateMesh(FF) {
+         this._pointerOverMesh === FF && (this._pointerOverMesh = null), this._pickedDownMesh === FF && (this._pickedDownMesh = null), this._pickedUpMesh === FF && (this._pickedUpMesh = null);
+         for (const cF in this._meshUnderPointerId) this._meshUnderPointerId[cF] === FF && delete this._meshUnderPointerId[cF]
```

#### 366. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4351-L4353` → after: `L7735-L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7735-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7735-L7743) · [Before (L4351-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4351-L4353)

```diff
-       isReady() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         return this._sourceMesh.isReady(ss, !0)
+     }
+     mF.DragMovementThreshold = 10, mF.LongPressDelay = 500, mF.DoubleClickDelay = 300, mF.ExclusiveDoubleClickMode = !1;
+     var nF = IF(43413),
+       ZF = IF(40184),
+       jF = IF(40754);
+     class NF {
+       static get UniqueId() {
+         const FF = this._UniqueIdCounter;
+         return this._UniqueIdCounter++, FF
```

#### 367. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4355-L4356` → after: `L7745-L7752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7745-L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7745-L7752) · [Before (L4355-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4355-L4356)

```diff
-       getVerticesData(ss, ds, xs) {
-         return this._sourceMesh.getVerticesData(ss, ds, xs)
+     }
+     NF._UniqueIdCounter = 1;
+     var wF = IF(43507),
+       EF = IF(43652),
+       gF = IF(40083);
+     class WF {
+       constructor() {
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
```

#### 368. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4358-L4359` → after: `L7754-L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7754-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7754-L7765) · [Before (L4358-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4358-L4359)

```diff
-       copyVerticesData(ss, ds) {
-         this._sourceMesh.copyVerticesData(ss, ds)
+     }
+     var vF, Fc, cc, Ic, Kc, sc, Ac, uc, ic, bc, oc, rc, Gc, kc, Qc, Yc, zc, Bc, Jc, Sc, Vc, tc, Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI = IF(41720),
+       cI = IF(40111);
+     const II = new rF.r,
+       KI = new rF.r;
+     var sI;
+     ! function(FF) {
+       FF[FF.BackwardCompatible = 0] = "BackwardCompatible", FF[FF.Intermediate = 1] = "Intermediate", FF[FF.Aggressive = 2] = "Aggressive"
+     }(sI || (sI = {}));
+     class AI {
+       static DefaultMaterialFactory(FF) {
+         throw (0, RF.j)("StandardMaterial")
```

#### 369. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4361-L4362` → after: `L7767-L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7767-L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7767-L7768) · [Before (L4361-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4361-L4362)

```diff
-       getVertexBuffer(ss, ds) {
-         return this._sourceMesh.getVertexBuffer(ss, ds)
+       static CollisionCoordinatorFactory() {
+         throw (0, RF.j)("DefaultCollisionCoordinator")
```

#### 370. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4364-L4365` → after: `L7770-L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7770-L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7770-L7771) · [Before (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4364-L4365)

```diff
-       setVerticesData(ss, ds, xs, fs) {
-         return this.VEs && this.VEs.setVerticesData(ss, ds, xs, fs), this.VEs
+       get clearColor() {
+         return this._clearColor
```

#### 371. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4367-L4368` → after: `L7773-L7774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7773-L7774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7773-L7774) · [Before (L4367-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4367-L4368)

```diff
-       updateVerticesData(ss, ds, xs, fs) {
-         return this.VEs && this.VEs.updateVerticesData(ss, ds, xs, fs), this.VEs
+       set clearColor(FF) {
+         FF !== this._clearColor && (this._clearColor = FF, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
```

#### 372. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4370-L4372` → after: `L7776-L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7776-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7776-L7777) · [Before (L4370-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4370-L4372)

```diff
-       setIndices(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         return this.VEs && this.VEs.setIndices(ss, ds), this.VEs
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
```

#### 373. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4374-L4375` → after: `L7779-L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7779-L7780) · [Before (L4374-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4374-L4375)

```diff
-       isVerticesDataPresent(ss) {
-         return this._sourceMesh.isVerticesDataPresent(ss)
+       get performancePriority() {
+         return this._performancePriority
```

#### 374. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4377-L4378` → after: `L7782-L7795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7782-L7795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7782-L7795) · [Before (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4377-L4378)

```diff
-       HGs() {
-         return this._sourceMesh.HGs()
+       set performancePriority(FF) {
+         if (FF !== this._performancePriority) {
+           switch (this._performancePriority = FF, FF) {
+             case 0:
+               this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !1, this.autoClear = !0;
+               break;
+             case 1:
+               this.skipFrustumClipping = !1, this._renderingManager.maintainStateBetweenFrames = !1, this.skipPointerMovePicking = !0, this.autoClear = !1;
+               break;
+             case 2:
+               this.skipFrustumClipping = !0, this._renderingManager.maintainStateBetweenFrames = !0, this.skipPointerMovePicking = !0, this.autoClear = !1
+           }
+           this.onScenePerformancePriorityChangedObservable.notifyObservers(FF)
+         }
```

#### 375. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4380-L4381` → after: `L7797-L7798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7797-L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7797-L7798) · [Before (L4380-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4380-L4381)

```diff
-       get _positions() {
-         return this._sourceMesh._positions
+       set forceWireframe(FF) {
+         this._forceWireframe !== FF && (this._forceWireframe = FF, this.markAllMaterialsAsDirty(16))
```

#### 376. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4383-L4392` → after: `L7800-L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7800-L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7800-L7801) · [Before (L4383-L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4383-L4392)

```diff
-       refreshBoundingInfo() {
-         let ss, ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.hasBoundingInfo && this.A_().isLocked) return this;
-         ss = "object" === typeof ds ? ds : {
-           applySkeleton: ds,
-           applyMorph: xs
-         };
-         const fs = this._sourceMesh.geometry ? this._sourceMesh.geometry.boundingBias : null;
-         return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, Es.l.PositionKind), fs), this
+       get forceWireframe() {
+         return this._forceWireframe
```

#### 377. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4394-L4395` → after: `L7803-L7804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7803-L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7803-L7804) · [Before (L4394-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4394-L4395)

```diff
-       _preActivate() {
-         return this._currentLOD && this._currentLOD._preActivate(), this
+       set skipFrustumClipping(FF) {
+         this._skipFrustumClipping !== FF && (this._skipFrustumClipping = FF)
```

#### 378. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4397-L4404` → after: `L7806-L7807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7806-L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7806-L7807) · [Before (L4397-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4397-L4404)

```diff
-       _activate(ss, ds) {
-         if (super._activate(ss, ds), this._sourceMesh.KU || Bs.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
-           if (this._currentLOD._getWorldMatrixDeterminant() >= 0 !== this._getWorldMatrixDeterminant() >= 0) return this._internalAbstractMeshDataInfo._actAsRegularMesh = !0, !0;
-           if (this._internalAbstractMeshDataInfo._actAsRegularMesh = !1, this._currentLOD._registerInstanceForRenderId(this, ss), ds) {
-             if (!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !0, !0
-           } else if (!this._currentLOD._internalAbstractMeshDataInfo._isActive) return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances = !0, !0
-         }
-         return !1
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
```

#### 379. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4406-L4407` → after: `L7809-L7810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7809-L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7809-L7810) · [Before (L4406-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4406-L4407)

```diff
-       _postActivate() {
-         this._sourceMesh.edgesShareWithInstances && this._sourceMesh._edgesRenderer && this._sourceMesh._edgesRenderer.isEnabled && this._sourceMesh._renderingGroup ? (this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer), this._sourceM … [truncated]
+       set forcePointsCloud(FF) {
+         this._forcePointsCloud !== FF && (this._forcePointsCloud = FF, this.markAllMaterialsAsDirty(16))
```

#### 380. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4409-L4415` → after: `L7812-L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7812-L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7812-L7813) · [Before (L4409-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4409-L4415)

```diff
-       getWorldMatrix() {
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== rs.d.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new fs.d);
-           const ss = this._currentLOD._masterMesh;
-           return this._currentLOD._masterMesh = this, fs.k.kK[7].Xk(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Xk(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Xk(fs.k.kK[7]), this._currentLOD._masterMesh = … [truncated]
-         }
-         return super.getWorldMatrix()
+       get forcePointsCloud() {
+         return this._forcePointsCloud
```

#### 381. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4417-L4418` → after: `L7815-L7816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7815-L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7815-L7816) · [Before (L4417-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4417-L4418)

```diff
-       get J_() {
-         return !0
+       get environmentTexture() {
+         return this._environmentTexture
```

#### 382. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4420-L4427` → after: `L7818-L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7818-L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7818-L7819) · [Before (L4420-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4420-L4427)

```diff
-       getLOD(ss) {
-         if (!ss) return this;
-         const ds = this.VEs.getLODLevels();
-         if (ds && 0 !== ds.length) {
-           const ds = this.A_();
-           this._currentLOD = this.VEs.getLOD(ss, ds.Irs)
-         } else this._currentLOD = this.VEs;
-         return this._currentLOD
+       set environmentTexture(FF) {
+         this._environmentTexture !== FF && (this._environmentTexture = FF, this.onEnvironmentTextureChangedObservable.notifyObservers(FF), this.markAllMaterialsAsDirty(1))
```

#### 383. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4429-L4430` → after: `L7821-L7825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7821-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7821-L7825) · [Before (L4429-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4429-L4430)

```diff
-       _preActivateForIntermediateRendering(ss) {
-         return this.VEs._preActivateForIntermediateRendering(ss)
+       getNodes() {
+         let FF = [];
+         FF = FF.concat(this.meshes), FF = FF.concat(this.lights), FF = FF.concat(this.cameras), FF = FF.concat(this.transformNodes);
+         for (const cF of this.skeletons) FF = FF.concat(cF.bones);
+         return FF
```

#### 384. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4432-L4435` → after: `L7827-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7827-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7827-L7828) · [Before (L4432-L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4432-L4435)

```diff
-       _syncSubMeshes() {
-         if (this.releaseSubMeshes(), this._sourceMesh.KU)
-           for (let ss = 0; ss < this._sourceMesh.KU.length; ss++) this._sourceMesh.KU[ss].clone(this, this._sourceMesh);
-         return this
+       get animationPropertiesOverride() {
+         return this._animationPropertiesOverride
```

#### 385. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4437-L4438` → after: `L7830-L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7830-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7830-L7831) · [Before (L4437-L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4437-L4438)

```diff
-       _generatePointsArray() {
-         return this._sourceMesh._generatePointsArray()
+       set animationPropertiesOverride(FF) {
+         this._animationPropertiesOverride = FF
```

#### 386. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4440-L4441` → after: `L7833-L7834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7833-L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7833-L7834) · [Before (L4440-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4440-L4441)

```diff
-       _updateBoundingInfo() {
-         return this.hasBoundingInfo ? this.A_().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+       set onDispose(FF) {
+         this._onDisposeObserver && this.Iw.remove(this._onDisposeObserver), this._onDisposeObserver = this.Iw.add(FF)
```

#### 387. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4443-L4452` → after: `L7836-L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7836-L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7836-L7837) · [Before (L4443-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4443-L4452)

```diff
-       clone(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           xs = arguments.length > 2 ? arguments[2] : void 0;
-         const fs = ((arguments.length > 3 ? arguments[3] : void 0) || this._sourceMesh).createInstance(ss);
-         if (Xs.b.DeepCopy(this, fs, ["name", "KU", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "VEs", "J_", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "LEs", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
-           for (let Bs = 0; Bs < this.x_().meshes.length; Bs++) {
-             const ss = this.x_().meshes[Bs];
-             ss.parent === this && ss.clone(ss.name, fs)
-           }
-         return fs.computeWorldMatrix(!0), this.onClonedObservable.notifyObservers(fs), fs
+       set beforeRender(FF) {
+         this._onBeforeRenderObserver && this.onBeforeRenderObservable.remove(this._onBeforeRenderObserver), FF && (this._onBeforeRenderObserver = this.onBeforeRenderObservable.add(FF))
```

#### 388. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4454-L4456` → after: `L7839-L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7839-L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7839-L7840) · [Before (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4454-L4456)

```diff
-       dispose(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._sourceMesh.Ixs(this), super.dispose(ss, ds)
+       set afterRender(FF) {
+         this._onAfterRenderObserver && this.onAfterRenderObservable.remove(this._onAfterRenderObserver), FF && (this._onAfterRenderObserver = this.onAfterRenderObservable.add(FF))
```

#### 389. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4458-L4459` → after: `L7842-L7843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7842-L7843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7842-L7843) · [Before (L4458-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4458-L4459)

```diff
-       _serializeAsParent(ss) {
-         super._serializeAsParent(ss), ss.parentId = this._sourceMesh.uniqueId, ss.parentInstanceIndex = this._indexInSourceMeshInstanceArray
+       set beforeCameraRender(FF) {
+         this._onBeforeCameraRenderObserver && this.onBeforeCameraRenderObservable.remove(this._onBeforeCameraRenderObserver), this._onBeforeCameraRenderObserver = this.onBeforeCameraRenderObservable.add(FF)
```

#### 390. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4461-L4468` → after: `L7845-L7846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7845-L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7845-L7846) · [Before (L4461-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4461-L4468)

```diff
-       instantiateHierarchy() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           ds = arguments.length > 1 ? arguments[1] : void 0,
-           xs = arguments.length > 2 ? arguments[2] : void 0;
-         const fs = this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0, ds && ds.newSourcedMesh);
-         fs && xs && xs(this, fs);
-         for (const Bs of this.getChildTransformNodes(!0)) Bs.instantiateHierarchy(fs, ds, xs);
-         return fs
+       set afterCameraRender(FF) {
+         this._onAfterCameraRenderObserver && this.onAfterCameraRenderObservable.remove(this._onAfterCameraRenderObserver), this._onAfterCameraRenderObserver = this.onAfterCameraRenderObservable.add(FF)
```

#### 391. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4470-L4477` → after: `L7848-L7849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7848-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7848-L7849) · [Before (L4470-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4470-L4477)

```diff
-     }
-     let Ks = !1;
- 
-     function ws(ss, ds, xs, fs, Bs) {
-       for (let Gs = 0; Gs < ds.length; Gs++) {
-         const Ys = ss[ds[Gs]] ?? 0,
-           Xs = Bs + xs[Gs];
-         Ys.toArray ? Ys.toArray(fs, Xs) : Ys.copyToArray ? Ys.copyToArray(fs, Xs) : fs[Xs] = Ys
+       get pointerDownPredicate() {
+         return this._pointerPickingConfiguration.pointerDownPredicate
```

#### 392. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4479-L4594` → after: `L7851-L7852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7851-L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7851-L7852) · [Before (L4479-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4479-L4594)

```diff
-     }
- 
-     function Ls() {
-       Ks || (Ks = !0, Ys.b._instancedMeshFactory = (ss, ds) => {
-         const xs = new Ns(ss, ds);
-         if (ds.y_) {
-           xs.y_ = {};
-           for (const ss in ds.y_) xs.y_[ss] = ds.y_[ss]
-         }
-         return xs
-       }, Ys.b.prototype.T_ = function(ss, ds) {
-         if (!this.y_) {
-           this.y_ = {};
-           for (const ss of this.instances) ss.y_ = {}
-         }
-         this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
- ... (100 more removed lines; see GitHub link above)
+       set pointerDownPredicate(FF) {
+         this._pointerPickingConfiguration.pointerDownPredicate = FF
```

#### 393. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4596-L4600` → after: `L7854-L7855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7854-L7855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7854-L7855) · [Before (L4596-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4596-L4600)

```diff
-     }
-     class Qs {}
-     class ks {
-       constructor() {
-         this.batchCache = new ns(this), this.batchCacheReplacementModeInFrozenMode = new ns(this), this.instancesBufferSize = 2048
+       get pointerUpPredicate() {
+         return this._pointerPickingConfiguration.pointerUpPredicate
```

#### 394. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4602-L4605` → after: `L7857-L7858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7857-L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7857-L7858) · [Before (L4602-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4602-L4605)

```diff
-     }
-     class Ps {
-       constructor() {
-         this.renderPasses = {}
+       set pointerUpPredicate(FF) {
+         this._pointerPickingConfiguration.pointerUpPredicate = FF
```

#### 395. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4607-L4610` → after: `L7860-L7861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7860-L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7860-L7861) · [Before (L4607-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4607-L4610)

```diff
-     }
-     class ns {
-       constructor(ss) {
-         this.parent = ss, this.mustReturn = !1, this.visibleInstances = new Array, this.renderSelf = [], this.hardwareInstancedRendering = []
+       get pointerMovePredicate() {
+         return this._pointerPickingConfiguration.pointerMovePredicate
```

#### 396. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4612-L4615` → after: `L7863-L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7863-L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7863-L7864) · [Before (L4612-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4612-L4615)

```diff
-     }
-     class Ms {
-       constructor() {
-         this.instancesCount = 0, this.matrixBuffer = null, this.previousMatrixBuffer = null, this.matrixBufferSize = 512, this.matrixData = null, this.boundingVectors = [], this.worldMatrices = null
+       set pointerMovePredicate(FF) {
+         this._pointerPickingConfiguration.pointerMovePredicate = FF
```

#### 397. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4617-L4620` → after: `L7866-L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7866-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7866-L7867) · [Before (L4617-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4617-L4620)

```diff
-     }
-     class ts {
-       constructor() {
-         this._areNormalsFrozen = !1, this._source = null, this.meshMap = null, this._preActivateId = -1, this._LODLevels = new Array, this._useLODScreenCoverage = !1, this._effectiveMaterial = null, this._forcedInstanceCount = 0, this._overrideRenderingFillMode = null
+       get pointerDownFastCheck() {
+         return this._pointerPickingConfiguration.pointerDownFastCheck
```

#### 398. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4622-L4632` → after: `L7869-L7870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7869-L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7869-L7870) · [Before (L4622-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4622-L4632)

```diff
-     }
-     const hs = {
-       source: null,
-       parent: null,
-       doNotCloneChildren: !1,
-       clonePhysicsImpostor: !0,
-       cloneThinInstances: !1
-     };
-     class Ds extends Us.c {
-       static _GetDefaultSideOrientation(ss) {
-         return ss || Ds.FRONTSIDE
+       set pointerDownFastCheck(FF) {
+         this._pointerPickingConfiguration.pointerDownFastCheck = FF
```

#### 399. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4634-L4635` → after: `L7872-L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7872-L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7872-L7873) · [Before (L4634-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4634-L4635)

```diff
-       get useLODScreenCoverage() {
-         return this._internalMeshDataInfo._useLODScreenCoverage
+       get pointerUpFastCheck() {
+         return this._pointerPickingConfiguration.pointerUpFastCheck
```

#### 400. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4637-L4638` → after: `L7875-L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7875-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7875-L7876) · [Before (L4637-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4637-L4638)

```diff
-       set useLODScreenCoverage(ss) {
-         this._internalMeshDataInfo._useLODScreenCoverage = ss, this._sortLODLevels()
+       set pointerUpFastCheck(FF) {
+         this._pointerPickingConfiguration.pointerUpFastCheck = FF
```

#### 401. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4640-L4641` → after: `L7878-L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7878-L7879) · [Before (L4640-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4640-L4641)

```diff
-       get computeBonesUsingShaders() {
-         return this._internalAbstractMeshDataInfo._computeBonesUsingShaders
+       get pointerMoveFastCheck() {
+         return this._pointerPickingConfiguration.pointerMoveFastCheck
```

#### 402. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4643-L4644` → after: `L7881-L7882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7881-L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7881-L7882) · [Before (L4643-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4643-L4644)

```diff
-       set computeBonesUsingShaders(ss) {
-         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(cs.l.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
+       set pointerMoveFastCheck(FF) {
+         this._pointerPickingConfiguration.pointerMoveFastCheck = FF
```

#### 403. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4646-L4647` → after: `L7884-L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7884-L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7884-L7885) · [Before (L4646-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4646-L4647)

```diff
-       get onBeforeRenderObservable() {
-         return this._internalMeshDataInfo._onBeforeRenderObservable || (this._internalMeshDataInfo._onBeforeRenderObservable = new is.c), this._internalMeshDataInfo._onBeforeRenderObservable
+       get skipPointerMovePicking() {
+         return this._pointerPickingConfiguration.skipPointerMovePicking
```

#### 404. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4649-L4650` → after: `L7887-L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7887-L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7887-L7888) · [Before (L4649-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4649-L4650)

```diff
-       get onBeforeBindObservable() {
-         return this._internalMeshDataInfo._onBeforeBindObservable || (this._internalMeshDataInfo._onBeforeBindObservable = new is.c), this._internalMeshDataInfo._onBeforeBindObservable
+       set skipPointerMovePicking(FF) {
+         this._pointerPickingConfiguration.skipPointerMovePicking = FF
```

#### 405. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4652-L4653` → after: `L7890-L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7890-L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7890-L7891) · [Before (L4652-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4652-L4653)

```diff
-       get onAfterRenderObservable() {
-         return this._internalMeshDataInfo._onAfterRenderObservable || (this._internalMeshDataInfo._onAfterRenderObservable = new is.c), this._internalMeshDataInfo._onAfterRenderObservable
+       get skipPointerDownPicking() {
+         return this._pointerPickingConfiguration.skipPointerDownPicking
```

#### 406. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4655-L4656` → after: `L7893-L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7893-L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7893-L7894) · [Before (L4655-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4655-L4656)

```diff
-       get onBetweenPassObservable() {
-         return this._internalMeshDataInfo._onBetweenPassObservable || (this._internalMeshDataInfo._onBetweenPassObservable = new is.c), this._internalMeshDataInfo._onBetweenPassObservable
+       set skipPointerDownPicking(FF) {
+         this._pointerPickingConfiguration.skipPointerDownPicking = FF
```

#### 407. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4658-L4659` → after: `L7896-L7897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7896-L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7896-L7897) · [Before (L4658-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4658-L4659)

```diff
-       get onBeforeDrawObservable() {
-         return this._internalMeshDataInfo._onBeforeDrawObservable || (this._internalMeshDataInfo._onBeforeDrawObservable = new is.c), this._internalMeshDataInfo._onBeforeDrawObservable
+       get skipPointerUpPicking() {
+         return this._pointerPickingConfiguration.skipPointerUpPicking
```

#### 408. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4661-L4662` → after: `L7899-L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7899-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7899-L7900) · [Before (L4661-L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4661-L4662)

```diff
-       set onBeforeDraw(ss) {
-         this._onBeforeDrawObserver && this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver), this._onBeforeDrawObserver = this.onBeforeDrawObservable.add(ss)
+       set skipPointerUpPicking(FF) {
+         this._pointerPickingConfiguration.skipPointerUpPicking = FF
```

#### 409. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4664-L4665` → after: `L7902-L7903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7902-L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7902-L7903) · [Before (L4664-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4664-L4665)

```diff
-       get LEs() {
-         return this.instances.length > 0
+       get unTranslatedPointer() {
+         return this._inputManager.unTranslatedPointer
```

#### 410. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4667-L4668` → after: `L7905-L7906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7905-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7905-L7906) · [Before (L4667-L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4667-L4668)

```diff
-       get hasThinInstances() {
-         return (this.forcedInstanceCount || this._thinInstanceDataStorage.instancesCount || 0) > 0
+       static get DragMovementThreshold() {
+         return mF.DragMovementThreshold
```

#### 411. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4670-L4671` → after: `L7908-L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7908-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7908-L7909) · [Before (L4670-L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4670-L4671)

```diff
-       get forcedInstanceCount() {
-         return this._internalMeshDataInfo._forcedInstanceCount
+       static set DragMovementThreshold(FF) {
+         mF.DragMovementThreshold = FF
```

#### 412. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4673-L4674` → after: `L7911-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7911-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7911-L7912) · [Before (L4673-L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4673-L4674)

```diff
-       set forcedInstanceCount(ss) {
-         this._internalMeshDataInfo._forcedInstanceCount = ss
+       static get LongPressDelay() {
+         return mF.LongPressDelay
```

#### 413. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4676-L4677` → after: `L7914-L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7914-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7914-L7915) · [Before (L4676-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4676-L4677)

```diff
-       get sideOrientation() {
-         return this._internalMeshDataInfo._sideOrientation
+       static set LongPressDelay(FF) {
+         mF.LongPressDelay = FF
```

#### 414. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4679-L4680` → after: `L7917-L7918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7917-L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7917-L7918) · [Before (L4679-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4679-L4680)

```diff
-       set sideOrientation(ss) {
-         this._internalMeshDataInfo._sideOrientation = ss, this._internalAbstractMeshDataInfo._sideOrientationHint = this._scene.useRightHandedSystem && 1 === ss || !this._scene.useRightHandedSystem && 0 === ss
+       static get DoubleClickDelay() {
+         return mF.DoubleClickDelay
```

#### 415. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4682-L4683` → after: `L7920-L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7920-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7920-L7921) · [Before (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4682-L4683)

```diff
-       get _effectiveSideOrientation() {
-         return this._internalMeshDataInfo._effectiveSideOrientation
+       static set DoubleClickDelay(FF) {
+         mF.DoubleClickDelay = FF
```

#### 416. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4685-L4686` → after: `L7923-L7924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7923-L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7923-L7924) · [Before (L4685-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4685-L4686)

```diff
-       get overrideMaterialSideOrientation() {
-         return this.sideOrientation
+       static get ExclusiveDoubleClickMode() {
+         return mF.ExclusiveDoubleClickMode
```

#### 417. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4688-L4689` → after: `L7926-L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7926-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7926-L7927) · [Before (L4688-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4688-L4689)

```diff
-       set overrideMaterialSideOrientation(ss) {
-         this.sideOrientation = ss, this.material && (this.material.sideOrientation = null)
+       static set ExclusiveDoubleClickMode(FF) {
+         mF.ExclusiveDoubleClickMode = FF
```

#### 418. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4691-L4692` → after: `L7929-L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7929-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7929-L7930) · [Before (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4691-L4692)

```diff
-       get overrideRenderingFillMode() {
-         return this._internalMeshDataInfo._overrideRenderingFillMode
+       get _eyePosition() {
+         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? rF.o.ZeroReadOnly
```

#### 419. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4694-L4695` → after: `L7932-L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7932-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7932-L7940) · [Before (L4694-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4694-L4695)

```diff
-       set overrideRenderingFillMode(ss) {
-         this._internalMeshDataInfo._overrideRenderingFillMode = ss
+       bindEyePosition(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vEyePosition",
+           IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const KF = this._eyePosition,
+           sF = this.useRightHandedSystem === (null != this._mirroredCameraPosition),
+           AF = this.floatingOriginOffset,
+           uF = II.set(KF.x, KF.y, KF.z, sF ? -1 : 1),
+           iF = uF.subtractFromFloatsToRef(AF.x, AF.y, AF.z, 0, KI);
+         return FF && (IF ? FF.setFloat3(cF, iF.x, iF.y, iF.z) : FF.setVector4(cF, iF)), uF
```

#### 420. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4697-L4698` → after: `L7942-L7946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7942-L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7942-L7946) · [Before (L4697-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4697-L4698)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       finalizeSceneUbo() {
+         const FF = this.getSceneUniformBuffer(),
+           cF = this.bindEyePosition(null),
+           IF = this.floatingOriginOffset;
+         return FF.updateFloat4("vEyePosition", cF.x - IF.x, cF.y - IF.y, cF.z - IF.z, cF.w), FF.update(), FF
```

#### 421. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4700-L4701` → after: `L7948-L7949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7948-L7949) · [Before (L4700-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4700-L4701)

```diff
-       set material(ss) {
-         ss && (this.material && null === this.material.sideOrientation || this._internalAbstractMeshDataInfo._sideOrientationHint) && (ss.sideOrientation = null), this._setMaterial(ss)
+       set useRightHandedSystem(FF) {
+         this._useRightHandedSystem !== FF && (this._useRightHandedSystem = FF, this.markAllMaterialsAsDirty(16))
```

#### 422. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4703-L4704` → after: `L7951-L7952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7951-L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7951-L7952) · [Before (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4703-L4704)

```diff
-       get source() {
-         return this._internalMeshDataInfo._source
+       get useRightHandedSystem() {
+         return this._useRightHandedSystem
```

#### 423. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4706-L4707` → after: `L7954-L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7954-L7955) · [Before (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4706-L4707)

```diff
-       get cloneMeshMap() {
-         return this._internalMeshDataInfo.meshMap
+       setStepId(FF) {
+         this._currentStepId = FF
```

#### 424. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4709-L4710` → after: `L7957-L7958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7957-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7957-L7958) · [Before (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4709-L4710)

```diff
-       get isUnIndexed() {
-         return this._unIndexed
+       getStepId() {
+         return this._currentStepId
```

#### 425. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4712-L4713` → after: `L7960-L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7960-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7960-L7961) · [Before (L4712-L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4712-L4713)

```diff
-       set isUnIndexed(ss) {
-         this._unIndexed !== ss && (this._unIndexed = ss, this._markSubMeshesAsAttributesDirty())
+       getInternalStep() {
+         return this._currentInternalStep
```

#### 426. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4715-L4717` → after: `L7963-L7964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7963-L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7963-L7964) · [Before (L4715-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4715-L4717)

```diff
-       get worldMatrixInstancedBuffer() {
-         const ss = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return ss ? ss.instancesData : void 0
+       set fogEnabled(FF) {
+         this._fogEnabled !== FF && (this._fogEnabled = FF, this.markAllMaterialsAsDirty(16))
```

#### 427. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4719-L4721` → after: `L7966-L7967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7966-L7967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7966-L7967) · [Before (L4719-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4719-L4721)

```diff
-       get previousWorldMatrixInstancedBuffer() {
-         const ss = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-         return ss ? ss.instancesPreviousData : void 0
+       get fogEnabled() {
+         return this._fogEnabled
```

#### 428. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4723-L4724` → after: `L7969-L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7969-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7969-L7970) · [Before (L4723-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4723-L4724)

```diff
-       get manualUpdateOfWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.manualUpdate
+       set fogMode(FF) {
+         this._fogMode !== FF && (this._fogMode = FF, this.markAllMaterialsAsDirty(16))
```

#### 429. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4726-L4727` → after: `L7972-L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7972-L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7972-L7973) · [Before (L4726-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4726-L4727)

```diff
-       set manualUpdateOfWorldMatrixInstancedBuffer(ss) {
-         this._instanceDataStorage.manualUpdate = ss
+       get fogMode() {
+         return this._fogMode
```

#### 430. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4729-L4730` → after: `L7975-L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7975-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7975-L7976) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4729-L4730)

```diff
-       get manualUpdateOfPreviousWorldMatrixInstancedBuffer() {
-         return this._instanceDataStorage.previousManualUpdate
+       get prePass() {
+         return !!this.prePassRenderer && this.prePassRenderer.defaultRT.enabled
```

#### 431. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4732-L4733` → after: `L7978-L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7978-L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7978-L7979) · [Before (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4732-L4733)

```diff
-       set manualUpdateOfPreviousWorldMatrixInstancedBuffer(ss) {
-         this._instanceDataStorage.previousManualUpdate = ss
+       set shadowsEnabled(FF) {
+         this._shadowsEnabled !== FF && (this._shadowsEnabled = FF, this.markAllMaterialsAsDirty(2))
```

#### 432. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4735-L4736` → after: `L7981-L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7981-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7981-L7982) · [Before (L4735-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4735-L4736)

```diff
-       get forceWorldMatrixInstancedBufferUpdate() {
-         return this._instanceDataStorage.forceMatrixUpdates
+       get shadowsEnabled() {
+         return this._shadowsEnabled
```

#### 433. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4738-L4739` → after: `L7984-L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7984-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7984-L7985) · [Before (L4738-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4738-L4739)

```diff
-       set forceWorldMatrixInstancedBufferUpdate(ss) {
-         this._instanceDataStorage.forceMatrixUpdates = ss
+       set lightsEnabled(FF) {
+         this._lightsEnabled !== FF && (this._lightsEnabled = FF, this.markAllMaterialsAsDirty(2))
```

#### 434. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4741-L4772` → after: `L7987-L7988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7987-L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7987-L7988) · [Before (L4741-L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4741-L4772)

```diff
-       _copySource(ss, ds) {
-         let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Bs = this.x_();
-         if (ss._geometry && ss._geometry.applyToMesh(this), us.b.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "LEs", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
-           const ds = ss._ranges;
-           for (const ss in ds) Object.prototype.hasOwnProperty.call(ds, ss) && ds[ss] && this.createAnimationRange(ss, ds[ss].from, ds[ss].to)
-         }
-         if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, gs.c && gs.c.HasTags(ss) && gs.c.AddTagsTo(this, gs.c.GetTags(ss, !0)), this … [truncated]
-           const Bs = ss.getDescendants(!0);
-           for (let ss = 0; ss < Bs.length; ss++) {
-             const Gs = Bs[ss];
-             Gs._isMesh ? (hs.parent = this, hs.doNotCloneChildren = ds, hs.clonePhysicsImpostor = xs, hs.cloneThinInstances = fs, Gs.clone(this.name + "." + Gs.name, hs)) : Gs.clone && Gs.clone(this.name + "." + Gs.name, this)
-           }
-         }
-         if (ss.morphTargetManager && (this.morphTargetManager = ss.morphTargetManager), (0, os.b)(Bs.getPhysicsEngine)) {
- ... (16 more removed lines; see GitHub link above)
+       get lightsEnabled() {
+         return this._lightsEnabled
```

#### 435. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4774-L4792` → after: `L7990-L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7990-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7990-L7991) · [Before (L4774-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4774-L4792)

```diff
-       constructor(ss) {
-         let ds, xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Gs = arguments.length > 4 ? arguments[4] : void 0,
-           Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         super(ss, xs), this._internalMeshDataInfo = new ts, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Ms, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
-           ss && xs && (this._uniformBuffer ? this.transferToEffect(ds) : xs.bindOnlyWorldMatrix(ds))
-         };
-         let Xs = !1;
-         if (fs && void 0 === fs._addToSceneRootNodes) {
-           const ss = fs;
-           ds = ss.parent ?? null, Bs = ss.source ?? null, Gs = ss.doNotCloneChildren ?? !1, Ys = ss.clonePhysicsImpostor ?? !0, Xs = ss.cloneThinInstances ?? !1
-         } else ds = fs;
-         Bs && this._copySource(Bs, Gs, Ys, Xs), null !== ds && (this.parent = ds), this._instanceDataStorage.hardwareInstancedRendering = this.IK().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
-           ss.unregisterOnNextCall = !0, this.isReady(!0) ? this.onMeshReadyObservable.notifyObservers(this) : this._internalMeshDataInfo._checkReadinessObserver || (this._internalMeshDataInfo._checkReadinessObserver = this._scene.onBeforeRenderObservable.add((() => {
- ... (3 more removed lines; see GitHub link above)
+       get activeCameras() {
+         return this._activeCameras
```

#### 436. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4794-L4804` → after: `L7993-L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7993-L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7993-L7996) · [Before (L4794-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4794-L4804)

```diff
-       instantiateHierarchy() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           ds = arguments.length > 1 ? arguments[1] : void 0,
-           xs = arguments.length > 2 ? arguments[2] : void 0;
-         const fs = 0 === this.getTotalVertices() || ds && ds.doNotInstantiate && (!0 === ds.doNotInstantiate || ds.doNotInstantiate(this)) ? this.clone("Clone of " + (this.name || this.id), ss || this.parent, !0) : this.createInstance("instance of " + (this.name || this.id));
-         fs.parent = ss || this.parent, fs.position = this.position.clone(), fs.yE = this.yE.clone(), this.rotationQuaternion ? fs.rotationQuaternion = this.rotationQuaternion.clone() : fs.rotation = this.rotation.clone(), xs && xs(this, fs);
-         for (const Bs of this.getChildTransformNodes(!0)) "InstancedMesh" === Bs.getClassName() && "Mesh" === fs.getClassName() && Bs.VEs === this ? Bs.instantiateHierarchy(fs, {
-           doNotInstantiate: ds && ds.doNotInstantiate || !1,
-           newSourcedMesh: fs
-         }, xs) : Bs.instantiateHierarchy(fs, ds, xs);
-         return fs
+       set activeCameras(FF) {
+         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), FF && (this._unObserveActiveCameras = (0, gF.d)(FF, (() => {
+           this.onActiveCamerasChanged.notifyObservers(this)
+         }))), this._activeCameras = FF
```

#### 437. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4806-L4807` → after: `L7998-L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R7998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L7998-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L7998-L7999) · [Before (L4806-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4806-L4807)

```diff
-       getClassName() {
-         return "Mesh"
+       get activeCamera() {
+         return this._activeCamera
```

#### 438. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4809-L4810` → after: `L8001-L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8001-L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8001-L8002) · [Before (L4809-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4809-L4810)

```diff
-       get _isMesh() {
-         return !0
+       set activeCamera(FF) {
+         FF !== this._activeCamera && (this._activeCamera = FF, this.onActiveCameraChanged.notifyObservers(this))
```

#### 439. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4812-L4822` → after: `L8004-L8014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8004-L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8004-L8014) · [Before (L4812-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4812-L4822)

```diff
-       toString(ss) {
-         let ds = super.toString(ss);
-         if (ds += ", n vertices: " + this.getTotalVertices(), ds += ", parent: " + (this._waitingParentId ? this._waitingParentId : this.parent ? this.parent.name : "NONE"), this.animations)
-           for (let xs = 0; xs < this.animations.length; xs++) ds += ", animation[0]: " + this.animations[xs].toString(ss);
-         if (ss)
-           if (this._geometry) {
-             const ss = this.HGs(),
-               xs = this.getVerticesData(cs.l.PositionKind);
-             xs && ss && (ds += ", flat shading: " + (xs.length / 3 === ss.length ? "YES" : "NO"))
-           } else ds += ", flat shading: UNKNOWN";
-         return ds
+       get _hasDefaultMaterial() {
+         return AI.DefaultMaterialFactory !== AI._OriginalDefaultMaterialFactory
+       }
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = AI.DefaultMaterialFactory(this)), this._defaultMaterial
+       }
+       set defaultMaterial(FF) {
+         this._defaultMaterial = FF
+       }
+       set texturesEnabled(FF) {
+         this._texturesEnabled !== FF && (this._texturesEnabled = FF, this.markAllMaterialsAsDirty(1))
```

#### 440. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4824-L4826` → after: `L8016-L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8016-L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8016-L8017) · [Before (L4824-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4824-L4826)

```diff
-       _unBindEffect() {
-         super._unBindEffect();
-         for (const ss of this.instances) ss._unBindEffect()
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 441. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4828-L4829` → after: `L8019-L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8019-L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8019-L8020) · [Before (L4828-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4828-L4829)

```diff
-       get hasLODLevels() {
-         return this._internalMeshDataInfo._LODLevels.length > 0
+       get frameGraph() {
+         return this._frameGraph
```

#### 442. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4831-L4832` → after: `L8022-L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8022-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8022-L8024) · [Before (L4831-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4831-L4832)

```diff
-       getLODLevels() {
-         return this._internalMeshDataInfo._LODLevels
+       set frameGraph(FF) {
+         if (this._frameGraph) return this._frameGraph = FF, void(FF || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = FF, FF && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 443. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4834-L4836` → after: `L8026-L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8026-L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8026-L8027) · [Before (L4834-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4834-L4836)

```diff
-       _sortLODLevels() {
-         const ss = this._internalMeshDataInfo._useLODScreenCoverage ? -1 : 1;
-         this._internalMeshDataInfo._LODLevels.sort(((ds, xs) => ds.distanceOrScreenCoverage < xs.distanceOrScreenCoverage ? ss : ds.distanceOrScreenCoverage > xs.distanceOrScreenCoverage ? -ss : 0))
+       set skeletonsEnabled(FF) {
+         this._skeletonsEnabled !== FF && (this._skeletonsEnabled = FF, this.markAllMaterialsAsDirty(8))
```

#### 444. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4838-L4841` → after: `L8029-L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8029-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8029-L8030) · [Before (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4838-L4841)

```diff
-       addLODLevel(ss, ds) {
-         if (ds && ds._masterMesh) return as.d.Warn("You cannot use a mesh as LOD level twice"), this;
-         const xs = new Is(ss, ds);
-         return this._internalMeshDataInfo._LODLevels.push(xs), ds && (ds._masterMesh = this), this._sortLODLevels(), this
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 445. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4843-L4847` → after: `L8032-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8032-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8032-L8044) · [Before (L4843-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4843-L4847)

```diff
-       getLODLevelAtDistance(ss) {
-         const ds = this._internalMeshDataInfo;
-         for (let xs = 0; xs < ds._LODLevels.length; xs++) {
-           const fs = ds._LODLevels[xs];
-           if (fs.distanceOrScreenCoverage === ss) return fs.mesh
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = AI.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
+       }
+       get renderingManager() {
+         return this._renderingManager
+       }
+       get frustumPlanes() {
+         return this._frustumPlanes
+       }
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const FF of this._transientComponents) FF.register();
+           this._transientComponents.length = 0
```

#### 446. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4851-L4880` → after: `L8057-L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8057-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8057-L8058) · [Before (L4851-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4851-L4880)

```diff
-       removeLODLevel(ss) {
-         const ds = this._internalMeshDataInfo;
-         for (let xs = 0; xs < ds._LODLevels.length; xs++) ds._LODLevels[xs].mesh === ss && (ds._LODLevels.splice(xs, 1), ss && (ss._masterMesh = null));
-         return this._sortLODLevels(), this
-       }
-       getLOD(ss, ds) {
-         const xs = this._internalMeshDataInfo;
-         if (!xs._LODLevels || 0 === xs._LODLevels.length) return this;
-         const fs = ds || this.A_().Irs,
-           Bs = ss.mode === Rs.b.ORTHOGRAPHIC_CAMERA ? ss.minZ : fs.centerWorld.subtract(ss.globalPosition).length();
-         let Gs = Bs,
-           Ys = 1;
-         if (xs._useLODScreenCoverage) {
-           const ds = ss.screenArea;
-           let xs = fs.radiusWorld * ss.minZ / Bs;
-           xs = xs * xs * Math.PI, Gs = xs / ds, Ys = -1
- ... (14 more removed lines; see GitHub link above)
+       get uniqueId() {
+         return this._uniqueId
```

#### 447. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4882-L4883` → after: `L8060-L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8060-L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8060-L8077) · [Before (L4882-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4882-L4883)

```diff
-       get geometry() {
-         return this._geometry
+       constructor(FF, cF) {
+         this._inputManager = new mF(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new ZF.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new uF.c, … [truncated]
+           data: [],
+           length: 0
+         }, this._defaultSubMeshCandidates = {
+           data: [],
+           length: 0
+         }, this.onReadyTimeoutObservable = new uF.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         const IF = {
+           useGeometryUniqueIdsMap: !0,
+           useMaterialMeshMap: !0,
+           useClonedMeshMap: !0,
+           virtual: !1,
+           defaultCameraLayerMask: 268435455,
+           defaultRenderableLayerMask: 268435455,
+           ...cF
+ ... (2 more added lines; see GitHub link above)
```

#### 448. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4885-L4886` → after: `L8079-L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8079-L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8079-L8080) · [Before (L4885-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4885-L4886)

```diff
-       getTotalVertices() {
-         return null === this._geometry || void 0 === this._geometry ? 0 : this._geometry.getTotalVertices()
+       getClassName() {
+         return "Scene"
```

#### 449. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4888-L4891` → after: `L8082-L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8082-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8082-L8083) · [Before (L4888-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4888-L4891)

```diff
-       getVerticesData(ss, ds, xs, fs) {
-         if (!this._geometry) return null;
-         let Bs = fs ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]?.getFloatData(this.instances.length + 1, xs || ds && 1 !== this._geometry.meshes.length);
-         return Bs || (Bs = this._geometry.getVerticesData(ss, ds, xs)), Bs
+       _getDefaultMeshCandidates() {
+         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
```

#### 450. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4893-L4894` → after: `L8085-L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8085-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8085-L8086) · [Before (L4893-L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4893-L4894)

```diff
-       copyVerticesData(ss, ds) {
-         this._geometry && this._geometry.copyVerticesData(ss, ds)
+       _getDefaultSubMeshCandidates(FF) {
+         return this._defaultSubMeshCandidates.data = FF.dL, this._defaultSubMeshCandidates.length = FF.dL.length, this._defaultSubMeshCandidates
```

#### 451. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4896-L4897` → after: `L8088-L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8088-L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8088-L8089) · [Before (L4896-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4896-L4897)

```diff
-       getVertexBuffer(ss, ds) {
-         return this._geometry ? (ds ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]) ?? this._geometry.getVertexBuffer(ss) : null
+       setDefaultCandidateProviders() {
+         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = FF => this._getDefaultSubMeshCandidates(FF), this.getIntersectingSubMeshCandidates = (FF, cF) => this._getDefaultSubMeshCandidates(FF), this.getCollidingSubMeshCandida … [truncated]
```

#### 452. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4899-L4900` → after: `L8091-L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8091-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8091-L8092) · [Before (L4899-L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4899-L4900)

```diff
-       isVerticesDataPresent(ss, ds) {
-         return this._geometry ? !ds && void 0 !== this._userInstancedBuffersStorage?.vertexBuffers[ss] || this._geometry.isVerticesDataPresent(ss) : !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss)
+       get meshUnderPointer() {
+         return this._inputManager.meshUnderPointer
```

#### 453. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4902-L4908` → after: `L8094-L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8094-L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8094-L8095) · [Before (L4902-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4902-L4908)

```diff
-       isVertexBufferUpdatable(ss, ds) {
-         if (!this._geometry) return !!this._delayInfo && -1 !== this._delayInfo.indexOf(ss);
-         if (!ds) {
-           const ds = this._userInstancedBuffersStorage?.vertexBuffers[ss];
-           if (ds) return ds.isUpdatable()
-         }
-         return this._geometry.isVertexBufferUpdatable(ss)
+       get pointerX() {
+         return this._inputManager.pointerX
```

#### 454. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4910-L4920` → after: `L8097-L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8097-L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8097-L8098) · [Before (L4910-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4910-L4920)

```diff
-       getVerticesDataKinds(ss) {
-         if (!this._geometry) {
-           const ss = [];
-           if (this._delayInfo)
-             for (const ds of this._delayInfo) ss.push(ds);
-           return ss
-         }
-         const ds = this._geometry.getVerticesDataKinds();
-         if (!ss && this._userInstancedBuffersStorage)
-           for (const xs in this._userInstancedBuffersStorage.vertexBuffers) - 1 === ds.indexOf(xs) && ds.push(xs);
-         return ds
+       set pointerX(FF) {
+         this._inputManager.pointerX = FF
```

#### 455. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4922-L4923` → after: `L8100-L8101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8100-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8100-L8101) · [Before (L4922-L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4922-L4923)

```diff
-       getTotalIndices() {
-         return this._geometry ? this._geometry.getTotalIndices() : 0
+       get pointerY() {
+         return this._inputManager.pointerY
```

#### 456. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4925-L4926` → after: `L8103-L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8103-L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8103-L8104) · [Before (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4925-L4926)

```diff
-       HGs(ss, ds) {
-         return this._geometry ? this._geometry.HGs(ss, ds) : []
+       set pointerY(FF) {
+         this._inputManager.pointerY = FF
```

#### 457. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4928-L4929` → after: `L8106-L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8106-L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8106-L8107) · [Before (L4928-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4928-L4929)

```diff
-       get isBlocked() {
-         return null !== this._masterMesh && void 0 !== this._masterMesh
+       getCachedMaterial() {
+         return this._cachedMaterial
```

#### 458. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4931-L4972` → after: `L8109-L8113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8109-L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8109-L8113) · [Before (L4931-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4931-L4972)

```diff
-       isReady() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (2 === this.delayLoadState) return !1;
-         if (!super.isReady(ss)) return !1;
-         if (!this.KU || 0 === this.KU.length) return !0;
-         if (!ss) return !0;
-         const xs = this.IK(),
-           fs = this.x_(),
-           Bs = ds || xs.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
-         this.computeWorldMatrix();
-         const Gs = this.material || fs.defaultMaterial;
-         if (Gs)
-           if (Gs._storeEffectOnSubMeshes)
-             for (const Xs of this.KU) {
-               const ss = Xs.MK();
- ... (26 more removed lines; see GitHub link above)
+       getCachedEffect() {
+         return this._cachedEffect
+       }
+       getCachedVisibility() {
+         return this._cachedVisibility
```

#### 459. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4974-L4975` → after: `L8115-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8115-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8115-L8117) · [Before (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4974-L4975)

```diff
-       get areNormalsFrozen() {
-         return this._internalMeshDataInfo._areNormalsFrozen
+       isCachedMaterialInvalid(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         return this._cachedEffect !== cF || this._cachedMaterial !== FF || this._cachedVisibility !== IF
```

#### 460. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4978` → after: `L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8120) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4978)

```diff
-         return this._internalMeshDataInfo._areNormalsFrozen = !0, this
+         return this._engine
```

#### 461. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4980-L4981` → after: `L8122-L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8122-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8122-L8123) · [Before (L4980-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4980-L4981)

```diff
-       unfreezeNormals() {
-         return this._internalMeshDataInfo._areNormalsFrozen = !1, this
+       getTotalVertices() {
+         return this._totalVertices.current
```

#### 462. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4983-L4984` → after: `L8125-L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8125-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8125-L8126) · [Before (L4983-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4983-L4984)

```diff
-       set overridenInstanceCount(ss) {
-         this._instanceDataStorage.overridenInstanceCount = ss
+       get totalVerticesPerfCounter() {
+         return this._totalVertices
```

#### 463. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4986-L4990` → after: `L8128-L8129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8128-L8129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8128-L8129) · [Before (L4986-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4986-L4990)

```diff
-       _getInstanceDataStorage() {
-         if (this._instanceDataStorage.useMonoDataStorageRenderPass) return this._instanceDataStorage.dataStorageRenderPass;
-         const ss = this._instanceDataStorage.engine.currentRenderPassId;
-         let ds = this._instanceDataStorage.renderPasses[ss];
-         return ds || (ds = new ks, this._instanceDataStorage.renderPasses[ss] = ds), ds
+       getActiveIndices() {
+         return this._activeIndices.current
```

#### 464. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4992-L4995` → after: `L8131-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8131-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8131-L8132) · [Before (L4992-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4992-L4995)

```diff
-       _preActivate() {
-         const ss = this._internalMeshDataInfo,
-           ds = this.x_().getRenderId();
-         return ss._preActivateId === ds || (ss._preActivateId = ds, this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass.visibleInstances = null : this._getInstanceDataStorage().visibleInstances = null), this
+       get totalActiveIndicesPerfCounter() {
+         return this._activeIndices
```

#### 465. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4997-L4999` → after: `L8134-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8134-L8135) · [Before (L4997-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4997-L4999)

```diff
-       _preActivateForIntermediateRendering(ss) {
-         const ds = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
-         return ds.visibleInstances && (ds.visibleInstances.intermediateDefaultRenderId = ss), this
+       getActiveParticles() {
+         return this._activeParticles.current
```

#### 466. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5001-L5007` → after: `L8137-L8138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8137-L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8137-L8138) · [Before (L5001-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5001-L5007)

```diff
-       _registerInstanceForRenderId(ss, ds) {
-         const xs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
-         return xs.visibleInstances || (xs.visibleInstances = {
-           defaultRenderId: ds,
-           selfDefaultRenderId: this._renderId,
-           intermediateDefaultRenderId: -1
-         }), xs.visibleInstances[ds] || (void 0 === xs.previousRenderId || this._instanceDataStorage.useMonoDataStorageRenderPass && !this._instanceDataStorage.isFrozen || delete xs.visibleInstances[xs.previousRenderId], xs.previousRenderId = ds, xs.visibleInstances[ds] = new Arra … [truncated]
+       get activeParticlesPerfCounter() {
+         return this._activeParticles
```

#### 467. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5009-L5010` → after: `L8140-L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8140-L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8140-L8141) · [Before (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5009-L5010)

```diff
-       _afterComputeWorldMatrix() {
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.nK || this.thinInstanceRefreshBoundingInfo(!1))
+       getActiveBones() {
+         return this._activeBones.current
```

#### 468. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5012-L5013` → after: `L8143-L8144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8143-L8144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8143-L8144) · [Before (L5012-L5013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5012-L5013)

```diff
-       _postActivate() {
-         this.edgesShareWithInstances && this.edgesRenderer && this.edgesRenderer.isEnabled && this._renderingGroup && (this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer), this.edgesRenderer.customInstances.push(this.getWorldMatrix()))
+       get activeBonesPerfCounter() {
+         return this._activeBones
```

#### 469. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5015-L5048` → after: `L8146-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8146-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8146-L8147) · [Before (L5015-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5015-L5048)

```diff
-       refreshBoundingInfo() {
-         let ss, ds = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.hasBoundingInfo && this.A_().isLocked) return this;
-         ss = "object" === typeof ds ? ds : {
-           applySkeleton: ds,
-           applyMorph: xs
-         };
-         const fs = this.geometry ? this.geometry.boundingBias : null;
-         return this._refreshBoundingInfo(this._getData(ss, null, cs.l.PositionKind), fs), this
-       }
-       _createGlobalSubMesh(ss) {
-         const ds = this.getTotalVertices();
-         if (!ds || !this.HGs()) return null;
-         if (this.KU && this.KU.length > 0) {
-           const xs = this.HGs();
- ... (18 more removed lines; see GitHub link above)
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 470. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5050-L5058` → after: `L8149-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8149-L8150) · [Before (L5050-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5050-L5058)

```diff
-       subdivide(ss) {
-         if (ss < 1) return;
-         const ds = this.getTotalIndices();
-         let xs = ds / ss | 0,
-           fs = 0;
-         for (; xs % 3 !== 0;) xs++;
-         this.releaseSubMeshes();
-         for (let Bs = 0; Bs < ss && !(fs >= ds); Bs++) Ts.c.CreateFromIndices(0, fs, fs + xs >= ds ? ds - fs : xs, this, void 0, !1), fs += xs;
-         this.refreshBoundingInfo(), this.synchronizeInstances()
+       getAnimationRatio() {
+         return void 0 !== this._animationRatio ? this._animationRatio : 1
```

#### 471. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5060-L5070` → after: `L8152-L8153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8152-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8152-L8153) · [Before (L5060-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5060-L5070)

```diff
-       setVerticesData(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fs = arguments.length > 3 ? arguments[3] : void 0;
-         if (this._geometry) this._geometry.setVerticesData(ss, ds, xs, fs);
-         else {
-           const fs = new Hs.d;
-           fs.set(ds, ss);
-           const Bs = this.x_();
-           new vs.e(vs.e.RandomId(), Bs, fs, xs, this)
-         }
-         return this
+       getRenderId() {
+         return this._renderId
```

#### 472. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5072-L5073` → after: `L8155-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8155-L8156) · [Before (L5072-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5072-L5073)

```diff
-       removeVerticesData(ss) {
-         this._geometry && this._geometry.removeVerticesData(ss)
+       getFrameId() {
+         return this._frameId
```

#### 473. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5075-L5078` → after: `L8158-L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8158-L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8158-L8159) · [Before (L5075-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5075-L5078)

```diff
-       markVerticesDataAsUpdatable(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const xs = this.getVertexBuffer(ss);
-         xs && xs.isUpdatable() !== ds && this.setVerticesData(ss, this.getVerticesData(ss), ds)
+       incrementRenderId() {
+         this._renderId++
```

#### 474. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5080-L5083` → after: `L8161-L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8161-L8162) · [Before (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5080-L5083)

```diff
-       setVerticesBuffer(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         return this._geometry || (this._geometry = vs.e.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, xs, ds), this
+       _createUbo() {
+         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
```

#### 475. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5085-L5086` → after: `L8164-L8165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8164-L8165) · [Before (L5085-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5085-L5086)

```diff
-       updateVerticesData(ss, ds, xs, fs) {
-         return this._geometry ? (fs ? (this.makeGeometryUnique(), this.updateVerticesData(ss, ds, xs, !1)) : this._geometry.updateVerticesData(ss, ds, xs), this) : this
+       simulatePointerMove(FF, cF) {
+         return this._inputManager.simulatePointerMove(FF, cF), this
```

#### 476. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5088-L5110` → after: `L8167-L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8167-L8168) · [Before (L5088-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5088-L5110)

```diff
-       updateMeshPositions(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const xs = this.getVerticesData(cs.l.PositionKind);
-         if (!xs) return this;
-         if (ss(xs), this.updateVerticesData(cs.l.PositionKind, xs, !1, !1), ds) {
-           const ss = this.HGs(),
-             ds = this.getVerticesData(cs.l.NormalKind);
-           if (!ds) return this;
-           Hs.d.ComputeNormals(xs, ss, ds), this.updateVerticesData(cs.l.NormalKind, ds, !1, !1)
-         }
-         return this
-       }
-       makeGeometryUnique() {
-         if (!this._geometry) return this;
-         if (1 === this._geometry.meshes.length) return this;
-         const ss = this._geometry,
- ... (7 more removed lines; see GitHub link above)
+       simulatePointerDown(FF, cF) {
+         return this._inputManager.simulatePointerDown(FF, cF), this
```

#### 477. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5112-L5123` → after: `L8170-L8171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8170-L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8170-L8171) · [Before (L5112-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5112-L5123)

```diff
-       setIndices(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._geometry) this._geometry.setIndices(ss, ds, xs, fs);
-         else {
-           const fs = new Hs.d;
-           fs.indices = ss;
-           const Bs = this.x_();
-           new vs.e(vs.e.RandomId(), Bs, fs, xs, this, ds)
-         }
-         return this
+       simulatePointerUp(FF, cF, IF) {
+         return this._inputManager.simulatePointerUp(FF, cF, IF), this
```

#### 478. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5125-L5127` → after: `L8173-L8175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8173-L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8173-L8175) · [Before (L5125-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5125-L5127)

```diff
-       updateIndices(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return this._geometry ? (this._geometry.updateIndices(ss, ds, xs), this) : this
+       isPointerCaptured() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._inputManager.isPointerCaptured(FF)
```

#### 479. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5129-L5130` → after: `L8177-L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8177-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8177-L8181) · [Before (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5129-L5130)

```diff
-       toLeftHanded() {
-         return this._geometry ? (this._geometry.toLeftHanded(), this) : this
+       attachControl() {
+         let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._inputManager.attachControl(FF, cF, IF)
```

#### 480. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5132-L5149` → after: `L8183-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8183-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8183-L8222) · [Before (L5132-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5132-L5149)

```diff
-       _bind(ss, ds, xs) {
-         let fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         if (!this._geometry) return this;
-         const Bs = this.x_().IK();
-         let Gs;
-         if (this._unIndexed)
-           if (this._getRenderingFillMode(xs) === ys.d.WireFrameFillMode) Gs = ss._getLinesIndexBuffer(this.HGs(), Bs);
-           else Gs = null;
-         else switch (this._getRenderingFillMode(xs)) {
-           case ys.d.PointFillMode:
-             Gs = null;
-             break;
-           case ys.d.WireFrameFillMode:
-             Gs = ss._getLinesIndexBuffer(this.HGs(), Bs);
-             break;
-           default:
- ... (2 more removed lines; see GitHub link above)
+       detachControl() {
+         this._inputManager.detachControl()
+       }
+       isReady() {
+         let FF, cF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._isDisposed) return !1;
+         const IF = this.gY(),
+           KF = IF.currentRenderPassId;
+         IF.currentRenderPassId = this.activeCamera?.renderPassId ?? KF;
+         let sF = !0;
+         for (this._pendingData.length > 0 && (sF = !1), this.prePassRenderer?.update(), this.useOrderIndependentTransparency && this.depthPeelingRenderer && sF && (sF = this.depthPeelingRenderer.isReady()), cF && (this._processedMaterials.reset(), this._materialsRenderTargets.res … [truncated]
+           const KF = this.meshes[FF];
+           if (!KF.dL || 0 === KF.dL.length) continue;
+           if (!KF.isReady(!0)) {
+             sF = !1;
+             continue
+ ... (24 more added lines; see GitHub link above)
```

#### 481. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5151` → after: `L8224-L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8224-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8224-L8235) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5151)

```diff
-         return this._bindDirect(ds, Gs, fs)
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const AF of this.activeCameras) AF.isReady(!0) || (sF = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (sF = !1));
+         for (const AF of this.uC) AF.isReady() || (sF = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const AF of this.proceduralTextures) AF.isReady() || (sF = !1);
+         if (this.layers)
+           for (const AF of this.layers) AF.isReady() || (sF = !1);
+         if (this.effectLayers)
+           for (const AF of this.effectLayers) AF.isLayerReady() || (sF = !1);
+         for (const AF of this._isReadyChecks) AF.isReady() || (sF = !1);
+         return IF.areAllEffectsReady() || (sF = !1), IF.currentRenderPassId = KF, sF
```

#### 482. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5153-L5171` → after: `L8237-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8237-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8237-L8238) · [Before (L5153-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5153-L5171)

```diff
-       _bindDirect(ss, ds) {
-         let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (!this._geometry) return this;
-         if (this.morphTargetManager && this.morphTargetManager.isUsingTextureForTargets && this.morphTargetManager._bind(ss), xs && this._userInstancedBuffersStorage && !this.hasThinInstances) {
-           if (!this._instanceDataStorage.useMonoDataStorageRenderPass && this._userInstancedBuffersStorage.renderPasses && this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]) {
-             const ss = this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];
-             for (const ds in ss) this._userInstancedBuffersStorage.vertexBuffers[ds] = ss[ds]
-           }
-           this._geometry._bind(ss, ds, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects)
-         } else this._geometry._bind(ss, ds);
-         return this
-       }
-       _draw(ss, ds, xs) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         this._internalMeshDataInfo._onBeforeDrawObservable && this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this);
-         const fs = this.x_().IK(),
- ... (3 more removed lines; see GitHub link above)
+       resetCachedMaterial() {
+         this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
```

#### 483. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5174` → after: `L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8241) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5174)

```diff
-         return this.onBeforeRenderObservable.add(ss), this
+         this.onBeforeRenderObservable.add(FF)
```

#### 484. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5177` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8244) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5177)

```diff
-         return this.onBeforeRenderObservable.removeCallback(ss), this
+         this.onBeforeRenderObservable.removeCallback(FF)
```

#### 485. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5180` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8247) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5180)

```diff
-         return this.onAfterRenderObservable.add(ss), this
+         this.onAfterRenderObservable.add(FF)
```

#### 486. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5183` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8250) · [Before (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5183)

```diff
-         return this.onAfterRenderObservable.removeCallback(ss), this
+         this.onAfterRenderObservable.removeCallback(FF)
```

#### 487. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5185-L5294` → after: `L8252-L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8252-L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8252-L8279) · [Before (L5185-L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5185-L5294)

```diff
-       _getInstancesRenderList(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const xs = this._instanceDataStorage.useMonoDataStorageRenderPass ? this._instanceDataStorage.dataStorageRenderPass : this._getInstanceDataStorage();
-         if (this._instanceDataStorage.isFrozen) {
-           if (ds) return xs.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[ss] = !1, xs.batchCacheReplacementModeInFrozenMode.renderSelf[ss] = !0, xs.batchCacheReplacementModeInFrozenMode;
-           if (xs.previousBatch) return xs.previousBatch
-         }
-         const fs = this.x_(),
-           Bs = fs._isInIntermediateRendering(),
-           Gs = Bs ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
-           Ys = xs.batchCache;
-         if (Ys.mustReturn = !1, Ys.renderSelf[ss] = ds || !Gs && this.isEnabled() && this.isVisible, Ys.visibleInstances[ss] = null, xs.visibleInstances && !ds) {
-           const ds = xs.visibleInstances,
-             Gs = fs.getRenderId(),
-             Xs = Bs ? ds.intermediateDefaultRenderId : ds.defaultRenderId;
-           Ys.visibleInstances[ss] = ds[Gs], !Ys.visibleInstances[ss] && Xs && (Ys.visibleInstances[ss] = ds[Xs])
- ... (94 more removed lines; see GitHub link above)
+       _executeOnceBeforeRender(FF) {
+         const cF = () => {
+           FF(), setTimeout((() => {
+             this.unregisterBeforeRender(cF)
+           }))
+         };
+         this.registerBeforeRender(cF)
+       }
+       executeOnceBeforeRender(FF, cF) {
+         void 0 !== cF ? setTimeout((() => {
+           this._executeOnceBeforeRender(FF)
+         }), cF) : this._executeOnceBeforeRender(FF)
+       }
+       addPendingData(FF) {
+         this._pendingData.push(FF)
+       }
+ ... (12 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5296` → after: `L8281-L8284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8281-L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8281-L8284) · [Before (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5296)

```diff
-       _disposeInstanceDataStorageRenderPass(ss) {
+       removeIsReadyCheck(FF) {
+         const cF = this._isReadyChecks.indexOf(FF); - 1 !== cF && this._isReadyChecks.splice(cF, 1)
+       }
+       executeWhenReady(FF) {
```

#### 489. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5298` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8286) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5298)

```diff
-         ss?.instancesBuffer && (ds && ss.instancesBuffer.dispose(), ss.instancesBuffer = null), ss?.instancesPreviousBuffer && (ds && ss.instancesPreviousBuffer.dispose(), ss.instancesPreviousBuffer = null)
+         this.onReadyObservable.addOnce(FF), null === this._executeWhenReadyTimeoutId && this._checkIsReady(cF)
```

#### 490. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5300` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8288) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5300)

```diff
-       _rebuild() {
+       async whenReadyAsync() {
```

#### 491. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5302-L5313` → after: `L8290-L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8290-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8290-L8294) · [Before (L5302-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5302-L5313)

```diff
-         for (const ds in this._instanceDataStorage.renderPasses) {
-           const xs = this._instanceDataStorage.renderPasses[ds];
-           this._disposeInstanceDataStorageRenderPass(xs, ss)
-         }
-         if (this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass, ss), this._userInstancedBuffersStorage) {
-           for (const ds in this._userInstancedBuffersStorage.vertexBuffers) {
-             const xs = this._userInstancedBuffersStorage.vertexBuffers[ds];
-             xs && (ss && xs.dispose(), this._userInstancedBuffersStorage.vertexBuffers[ds] = null)
-           }
-           this._userInstancedBuffersStorage.vertexArrayObjects && (this._userInstancedBuffersStorage.vertexArrayObjects = {})
-         }
-         this._internalMeshDataInfo._effectiveMaterial = null, super._rebuild(ss)
+         return await new Promise((cF => {
+           this.executeWhenReady((() => {
+             cF()
+           }), FF)
+         }))
```

#### 492. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5315-L5324` → after: `L8296-L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8296-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L8296-L8297) · [Before (L5315-L5324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L5315-L5324)

```diff
-       _releaseRenderPassId(ss) {
-         const ds = this._instanceDataStorage.renderPasses[ss];
-         if (ds && (this._disposeInstanceDataStorageRenderPass(ds, !0), delete this._instanceDataStorage.renderPasses[ss]), this._userInstancedBuffersStorage?.renderPasses) {
-           const ds = this._userInstancedBuffersStorage.renderPasses[ss];
-           if (ds)
-             for (const ss in ds) ds[ss]?.dispose();
-           delete this._userInstancedBuffersStorage.renderPasses[ss]
-         }
-         const xs = this._userInstancedBuffersStorage?.interleavedBuffers;
-         xs?.[ss] && (xs[ss].buffer.dispose(), delete xs[ss])
+       _clearReadynessChecksData() {
+         this._timeoutChecksStartTime = 0, this.onReadyTimeoutObservable.clear(), this.onReadyObservable.clear(), this._executeWhenReadyTimeoutId = null
```
