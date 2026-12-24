# Changed — Bundle Modifications Report (Part 022 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `22 / 84` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (531 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 291. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6456-L6457` → after: `L5664-L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5664-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5664-L5704) · [Before (L6456-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6456-L6457)

```diff
-       generateMipMapsFramebuffer(VV) {
-         VV.isMulti || !VV.texture?.generateMipMaps || VV.isCube || this.generateMipmaps(VV.texture)
+       constructor(ii, ui, Ui) {
+         var ei;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Jv, this._sessionHasBeenIdleTooLong = (ii, ui) => !(!VU(ii) || ! … [truncated]
+         if ("always" === ii.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = ii.config, this._persistence = ii.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ui || Wl, this._w … [truncated]
+         const Ri = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * BU(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, wv.createLogger("session_idle_timeout_seconds"), 1800), ii.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Ri + "_window_id", this._primary_window_exists_storage_key = "ph_" + Ri + "_primary_window_exists", this._canUseSessionStorage()) {
+           const ii = gl._parse(this._window_id_storage_key),
+             ui = gl._parse(this._primary_window_exists_storage_key);
+           ii && !ui ? this._windowId = ii : gl._remove(this._window_id_storage_key), gl._set(this._primary_window_exists_storage_key, !0)
+         }(null === (ei = this._config.bootstrap) || void 0 === ei ? void 0 : ei.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6459-L6464` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5706-L5709) · [Before (L6459-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6459-L6464)

```diff
-       resolveFramebuffer(VV) {
-         const GV = VV,
-           FV = this._gl;
-         if (!GV._MSAAFramebuffer || GV.isMulti) return;
-         let kV = GV.resolveMSAAColors ? FV.COLOR_BUFFER_BIT : 0;
-         kV |= GV._generateDepthBuffer && GV.resolveMSAADepth ? FV.DEPTH_BUFFER_BIT : 0, kV |= GV._generateStencilBuffer && GV.resolveMSAAStencil ? FV.STENCIL_BUFFER_BIT : 0, FV.bindFramebuffer(FV.READ_FRAMEBUFFER, GV._MSAAFramebuffer), FV.bindFramebuffer(FV.DRAW_FRAMEBUFFER, GV._ … [truncated]
+       _useCrossTabRefreshHardening() {
+         var ii;
+         const ui = null === (ii = this._config) || void 0 === ii ? void 0 : ii.persistence_save_debounce_ms;
+         return VU(ui) && ui > 0
```

#### 293. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6466-L6467` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5711-L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5711-L5712) · [Before (L6466-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6466-L6467)

```diff
-       flushFramebuffer() {
-         this._gl.flush()
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(iu) : (this._persistence.flush(), this._persistence.load())
```

#### 294. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6469-L6470` → after: `L5714-L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5714-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5714-L5721) · [Before (L6469-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6469-L6470)

```diff
-       restoreDefaultFramebuffer() {
-         this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
+       _flushPendingActivityTimestamp() {
+         var ii;
+         if (kU(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, ui, Ui] = this._getSessionId();
+         ui === this._sessionId && Ui === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [iu]: [this._sessionActivityTimestamp, null !== (ii = this._sessionId) && void 0 !== ii ? ii : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 295. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6472-L6473` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5723-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5723-L5725) · [Before (L6472-L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6472-L6473)

```diff
-       _resetVertexBufferBinding() {
-         this.bindArrayBuffer(null), this._cachedVertexBuffers = null
+       _freshestActivityTimestamp() {
+         const [ii] = this._getSessionId(), ui = VU(ii) ? ii : 0, Ui = VU(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(ui, Ui)
```

#### 296. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6475-L6476` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5727-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5727-L5728) · [Before (L6475-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6475-L6476)

```diff
-       createVertexBuffer(VV, GV, FV) {
-         return this._createVertexBuffer(VV, this._gl.STATIC_DRAW)
+       _isSessionIdleAfterCrossTabRefresh(ii) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ii, this._freshestActivityTimestamp())
```

#### 297. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6478-L6482` → after: `L5730-L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5730-L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5730-L5732) · [Before (L6478-L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6478-L6482)

```diff
-       _createVertexBuffer(VV, GV) {
-         const FV = this._gl.createBuffer();
-         if (!FV) throw new Error("Unable to create vertex buffer");
-         const kV = new MV.e(FV);
-         return this.bindArrayBuffer(kV), "number" !== typeof VV ? VV instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(VV), GV), kV.capacity = 4 * VV.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, VV, GV), kV.capacity = VV.byteLength) : (this. … [truncated]
+       _getSessionId() {
+         const ii = this._persistence.props[iu];
+         return OU(ii) && 2 === ii.length && ii.push(ii[0]), ii || [0, null, 0]
```

#### 298. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6484-L6485` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5734-L5735) · [Before (L6484-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6484-L6485)

```diff
-       createDynamicVertexBuffer(VV, GV) {
-         return this._createVertexBuffer(VV, this._gl.DYNAMIC_DRAW)
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 299. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6487-L6488` → after: `L5737-L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5737-L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5737-L5768) · [Before (L6487-L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6487-L6488)

```diff
-       _resetIndexBufferBinding() {
-         this.bindIndexBuffer(null), this._cachedIndexBuffer = null
+       setBootstrapSessionId(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Ui = function(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const Ui = (ii => {
+               const ui = ii.replace(/-/g, "");
+               if (32 !== ui.length) throw new Error("Not a valid UUID");
+               if ("7" !== ui[12]) throw new Error("Not a UUIDv7");
+               return parseInt(ui.substring(0, 12), 16)
+             })(ii);
+             return Ui > ui + 6e4 ? void wv.error("Bootstrap sessionID cannot be in the future") : Ui
+           } catch (ii) {
+             return void wv.error("Invalid sessionID in bootstrap", ii)
+           }
+         }(ii);
+ ... (16 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6490-L6496` → after: `L5770-L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5770-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5770-L5839) · [Before (L6490-L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6490-L6496)

```diff
-       createIndexBuffer(VV, GV, FV) {
-         const kV = this._gl.createBuffer(),
-           iV = new MV.e(kV);
-         if (!kV) throw new Error("Unable to create index buffer");
-         this.bindIndexBuffer(iV);
-         const lV = this._normalizeIndexData(VV);
-         return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, lV, GV ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), iV.references = 1, iV.is32Bits = 4 === lV.BYTES_PER_ELEMENT, iV
+       checkAndGetSessionAndWindowId() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const ei = ui || (new Date).getTime(),
+           Ri = this._sessionId;
+         if (Ui) this._lastCookieSyncTimestamp = ei;
+         else if (kU(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > ei || ei - this._lastCookieSyncTimestamp >= 1e3) {
+           var Wi, mi;
+           null === (Wi = (mi = this._persistence).syncCookieProperties) || void 0 === Wi || Wi.call(mi), this._lastCookieSyncTimestamp = ei
+         }
+         let [, li, Gi] = this._getSessionId();
+         const Ii = !hU(Ri) && li !== Ri,
+           vi = this._freshestActivityTimestamp();
+         let Si = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6498-L6546` → after: `L5841-L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5841-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5841-L5860) · [Before (L6498-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6498-L6546)

```diff
-       _normalizeIndexData(VV) {
-         if (2 === VV.BYTES_PER_ELEMENT) return VV;
-         if (this._caps.uintIndices) {
-           if (VV instanceof Uint32Array) return VV;
-           for (let GV = 0; GV < VV.length; GV++)
-             if (VV[GV] >= 65535) return new Uint32Array(VV);
-           return new Uint16Array(VV)
-         }
-         return new Uint16Array(VV)
-       }
-       bindArrayBuffer(VV) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(VV, this._gl.ARRAY_BUFFER)
-       }
-       bindUniformBlock(VV, GV, FV) {
-         const kV = VV.program,
-           iV = this._gl.getUniformBlockIndex(kV, GV);
- ... (33 more removed lines; see GitHub link above)
+     };
+     const Lv = function(ii, ui) {
+       if (!ii) return !1;
+       const Ui = ii.userAgent;
+       if (Ui && wU(Ui, ui)) return !0;
+       try {
+         const Ui = null == ii ? void 0 : ii.userAgentData;
+         if ((null == Ui ? void 0 : Ui.brands) && Ui.brands.some((ii => wU(null == ii ? void 0 : ii.brand, ui)))) return !0
+       } catch (ii) {}
+       return !!ii.webdriver
+     };
+ 
+     function Cv() {
+       return (Cv = MU((function*() {
+         const ii = null == iU ? void 0 : iU.userAgentData;
+         if (null == ii ? void 0 : ii.getHighEntropyValues) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6548-L6566` → after: `L5862-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5862-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5862-L5879) · [Before (L6548-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6548-L6566)

```diff
-       }
-       recordVertexArrayObject(VV, GV, FV, kV) {
-         const iV = this._gl.createVertexArray();
-         if (!iV) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(iV), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(VV, FV, kV), this.bindIndexBuffer(GV), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), iV
-       }
-       bindVertexArrayObject(VV, GV) {
-         this._cachedVertexArrayObject !== VV && (this._cachedVertexArrayObject = VV, this._gl.bindVertexArray(VV), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != GV && GV.is32Bits, this._mustWipeVertexAttributes = !0)
-       }
-       bindBuffersDirectly(VV, GV, FV, kV, iV) {
-         if (this._cachedVertexBuffers !== VV || this._cachedEffectForVertexBuffers !== iV) {
-           this._cachedVertexBuffers = VV, this._cachedEffectForVertexBuffers = iV;
-           const GV = iV.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let lV = 0;
-           for (let fV = 0; fV < GV; fV++)
- ... (3 more removed lines; see GitHub link above)
+       }))).apply(this, arguments)
+     }
+ 
+     function iS(ii, ui) {
+       let Ui = `$survey_${ui}/${ii.id}`;
+       return ii.current_iteration && ii.current_iteration > 0 && (Ui = `$survey_${ui}/${ii.id}/${ii.current_iteration}`), Ui
+     }
+ 
+     function uS(ii) {
+       var ui;
+       return !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.events) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length)
+     }
+     const US = (ii, ui) => {
+         if (!(ii => {
+             try {
+               new RegExp(ii)
+ ... (2 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6569-L6572` → after: `L5888-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5888-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5888-L5930) · [Before (L6569-L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6569-L6572)

```diff
-         this._bindIndexBufferWithCache(GV)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       },
+       eS = ii => ii.toLowerCase(),
+       RS = {
+         exact: (ii, ui) => ui.some((ui => ii.some((ii => ui === ii)))),
+         is_not: (ii, ui) => ui.every((ui => ii.every((ii => ui !== ii)))),
+         regex: (ii, ui) => ui.some((ui => ii.some((ii => US(ui, ii))))),
+         not_regex: (ii, ui) => ui.every((ui => ii.every((ii => !US(ui, ii))))),
+         icontains: (ii, ui) => ui.map(eS).some((ui => ii.map(eS).some((ii => ui.includes(ii))))),
+         not_icontains: (ii, ui) => ui.map(eS).every((ui => ii.map(eS).every((ii => !ui.includes(ii))))),
+         gt: (ii, ui) => ui.some((ui => {
+           const Ui = parseFloat(ui);
+           return !isNaN(Ui) && ii.some((ii => Ui > parseFloat(ii)))
+         })),
+         lt: (ii, ui) => ui.some((ui => {
+           const Ui = parseFloat(ui);
+           return !isNaN(Ui) && ii.some((ii => Ui < parseFloat(ii)))
+ ... (27 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6574-L6575` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5932-L5934) · [Before (L6574-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6574-L6575)

```diff
-       bindBuffers(VV, GV, FV, kV) {
-         this._cachedVertexBuffers === VV && this._cachedEffectForVertexBuffers === FV || (this._cachedVertexBuffers = VV, this._cachedEffectForVertexBuffers = FV, this._bindVertexBuffersAttributes(VV, FV, kV)), this._bindIndexBufferWithCache(GV)
+       get apiHost() {
+         const ii = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === ii ? "https://us.i.posthog.com" : ii
```

#### 305. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6577-L6585` → after: `L5936-L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5936-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5936-L5938) · [Before (L6577-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6577-L6585)

```diff
-       unbindInstanceAttributes() {
-         let VV;
-         for (let GV = 0, FV = this._currentInstanceLocations.length; GV < FV; GV++) {
-           const FV = this._currentInstanceBuffers[GV];
-           VV != FV && FV.references && (VV = FV, this.bindArrayBuffer(FV));
-           const kV = this._currentInstanceLocations[GV];
-           this._gl.vertexAttribDivisor(kV, 0)
-         }
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
+       get flagsApiHost() {
+         const ii = this.instance.config.flags_api_host;
+         return ii ? ii.trim().replace(/\/$/, "") : this.apiHost
```

#### 306. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6587-L6588` → after: `L5940-L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5940-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5940-L5943) · [Before (L6587-L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6587-L6588)

```diff
-       releaseVertexArrayObject(VV) {
-         this._gl.deleteVertexArray(VV)
+       get uiHost() {
+         var ii;
+         let ui = null === (ii = this.instance.config.ui_host) || void 0 === ii ? void 0 : ii.replace(/\/$/, "");
+         return ui || (ui = this.apiHost.replace(`.${GS}`, ".posthog.com")), "https://app.posthog.com" === ui ? "https://us.posthog.com" : ui
```

#### 307. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6590-L6591` → after: `L5945-L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5945-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5945-L5946) · [Before (L6590-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6590-L6591)

```diff
-       _releaseBuffer(VV) {
-         return VV.references--, 0 === VV.references && (this._deleteBuffer(VV), !0)
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : lS), this._regionCache[this.apiHost]
```

#### 308. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6593-L6594` → after: `L5948-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5948-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5948-L5951) · [Before (L6593-L6594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6593-L6594)

```diff
-       _deleteBuffer(VV) {
-         this._gl.deleteBuffer(VV.underlyingResource)
+       _staticAssetHostOverride(ii) {
+         if (!IS.test(ii)) return;
+         const ui = this.instance.config.asset_host;
+         return "string" == typeof ui && ui.trim().replace(/\/$/, "") || void 0
```

#### 309. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6596-L6602` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5953-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5953-L5955) · [Before (L6596-L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6596-L6602)

```diff
-       updateAndBindInstancesBuffer(VV, GV, FV) {
-         if (this.bindArrayBuffer(VV), GV && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, GV), void 0 !== FV[0].index) this.bindInstancesBuffer(VV, FV, !0);
-         else
-           for (let kV = 0; kV < 4; kV++) {
-             const GV = FV[kV];
-             this._vertexAttribArraysEnabled[GV] || (this._gl.enableVertexAttribArray(GV), this._vertexAttribArraysEnabled[GV] = !0), this._vertexAttribPointer(VV, GV, 4, this._gl.FLOAT, !1, 64, 16 * kV), this._gl.vertexAttribDivisor(GV, 1), this._currentInstanceLocations.push(GV) … [truncated]
-           }
+       _urlKey(ii) {
+         const ui = oG(ii);
+         return ui ? ui.protocol + "//" + ui.host + ui.pathname : void 0
```

#### 310. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6604-L6610` → after: `L5957-L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5957-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5957-L5975) · [Before (L6604-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6604-L6610)

```diff
-       bindInstancesBuffer(VV, GV) {
-         let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(VV);
-         let kV = 0;
-         if (FV)
-           for (let iV = 0; iV < GV.length; iV++) {
-             kV += 4 * GV[iV].attributeSize
+       _prepareEndpoint(ii, ui, Ui) {
+         if ("ui" === ii) return Ui;
+         let ei = Ui;
+         const Ri = this.instance.config.rewriteRequestPath;
+         if (Ri) {
+           var Wi;
+           const ii = (null === (Wi = oG(Ui)) || void 0 === Wi ? void 0 : Wi.href) || Ui;
+           ei = Ri(new URL(ii)).toString()
+         }
+         if (Ri && "api" === ii && vS.some((ii => 0 === ui.indexOf(ii)))) {
+           const ii = this._urlKey(ei);
+           if (ii) {
+             const ui = this.apiHost;
+             let Ui = this._ingestionEndpoints;
+             (null == Ui ? void 0 : Ui.apiHost) === ui && Ui.rewriteRequestPath === Ri || (Ui = {
+               apiHost: ui,
+ ... (3 more added lines; see GitHub link above)
```

#### 311. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6718-L6720` → after: `L5980-L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5980-L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5980-L5999) · [Before (L6718-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6718-L6720)

```diff
-       createPipelineContext(VV) {
-         if (this._gl) {
-           (0, iV.E)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+       isIngestionEndpoint(ii) {
+         const ui = this._ingestionEndpoints,
+           Ui = this._urlKey(ii);
+         return (null == ui ? void 0 : ui.apiHost) === this.apiHost && ui.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Ui && ui.urls.has(Ui)
+       }
+       endpointFor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (ui && (ui = "/" === ui[0] ? ui : `/${ui}`), "ui" === ii) return this._prepareEndpoint(ii, ui, this.uiHost + ui);
+         if ("flags" === ii) return this._prepareEndpoint(ii, ui, this.flagsApiHost + ui);
+         if ("assets" === ii) {
+           const Ui = this._staticAssetHostOverride(ui);
+           if (Ui) return this._prepareEndpoint(ii, ui, `${Ui}${ui}`)
+         }
+         if (this.region === lS) return this._prepareEndpoint(ii, ui, this.apiHost + ui);
+         const Ui = GS + ui;
+         switch (ii) {
+ ... (4 more added lines; see GitHub link above)
```

#### 312. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6738-L6754` → after: `L6002-L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6002-L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6002-L6008) · [Before (L6738-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6738-L6754)

```diff
-       _isRenderingStateCompiled(VV) {
-         return !this._isDisposed && (0, iV.k)(VV, this._gl, this.validateShaderPrograms)
-       }
-       _executeWhenRenderingStateIsCompiled(VV, GV) {
-         (0, iV.e)(VV, GV)
-       }
-       getUniforms(VV, GV) {
-         const FV = new Array,
-           kV = VV;
-         for (let iV = 0; iV < GV.length; iV++) FV.push(this._gl.getUniformLocation(kV.program, GV[iV]));
-         return FV
-       }
-       getAttributes(VV, GV) {
-         const FV = [],
-           kV = VV;
-         for (let lV = 0; lV < GV.length; lV++) try {
- ... (1 more removed lines; see GitHub link above)
+     };
+     const PS = om("[Surveys]"),
+       DS = ii => {
+         try {
+           const ui = (ii => ((ii, ui) => `seenSurvey_${function(ii){return ii.current_iteration&&ii.current_iteration>0?`${ii.id}_${ii.current_iteration}`:ii.id}(ui)}`)(0, ii))(ii);
+           if (localStorage.getItem(ui)) return;
+           localStorage.setItem(ui, "true")
```

#### 313. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6756` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6010) · [Before (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6756)

```diff
-           FV.push(-1)
+           PS.error("Failed to persist survey seen state", ii)
```

#### 314. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6758-L6839` → after: `L6012-L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6012-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6012-L6026) · [Before (L6758-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6758-L6839)

```diff
-         return FV
-       }
-       enableEffect(VV) {
-         (VV = null !== VV && (0, fV.c)(VV) ? VV.effect : VV) && VV !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(VV), this._currentEffect = VV, VV.onBind && VV.onBind(VV), VV._onBindObservable && VV._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(VV, GV) {
-         return !!VV && (this._gl.uniform1i(VV, GV), !0)
-       }
-       setInt2(VV, GV, FV) {
-         return !!VV && (this._gl.uniform2i(VV, GV, FV), !0)
-       }
-       setInt3(VV, GV, FV, kV) {
-         return !!VV && (this._gl.uniform3i(VV, GV, FV, kV), !0)
-       }
-       setInt4(VV, GV, FV, kV, iV) {
-         return !!VV && (this._gl.uniform4i(VV, GV, FV, kV, iV), !0)
- ... (66 more removed lines; see GitHub link above)
+       },
+       ZS = [OI, TI, tI],
+       XS = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: nI
+       },
+       QS = om("[PostHog ExternalIntegrations]"),
+       zS = {
+         intercom: "intercom-integration",
+         crispChat: "crisp-chat-integration"
+       };
+     var YS = class {
+       constructor(ii) {
+         this._instance = ii
```

#### 315. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6841-L6842` → after: `L6028-L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6028-L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6028-L6033) · [Before (L6841-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6841-L6842)

```diff
-       setFloat4(VV, GV, FV, kV, iV) {
-         return !!VV && (this._gl.uniform4f(VV, GV, FV, kV, iV), !0)
+       _loadScript(ii, ui) {
+         var Ui, ei;
+         null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, ii, (ii => {
+           if (ii) return QS.error("failed to load script", ii);
+           ui()
+         }))
```

#### 316. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6844-L6848` → after: `L6035-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6035-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6035-L6042) · [Before (L6844-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6844-L6848)

```diff
-       _applyColorWriteState() {
-         if (this._colorWriteChanged) {
-           this._colorWriteChanged = !1;
-           const VV = this._colorWrite;
-           this._gl.colorMask(VV, VV, VV, VV)
+       startIfEnabledOrStop() {
+         var ii;
+         for (const [Ri, Wi] of Object.entries(null !== (ii = this._instance.config.integrations) && void 0 !== ii ? ii : {})) {
+           var ui, Ui, ei;
+           Wi && !(null === (ui = IU.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.integrations) || void 0 === ui ? void 0 : ui[Ri]) && this._loadScript(zS[Ri], (() => {
+             var ii;
+             null === (ii = IU.__PosthogExtensions__) || void 0 === ii || null === (ii = ii.integrations) || void 0 === ii || null === (ii = ii[Ri]) || void 0 === ii || ii.start(this._instance)
+           })), !Wi && (null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (Ui = Ui.integrations) || void 0 === Ui ? void 0 : Ui[Ri]) && (null === (ei = IU.__PosthogExtensions__) || void 0 === ei || null === (ei = ei.integrations) || void 0 === ei || null === (e … [truncated]
```

#### 317. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6851-L6897` → after: `L6045-L6052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6045-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6045-L6052) · [Before (L6851-L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6851-L6897)

```diff
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
-       }
-       wipeCaches(VV) {
-         this.preventCacheWipeBetweenFrames && !VV || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), VV && (this._currentProgram = null, this.resetTexture … [truncated]
-       }
-       _getSamplingParameters(VV, GV) {
-         const FV = this._gl;
-         let kV = FV.NEAREST,
-           iV = FV.NEAREST,
-           lV = !1;
-         switch (VV) {
-           case 11:
-             kV = FV.LINEAR, iV = GV ? FV.LINEAR_MIPMAP_NEAREST : FV.LINEAR;
-             break;
-           case 3:
- ... (31 more removed lines; see GitHub link above)
+     };
+     const dS = "autocapture",
+       sS = "featureFlags",
+       OS = "logs",
+       tS = "surveys";
+     var TS = class {
+         constructor(ii) {
+           this._instance = ii
```

#### 318. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6899-L6902` → after: `L6054-L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6054-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6054-L6063) · [Before (L6899-L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6899-L6902)

```diff
-         return {
-           min: iV,
-           mag: kV,
-           hasMipMaps: lV
+         initialize() {}
+         get(ii) {
+           const ui = this._instance.persistence;
+           if ("string" == typeof ii) return null == ui ? void 0 : ui.get_property(ii);
+           const Ui = {};
+           for (const ei of ii) {
+             const ii = null == ui ? void 0 : ui.get_property(ei);
+             hU(ii) || (Ui[ei] = ii)
+           }
+           return Ui
```

#### 319. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6904-L6949` → after: `L6065-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6065-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6065-L6069) · [Before (L6904-L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6904-L6949)

```diff
-       }
-       _createTexture() {
-         const VV = this._gl.createTexture();
-         if (!VV) throw new Error("Unable to create texture");
-         return VV
-       }
-       _createHardwareTexture() {
-         return new jV.e(this._createTexture(), this._gl)
-       }
-       _createInternalTexture(VV, GV) {
-         let FV, kV, iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           lV = !1,
-           fV = 0,
-           yV = 3,
-           IV = 5,
-           dV = !1,
- ... (30 more removed lines; see GitHub link above)
+         set(ii, ui) {
+           var Ui;
+           null === (Ui = this._instance.persistence) || void 0 === Ui || Ui.register("string" == typeof ii ? {
+             [ii]: ui
+           } : ii)
```

#### 320. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6951-L7088` → after: `L6071-L6073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6071-L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6071-L6073) · [Before (L6951-L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L6951-L7088)

```diff
-         return oV
-       }
-       _getUseSRGBBuffer(VV, GV) {
-         return VV && this._caps.supportSRGBBuffers && (this.SFV > 1 || GV)
-       }
-       createTexture(VV, GV, FV, kV) {
-         var iV = this;
-         let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           KV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           yV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           IV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           dV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           XV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           MV = arguments.length > 11 ? arguments[11] : void 0,
-           LV = arguments.length > 12 ? arguments[12] : void 0,
- ... (122 more removed lines; see GitHub link above)
+         remove(ii) {
+           var ui;
+           null === (ui = this._instance.persistence) || void 0 === ui || ui.unregister(ii)
```

#### 321. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7090-L7256` → after: `L6075-L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6075-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6075-L6096) · [Before (L7090-L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7090-L7256)

```diff
-         if (VV.generateMipMaps) {
-           const lV = VV._hardwareTexture;
-           lV.memoryAllocated || (KV.texStorage2D(VV.isCube ? KV.TEXTURE_CUBE_MAP : KV.TEXTURE_2D, Math.floor(Math.log2(Math.max(FV, kV))) + 1, GV, VV.width, VV.height), lV.memoryAllocated = !0), this._gl.compressedTexSubImage2D(yV, fV, 0, 0, FV, kV, GV, iV)
-         } else this._gl.compressedTexImage2D(yV, fV, GV, FV, kV, 0, iV)
-       }
-       _uploadDataToTextureDirectly(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           iV = arguments.length > 4 ? arguments[4] : void 0,
-           lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const fV = this._gl,
-           KV = this._getWebGLTextureType(VV.type),
-           yV = this._getInternalFormat(VV.format),
-           IV = void 0 === iV ? this._getRGBABufferInternalSizedFormat(VV.type, VV.format, VV._useSRGBBuffer) : this._getInternalFormat(iV, VV._useSRGBBuffer);
-         this._unpackFlipY(VV.invertY);
-         let dV = fV.TEXTURE_2D;
- ... (151 more removed lines; see GitHub link above)
+       },
+       qS = class {
+         constructor(ii) {
+           this.instance = ii, this._logger = cm, this.kv = new TS(ii), this.onEvent = ii => HI(this.instance._addCaptureHook(((ui, Ui) => {
+             if (Ui) try {
+               ii({
+                 event: ui,
+                 properties: Ui.properties
+               })
+             } catch (ii) {
+               this._logger.error("Browser extension event listener failed", ii)
+             }
+           }))), this.onRemoteConfig = ii => {
+             const ui = ui => {
+                 try {
+                   ii(ui)
+ ... (6 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7260-L7270` → after: `L6099-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6099-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6099-L6100) · [Before (L7260-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7260-L7270)

```diff
-         return !0
-       }
-       setTextureArray(VV, GV, FV, kV) {
-         if (void 0 !== VV && GV) {
-           this._textureUnits && this._textureUnits.length === FV.length || (this._textureUnits = new Int32Array(FV.length));
-           for (let GV = 0; GV < FV.length; GV++) {
-             const kV = FV[GV].getInternalTexture();
-             kV ? (this._textureUnits[GV] = VV + GV, kV._associatedChannel = VV + GV) : this._textureUnits[GV] = -1
-           }
-           this._gl.uniform1iv(GV, this._textureUnits);
-           for (let VV = 0; VV < FV.length; VV++) this._setTexture(this._textureUnits[VV], FV[VV], !0)
+         get logger() {
+           return this._logger
```

#### 323. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7272-L7346` → after: `L6102-L6103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6102-L6103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6102-L6103) · [Before (L7272-L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7272-L7346)

```diff
-       }
-       _setAnisotropicLevel(VV, GV, FV) {
-         const kV = this._caps.textureAnisotropicFilterExtension;
-         11 !== GV.samplingMode && 3 !== GV.samplingMode && 2 !== GV.samplingMode && (FV = 1), kV && GV._cachedAnisotropicFilteringLevel !== FV && (this._setTextureParameterFloat(VV, kV.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(FV, this._caps.maxAnisotropy), GV), GV._cachedAnisotropicF … [truncated]
-       }
-       _setTextureParameterFloat(VV, GV, FV, kV) {
-         this._bindTextureDirectly(VV, kV, !0, !0), this._gl.texParameterf(VV, GV, FV)
-       }
-       _setTextureParameterInteger(VV, GV, FV, kV) {
-         kV && this._bindTextureDirectly(VV, kV, !0, !0), this._gl.texParameteri(VV, GV, FV)
-       }
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let VV = 0; VV < this._caps.maxVertexAttribs; VV++) this.disableAttributeByIndex(VV)
-         } else
- ... (59 more removed lines; see GitHub link above)
+         get distinctId() {
+           return this.instance.get_distinct_id()
```

#### 324. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7348-L7428` → after: `L6105-L6107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6105-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6105-L6107) · [Before (L7348-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7348-L7428)

```diff
-         switch (VV) {
-           case 3:
-             return this._gl.BYTE;
-           case 0:
-             return this._gl.UNSIGNED_BYTE;
-           case 4:
-             return this._gl.SHORT;
-           case 5:
-             return this._gl.UNSIGNED_SHORT;
-           case 6:
-             return this._gl.INT;
-           case 7:
-             return this._gl.UNSIGNED_INT;
-           case 1:
-             return this._gl.FLOAT;
-           case 2:
- ... (65 more removed lines; see GitHub link above)
+         get anonymousId() {
+           var ii;
+           return null !== (ii = this.instance.get_property("$device_id")) && void 0 !== ii ? ii : this.distinctId
```

#### 325. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7430-L7445` → after: `L6109-L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6109-L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6109-L6111) · [Before (L7430-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7430-L7445)

```diff
-         return FV
-       }
-       _getRGBABufferInternalSizedFormat(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== GV) switch (GV) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return FV ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
-           }
-           return this._gl.RGBA
+         get deviceId() {
+           const ii = this.instance.get_property(qi);
+           return "string" == typeof ii ? ii : void 0
```

#### 326. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7447-L7465` → after: `L6113-L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6113-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6113-L6134) · [Before (L7447-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7447-L7465)

```diff
-         switch (VV) {
-           case 3:
-             switch (GV) {
-               case 6:
-                 return this._gl.R8_SNORM;
-               case 7:
-                 return this._gl.RG8_SNORM;
-               case 4:
-                 return this._gl.RGB8_SNORM;
-               case 8:
-                 return this._gl.R8I;
-               case 9:
-                 return this._gl.RG8I;
-               case 10:
-                 return this._gl.RGB8I;
-               case 11:
- ... (3 more removed lines; see GitHub link above)
+         get library() {
+           return {
+             name: Wi.LIB_NAME,
+             version: Wi.LIB_VERSION
+           }
+         }
+         get initialPersonProperties() {
+           var ii, ui;
+           return null !== (ii = null === (ui = this.instance.persistence) || void 0 === ui ? void 0 : ui.get_initial_props()) && void 0 !== ii ? ii : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var ii, ui, Ui, ei, Ri;
+ ... (6 more added lines; see GitHub link above)
```

#### 327. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7467-L7592` → after: `L6136-L6141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6136-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6136-L6141) · [Before (L7467-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7467-L7592)

```diff
-           case 0:
-             switch (GV) {
-               case 6:
-                 return this._gl.R8;
-               case 7:
-                 return this._gl.RG8;
-               case 4:
-                 return FV ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
-               case 5:
-                 return FV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
-               case 8:
-                 return this._gl.R8UI;
-               case 9:
-                 return this._gl.RG8UI;
-               case 10:
-                 return this._gl.RGB8UI;
- ... (110 more removed lines; see GitHub link above)
+           } catch (ii) {
+             return {
+               sessionId: "",
+               windowId: "",
+               sessionStartTimestamp: 0,
+               lastActivityTimestamp: 0
```

#### 328. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7595-L7622` → after: `L6145-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6145-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6145-L6146) · [Before (L7595-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7595-L7622)

```diff
-         return FV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
-       }
-       readPixels(VV, GV, FV, kV) {
-         let iV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           lV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           fV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const yV = iV ? 4 : 3,
-           IV = iV ? this._gl.RGBA : this._gl.RGB,
-           dV = FV * kV * yV;
-         if (fV) {
-           if (fV.length < dV) return KV.e.Error(`Data buffer is too small to store the read pixels (${fV.length} should be more than ${dV})`), Promise.resolve(fV)
-         } else fV = new Uint8Array(dV);
-         return lV && this.flushFramebuffer(), this._gl.readPixels(VV, GV, FV, kV, IV, this._gl.UNSIGNED_BYTE, fV), Promise.resolve(fV)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
- ... (12 more removed lines; see GitHub link above)
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
```

#### 329. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7624-L7636` → after: `L6148-L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6148-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6148-L6149) · [Before (L7624-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7624-L7636)

```diff
-         return this._IsSupported
-       }
-       static get HasMajorPerformanceCaveat() {
-         if (null === this._HasMajorPerformanceCaveat) try {
-           const VV = lV.e._CreateCanvas(1, 1),
-             GV = VV.getContext("webgl", {
-               failIfMajorPerformanceCaveat: !0
-             }) || VV.getContext("experimental-webgl", {
-               failIfMajorPerformanceCaveat: !0
-             });
-           this._HasMajorPerformanceCaveat = !GV
-         } catch (VV) {
-           this._HasMajorPerformanceCaveat = !1
+         get canCapture() {
+           return tU(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
```

#### 330. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7638-L7876` → after: `L6151-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6151-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6151-L6168) · [Before (L7638-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7638-L7876)

```diff
-         return this._HasMajorPerformanceCaveat
-       }
-     }
-     OV._TempClearColorUint32 = new Uint32Array(4), OV._TempClearColorInt32 = new Int32Array(4), OV._TempClearColorFloat32 = new Float32Array(4), OV.ExceptionList = [{
-       key: "Chrome/63.0",
-       capture: "63\\.0\\.3239\\.(\\d+)",
-       captureConstraint: 108,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/58",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/59",
-       capture: null,
- ... (223 more removed lines; see GitHub link above)
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(ii) {
+           let ui;
+           switch (ii) {
+             case sS:
+             case "featureFlagsCommon":
+               ui = this.instance.featureFlags;
+               break;
+             case OS:
+               ui = this.instance.logs;
+               break;
+             case tS:
+               ui = this.instance.surveys;
+               break;
+ ... (2 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7878-L7879` → after: `L6170-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6170-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6170-L6440) · [Before (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7878-L7879)

```diff
-           transferTexturesToEffect(VV, GV) {
-             return this
+           return ui
+         }
+         capture(ii, ui, Ui) {
+           Ui ? this.instance.capture(ii, ui, {
+             timestamp: Ui.timestamp,
+             uuid: Ui.uuid,
+             $set: Ui.set,
+             $set_once: Ui.setOnce
+           }) : this.instance.capture(ii, ui)
+         }
+         registerDynamicEventProperties(ii) {
+           return HI(this.instance._registerExtensionEventProperties(ii))
+         }
+         sendRequest(ii) {
+           var ui = this;
+           return MU((function*(ii) {
+ ... (255 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7881-L7892` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6442-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6442-L6503) · [Before (L7881-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7881-L7892)

```diff
-           _bindLight(VV, GV, FV, kV) {
-             let iV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-             const lV = VV.toString();
-             let KV = !1;
-             if (this._uniformBuffer.bindToEffect(FV, "Light" + lV), this._renderId !== GV.getRenderId() || this._lastUseSpecular !== kV || !this._uniformBuffer.useUbo) {
-               this._renderId = GV.getRenderId(), this._lastUseSpecular = kV;
-               const VV = this.getScaledIntensity();
-               this.transferToEffect(FV, lV), this.diffuse.scaleToRef(VV, fV.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", fV.i.Color3[0], this.range, lV), kV && (this.specular.scaleToRef(VV, fV.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", fV. … [truncated]
-             }
-             if (this.transferTexturesToEffect(FV, lV), GV.shadowsEnabled && this.shadowEnabled && iV) {
-               const VV = this.getShadowGenerator(GV.activeCamera) ?? this.getShadowGenerator();
-               VV && (VV.bindShadowLight(lV, FV), KV = !0)
+           return this._init(ui, Ui, ei)
+         }
+         _init(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             Ui = arguments.length > 2 ? arguments[2] : void 0;
+           var ei, Ri, mi;
+           const li = gU(ii) ? ii.trim() : "";
+           if (!li) return cm.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var Gi;
+           if (this.__loaded) return li !== (null === (Gi = this.config) || void 0 === Gi ? void 0 : Gi.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = xS(ui.defaults), ui.debug = this._checkLocalStorageForDebug(ui.debug), this._originalUserConfig = ui, this._triggered_notifs = [], ui.person_profiles ? this._initialPersonProfilesConfig = ui.person_profiles : ui.process_person && (this. … [truncated]
+           const Ii = xS(ui.defaults),
+             vi = AS(ui),
+             Si = am({}, Ii, vi, {
+               name: Ui,
+               token: li
+ ... (46 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7915-L7929` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6506-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6506-L6545) · [Before (L7915-L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7915-L7929)

```diff
-           getShadowGenerators() {
-             return this._shadowGenerators
-           }
-           getAbsolutePosition() {
-             return lV.q.Zero()
-           }
-           canAffectMesh(VV) {
-             return !VV || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(VV)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(VV)) && ((0 === this.includeOnlyWithLayerMask … [truncated]
-           }
-           dispose(VV) {
-             let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (this._shadowGenerators) {
-               const VV = this._shadowGenerators.values();
-               for (let GV = VV.next(); !0 !== GV.done; GV = VV.next()) {
-                 GV.value.dispose()
+           if (Qi) this.register_once({
+             distinct_id: ru,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const ii = this.config.get_device_id(Wl());
+             this.register_once({
+               distinct_id: ii,
+               $device_id: ii
+             }, ""), this.persistence.set_property(su, au)
+           }
+           return pm(Lu, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), pm(Lu, "pageshow", (() => {
+             var ii;
+             this._isPageUnloading = !1, this._isShutdown || null === (ii = this._retryQueue) || void 0 === ii || ii.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7963-L7978` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6548-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6548-L6579) · [Before (L7963-L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7963-L7978)

```diff
-             return XV.b.AppendSerializedAnimations(this, VV), VV.ranges = this.serializeAnimationRanges(), VV.isEnabled = this.isEnabled(), VV
-           }
-           static GetConstructorFromName(VV, GV, FV) {
-             const kV = KV.d.Construct("Light_Type_" + VV, GV, FV);
-             return kV || null
-           }
-           static Parse(GV, FV) {
-             let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-             const iV = VV.GetConstructorFromName(GV.type, GV.name, FV);
-             if (!iV) return null;
-             const lV = XV.b.Parse(iV, GV, FV, kV);
-             if (GV.excludedMeshesIds && (lV._excludedMeshesIds = GV.excludedMeshesIds), GV.includedOnlyMeshesIds && (lV._includedOnlyMeshesIds = GV.includedOnlyMeshesIds), void 0 !== GV.parentId && (lV._waitingParentId = GV.parentId), void 0 !== GV.parentInstanceIndex && (lV._wai … [truncated]
-               for (let VV = 0; VV < GV.animations.length; VV++) {
-                 const FV = GV.animations[VV],
-                   kV = (0, IV.c)("BABYLON.Animation");
-                 kV && lV.animations.push(kV.Parse(FV))
+           }))) : this._extensions.push(ii)
+         }
+         _enrollFeatureFlags() {
+           var ui, Ui, ei, Ri = this;
+           const Wi = null !== (ui = null === (Ui = this.config.__extensionClasses) || void 0 === Ui ? void 0 : Ui.featureFlags) && void 0 !== ui ? ui : null === (ei = ii.__defaultExtensionClasses) || void 0 === ei ? void 0 : ei.featureFlags;
+           var mi, li, Gi;
+           if (Wi)
+             if (this.featureFlags && this.featureFlags instanceof Wi || (null === (mi = this._featureFlagsReloadingUnsubscribe) || void 0 === mi || mi.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Wi(this)), tU(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const ii = this.featureFlags;
+                 MU((function*() {
+                   try {
+                     yield ii.setup(Ri._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7980` → after: `L6581-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6581-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6581-L6614) · [Before (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7980)

```diff
-               KV.d.ParseAnimationRanges(lV, GV, FV)
+             } else null === (li = (Gi = this.featureFlags).initialize) || void 0 === li || li.call(Gi)
+         }
+         _initExtensions(ui) {
+           const Ui = performance.now(),
+             ei = sR(sR({}, ii.__defaultExtensionClasses), this.config.__extensionClasses),
+             Ri = [];
+           var Wi, mi, li, Gi, Ii, vi, Si, Pi;
+           ei.exceptions && this._extensions.push(this.exceptions = null !== (Wi = this.exceptions) && void 0 !== Wi ? Wi : new ei.exceptions(this)), ei.historyAutocapture && this._extensions.push(this.historyAutocapture = new ei.historyAutocapture(this)), ei.tracingHeaders && thi … [truncated]
+             this.scrollManager.startMeasuringScrollPosition()
+           })), ei.autocapture && this._enrollExtension(this.autocapture = new ei.autocapture(this), Ri), ei.surveys && this._enrollExtension(this.surveys = null !== (mi = this.surveys) && void 0 !== mi ? mi : new ei.surveys(this), Ri), ei.logs && this._enrollExtension(this.logs = … [truncated]
+             ii.initialize && Ri.push((() => {
+               var ui;
+               null === (ui = ii.initialize) || void 0 === ui || ui.call(ii)
+             }))
+           })), Ri.push((() => {
+             if (this._pendingRemoteConfig) {
+ ... (18 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7984-L8001` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6617-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6617-L6630) · [Before (L7984-L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L7984-L8001)

```diff
-           _onParsed(VV, GV) {}
-           _hookArrayForExcluded(VV) {
-             var GV = this;
-             const FV = VV.push;
-             VV.push = function() {
-               for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
-               const fV = FV.apply(VV, iV);
-               if (GV._clusteredContainer) return fV;
-               for (const VV of iV) VV._resyncLightSource(GV);
-               return fV
-             };
-             const kV = VV.splice;
-             VV.splice = (GV, FV) => {
-               const iV = kV.call(VV, GV, FV ?? VV.length);
-               if (this._clusteredContainer) return iV;
-               for (const VV of iV) VV._resyncLightSource(this);
- ... (2 more removed lines; see GitHub link above)
+           const Ui = Math.round(performance.now() - ui);
+           this.register_for_session({
+             [ju]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [nu]: Ui
+           }), this.config.__preview_deferred_init_extensions && cm.info(`PostHog extensions initialized (${Ui}ms)`)
+         }
+         _onRemoteConfig(ii) {
+           if (!uU || !uU.body) return cm.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(ii)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ii), this._lastRemoteConfig = ii, this.compression = void 0, ii.ok) {
+             var ui;
+             const Ui = ii.config;
+             Ui.supportedCompression && !this.config.disable_compression && (this.compression = ZU(Ui.supportedCompression, YI.GZipJS) ? YI.GZipJS : ZU(Ui.supportedCompression, YI.Base64) ? YI.Base64 : void 0), (null === (ui = Ui.analytics) || void 0 === ui ? void 0 : ui.endpoint) … [truncated]
```

#### 337. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8003-L8042` → after: `L6632-L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6632-L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6632-L6701) · [Before (L8003-L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8003-L8042)

```diff
-           _hookArrayForIncludedOnly(VV) {
-             var GV = this;
-             const FV = VV.push;
-             VV.push = function() {
-               for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
-               const fV = FV.apply(VV, iV);
-               return GV._resyncMeshes(), fV
-             };
-             const kV = VV.splice;
-             VV.splice = (GV, FV) => {
-               const iV = kV.call(VV, GV, FV ?? VV.length);
-               return this._resyncMeshes(), iV
-             }, this._resyncMeshes()
-           }
-           _resyncMeshes() {
-             if (!this._clusteredContainer)
- ... (24 more removed lines; see GitHub link above)
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Mu
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", ii), this._extensions.forEach((ui => {
+             var Ui;
+             return null === (Ui = ui.onRemoteConfig) || void 0 === Ui ? void 0 : Ui.call(ui, ii)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (ii) {
+             cm.critical("`loaded` function failed", ii)
+           }
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == UU ? void 0 : UU.hostname)) {
+             const ii = UU.hostname,
+               ui = this.config.internal_or_test_user_hostname;
+ ... (54 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8044-L8055` → after: `L6703-L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6703-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6703-L6727) · [Before (L8044-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8044-L8055)

```diff
-                 break;
-               case VV.LIGHTTYPEID_DIRECTIONALLIGHT:
-                 switch (kV) {
-                   case VV.INTENSITYMODE_ILLUMINANCE:
-                     GV = 1;
-                     break;
-                   case VV.INTENSITYMODE_LUMINANCE: {
-                     let VV = this.radius;
-                     VV = Math.max(VV, .001);
-                     GV = 2 * Math.PI * (1 - Math.cos(VV));
-                     break
-                   }
+               }))
+             };
+             Wi(Ui, this), Wi(ei, this), Wi(Ri, this)
+           } finally {
+             gS--
+           }
+         }
+         push(ui) {
+           if (gS > 0 && OU(ui) && gU(ui[0])) {
+             const Ui = ii.prototype[ui[0]];
+             tU(Ui) && Ui.apply(this, ui.slice(1))
+           } else this._execute_array([ui])
+         }
+         get _facebookClickIdChannel() {
+           return {
+             property: ji,
+ ... (9 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8057-L8060` → after: `L6729-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6729-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6729-L6733) · [Before (L8057-L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8057-L8060)

```diff
-                 break;
-               case VV.LIGHTTYPEID_HEMISPHERICLIGHT:
-               case VV.LIGHTTYPEID_RECT_AREALIGHT:
-                 GV = 1
+               })
+             },
+             unregister: () => {
+               var ii;
+               return null === (ii = this.persistence) || void 0 === ii ? void 0 : ii.unregister(ni)
```

#### 340. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8064-L8066` → after: `L6736-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6736-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6736-L6755) · [Before (L8064-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8064-L8066)

```diff
-           _reorderLightsInScene() {
-             const VV = this.IFV();
-             0 != this._renderPriority && (VV.requireLightSorting = !0), this.IFV().sortLightsByPriority()
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: Vi,
+             persistenceKey: Hi,
+             cookieName: "_fbp",
+             pattern: KS,
+             register: (ii, ui) => {
+               var Ui;
+               return null === (Ui = this.persistence) || void 0 === Ui ? void 0 : Ui.register({
+                 [Hi]: {
+                   value: ii,
+                   delivered: ui
+                 }
+               })
+             },
+ ... (4 more added lines; see GitHub link above)
```

#### 341. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8068-L8069` → after: `L6757-L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6757-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6757-L6926) · [Before (L8068-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8068-L8069)

```diff
-           areLightTexturesReady() {
-             return !0
+         }
+         _getPersistedMetaIdentifier(ii) {
+           var ui;
+           const Ui = null === (ui = this.persistence) || void 0 === ui ? void 0 : ui.get_property(ii.persistenceKey);
+           return gU(Ui) && ii.pattern.test(Ui) ? {
+             value: Ui,
+             delivered: !1
+           } : TU(Ui) && gU(Ui.value) && ii.pattern.test(Ui.value) ? {
+             value: Ui.value,
+             delivered: !0 === Ui.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(ii, ui, Ui) {
+           return ui === (null == Ui ? void 0 : Ui.value) ? {
+             value: ui,
+             pending: !Ui.delivered
+ ... (154 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8071-L8072` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6928-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6928-L6932) · [Before (L8071-L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8071-L8072)

```diff
-           _isReady() {
-             return !0
+           const Ti = sR(sR({}, Si.properties.$set), Si.$set);
+           if (qU(Ti) || this.setPersonPropertiesForFlags(Ti), !jU(this.config.before_send)) {
+             const ii = this._runBeforeSend(Si);
+             if (!ii) return;
+             Si = ii, Si.uuid = vR(Si.uuid, Wl)
```

#### 343. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8074-L8128` → after: `L6934-L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6934-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6934-L6967) · [Before (L8074-L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8074-L8128)

```diff
-         }, GV = new WeakMap, (() => {
-           const GV = "function" === typeof Symbol && Symbol.metadata ? Object.create(AV[Symbol.metadata] ?? null) : void 0;
-           FV = [(0, iV.i)()], MV = [(0, iV.i)()], LV = [(0, iV.B)()], jV = [(0, iV.B)()], RV = [(0, iV.B)()], eV = [(0, iV.B)()], gV = [(0, iV.B)()], YV = [(0, iV.B)()], wV = [(0, iV.b)("_reorderLightsInScene")], oV = [(0, iV.B)("shadowEnabled")], OV = [(0, iV.B)("excludeWithLaye … [truncated]
-             kind: "getter",
-             name: "range",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "range" in VV,
-               get: VV => VV.range
-             },
-             metadata: GV
-           }, null, TV), (0, kV.k)(VV, null, eV, {
-             kind: "getter",
-             name: "intensityMode",
-             static: !1,
- ... (39 more removed lines; see GitHub link above)
+           this.sessionRecording && !this._replayDebugPropertiesPaused && fS(ii) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
+           const qi = di.filter((ii => {
+             let {
+               channel: ui,
+               update: Ui
+             } = ii;
+             var ei, Ri, Wi;
+             const mi = null !== (ei = null === (Ri = Si.$set) || void 0 === Ri ? void 0 : Ri[ui.property]) && void 0 !== ei ? ei : TU(null === (Wi = Si.properties) || void 0 === Wi ? void 0 : Wi.$set) ? Si.properties.$set[ui.property] : void 0;
+             return (null == Ui ? void 0 : Ui.pending) && mi === Ui.value
+           }));
+           this._internalEventEmitter.emit("eventCaptured", Si);
+           const gi = null !== (ei = null == Ui ? void 0 : Ui._url) && void 0 !== ei ? ei : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+             ri = "recordings" === (null == Ui ? void 0 : Ui._batchKey) || /\/s\/(?:\?|$)/.test(gi),
+             ki = sR(sR(sR({
+               method: "POST",
+               url: gi,
+ ... (18 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8130-L8450` → after: `L6969-L6975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6969-L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6969-L6975) · [Before (L8130-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8130-L8450)

```diff
-             },
-             metadata: GV
-           }, cV, pV), (0, kV.k)(null, null, MV, {
-             kind: "field",
-             name: "specular",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "specular" in VV,
-               get: VV => VV.specular,
-               set: (VV, GV) => {
-                 VV.specular = GV
-               }
-             },
-             metadata: GV
-           }, aV, BV), (0, kV.k)(null, null, LV, {
- ... (305 more removed lines; see GitHub link above)
+             } : {});
+           if (!this.config.request_batching || Ui && !(null == Ui ? void 0 : Ui._batchKey) || (null == Ui ? void 0 : Ui.send_instantly)) {
+             var ni;
+             let ii;
+             !ki.transport && !ki.callback && qU(null !== (ni = this.config.request_headers) && void 0 !== ni ? ni : {}) && this._isPageUnloading && (ii = "sendBeacon"), this._send_retriable_request(ki, ii)
+           } else this._requestQueue.enqueue(ki);
+           return Si
```

#### 345. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8452-L8582` → after: `L6977-L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6977-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6977-L6978) · [Before (L8452-L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8452-L8582)

```diff
-         return this._cachedSize
-       }
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
-       }
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
-       }
-       updateSamplingMode(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(VV, this._texture, this._texture.generateMipMaps && GV)
-       }
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
-       }
-       dispose() {
- ... (115 more removed lines; see GitHub link above)
+         _addCaptureHook(ii) {
+           return this.on("eventCaptured", (ui => ii(ui.event, ui)))
```

#### 346. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8584-L8585` → after: `L6980-L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6980-L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6980-L6982) · [Before (L8584-L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8584-L8585)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+         getExtension(ii) {
+           var ui;
+           return null === (ui = this._browserClientAdapter) || void 0 === ui ? void 0 : ui.getExtension(ii)
```

#### 347. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8587-L8588` → after: `L6984-L6986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6984-L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6984-L6986) · [Before (L8587-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8587-L8588)

```diff
-         set lodGenerationOffset(VV) {
-           this._texture && (this._texture._lodGenerationOffset = VV)
+         _getBrowserClientAdapter() {
+           var ii;
+           return null !== (ii = this._browserClientAdapter) && void 0 !== ii ? ii : this._browserClientAdapter = new qS(this)
```

#### 348. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8590-L8591` → after: `L6988-L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6988-L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6988-L6995) · [Before (L8590-L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8590-L8591)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+         _registerExtensionEventProperties(ii) {
+           this._extensionEventPropertyProducers.push(ii);
+           let ui = !0;
+           return () => {
+             if (!ui) return;
+             ui = !1;
+             const Ui = this._extensionEventPropertyProducers.indexOf(ii); - 1 !== Ui && this._extensionEventPropertyProducers.splice(Ui, 1)
+           }
```

#### 349. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8593-L8594` → after: `L6997-L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6997-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6997-L7132) · [Before (L8593-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8593-L8594)

```diff
-         set lodGenerationScale(VV) {
-           this._texture && (this._texture._lodGenerationScale = VV)
+         _processCookieIdentityChange() {
+           let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var ui, Ui, ei;
+           return !!(null === (ui = this.persistence) || void 0 === ui ? void 0 : ui.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (ei = this.sessionPersistence) || void 0 === ei || … [truncated]
+         }
+         calculateEventProperties(ii, ui, Ui, ei, Wi) {
+           if (Ui = Ui || new Date, !this.persistence || !this.sessionPersistence) return ui;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const mi = Wi ? void 0 : this.persistence.remove_event_timer(ii);
+           let li = sR({}, ui);
+           if (li.token = this.config.token, li.$config_defaults = this.config.defaults, this._inCookielessMode() && (li[ku] = !0), "$snapshot" === ii) {
+             const ii = sR(sR({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return li.distinct_id = ii.distinct_id, (!gU(li.distinct_id) && !nU(li.distinct_id) || rU(li.distinct_id)) && cm.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), li
+           }
+           const Gi = function(ii, ui, Ui) {
+             let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+ ... (120 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8596-L8597` → after: `L7134-L7136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7134-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7134-L7136) · [Before (L8596-L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8596-L8597)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         register_once(ii, ui, Ui) {
+           var ei;
+           null === (ei = this.persistence) || void 0 === ei || ei.register_once(ii, ui, Ui)
```

#### 351. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8599-L8600` → after: `L7138-L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7138-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7138-L7140) · [Before (L8599-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8599-L8600)

```diff
-         set linearSpecularLOD(VV) {
-           this._texture && (this._texture._linearSpecularLOD = VV)
+         register_for_session(ii) {
+           var ui, Ui;
+           null === (ui = this.persistence) || void 0 === ui || ui.syncCookieProperties(), this._processCookieIdentityChange(), null === (Ui = this.sessionPersistence) || void 0 === Ui || Ui.register(ii), Object.keys(ii).forEach((ii => this._sessionRegisteredPropKeys.add(ii))), th … [truncated]
```

#### 352. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8602-L8603` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7142-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7142-L7144) · [Before (L8602-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8602-L8603)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         unregister(ii) {
+           var ui;
+           null === (ui = this.persistence) || void 0 === ui || ui.unregister(ii)
```

#### 353. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8605-L8606` → after: `L7146-L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7146-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7146-L7148) · [Before (L8605-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8605-L8606)

```diff
-         set irradianceTexture(VV) {
-           this._texture && (this._texture._irradianceTexture = VV)
+         unregister_for_session(ii) {
+           var ui;
+           null === (ui = this.sessionPersistence) || void 0 === ui || ui.unregister(ii), this._sessionRegisteredPropKeys.delete(ii), this._persistSessionRegisteredPropKeys()
```

#### 354. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8608-L8609` → after: `L7150-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7150-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7150-L7153) · [Before (L8608-L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8608-L8609)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, yV.d)()), this._uid
+         _register_single(ii, ui) {
+           this.register({
+             [ii]: ui
+           })
```

#### 355. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8611-L8612` → after: `L7155-L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7155-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7155-L7159) · [Before (L8611-L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8611-L8612)

```diff
-         toString() {
-           return this.name
+         _clearSessionRegisteredProps() {
+           this._sessionRegisteredPropKeys.forEach((ii => {
+             var ui;
+             null === (ui = this.sessionPersistence) || void 0 === ui || ui.unregister(ii)
+           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
```

#### 356. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8614-L8615` → after: `L7161-L7166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7161-L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7161-L7166) · [Before (L8614-L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8614-L8615)

```diff
-         getClassName() {
-           return "BaseTexture"
+         _persistSessionRegisteredPropKeys() {
+           var ii;
+           if (!this._sessionRegisteredPropertiesStorageKey) return;
+           if ("memory" === this.config.persistence || (null === (ii = this.sessionPersistence) || void 0 === ii ? void 0 : ii._disabled) || !gl._is_supported()) return void gl._remove(this._sessionRegisteredPropertiesStorageKey);
+           const ui = [];
+           this._sessionRegisteredPropKeys.forEach((ii => ui.push(ii))), ui.length > 0 ? gl._set(this._sessionRegisteredPropertiesStorageKey, ui) : gl._remove(this._sessionRegisteredPropertiesStorageKey)
```

#### 357. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8617-L8618` → after: `L7168-L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7168-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7168-L7170) · [Before (L8617-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8617-L8618)

```diff
-         set onDispose(VV) {
-           this._onDisposeObserver && this.MFV.remove(this._onDisposeObserver), this._onDisposeObserver = this.MFV.add(VV)
+         getFeatureFlag(ii, ui) {
+           var Ui;
+           return null === (Ui = this.featureFlags) || void 0 === Ui ? void 0 : Ui.getFeatureFlag(ii, ui)
```

#### 358. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8620-L8621` → after: `L7172-L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7172-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7172-L7178) · [Before (L8620-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8620-L8621)

```diff
-         get isBlocking() {
-           return !0
+         getFeatureFlagPayload(ii) {
+           var ui;
+           return null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.getFeatureFlagPayload(ii)
+         }
+         getFeatureFlagResult(ii, ui) {
+           var Ui;
+           return null === (Ui = this.featureFlags) || void 0 === Ui ? void 0 : Ui.getFeatureFlagResult(ii, ui)
```

#### 359. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8623-L8624` → after: `L7180-L7182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7180-L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7180-L7182) · [Before (L8623-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8623-L8624)

```diff
-         get loadingError() {
-           return this._loadingError
+         getAllFeatureFlags() {
+           var ii, ui;
+           return null !== (ii = null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.getAllFeatureFlags()) && void 0 !== ii ? ii : []
```

#### 360. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8626-L8627` → after: `L7184-L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7184-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7184-L7186) · [Before (L8626-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8626-L8627)

```diff
-         get errorObject() {
-           return this._errorObject
+         isFeatureEnabled(ii, ui) {
+           var Ui, ei;
+           return null !== (Ui = null === (ei = this.featureFlags) || void 0 === ei ? void 0 : ei.isFeatureEnabled(ii, ui)) && void 0 !== Ui ? Ui : null == ui ? void 0 : ui.defaultValue
```

#### 361. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8629-L8631` → after: `L7188-L7190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7188-L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7188-L7190) · [Before (L8629-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8629-L8631)

```diff
-         constructor(GV) {
-           let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, kV.n)(this, EV), (0, kV.n)(this, uV, void 0)), this.name = ((0, kV.n)(this, rV), (0, kV.n)(this, ZV, void 0)), this.displayName = ((0, kV.n)(this, WV), (0, kV.n)(this, vV, void 0)), this.metadata = ((0, kV.n)(this, SV), (0, kV.n)(this,  … [truncated]
+         reloadFeatureFlags() {
+           var ii;
+           null === (ii = this.featureFlags) || void 0 === ii || ii.reloadFeatureFlags()
```

#### 362. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8633-L8634` → after: `L7192-L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7192-L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7192-L7194) · [Before (L8633-L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8633-L8634)

```diff
-         IFV() {
-           return this._scene
+         updateFlags(ii, ui, Ui) {
+           var ei;
+           null === (ei = this.featureFlags) || void 0 === ei || ei.updateFlags(ii, ui, Ui)
```

#### 363. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8636-L8637` → after: `L7196-L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7196-L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7196-L7198) · [Before (L8636-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8636-L8637)

```diff
-         _getEngine() {
-           return this._engine
+         updateEarlyAccessFeatureEnrollment(ii, ui, Ui) {
+           var ei;
+           null === (ei = this.featureFlags) || void 0 === ei || ei.updateEarlyAccessFeatureEnrollment(ii, ui, Ui)
```

#### 364. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8639-L8640` → after: `L7200-L7204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7200-L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7200-L7204) · [Before (L8639-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8639-L8640)

```diff
-         getTextureMatrix() {
-           return fV.b.IdentityReadOnly
+         getEarlyAccessFeatures(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Ui = arguments.length > 2 ? arguments[2] : void 0;
+           var ei;
+           return null === (ei = this.featureFlags) || void 0 === ei ? void 0 : ei.getEarlyAccessFeatures(ii, ui, Ui)
```

#### 365. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8642-L8643` → after: `L7206-L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7206-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7206-L7207) · [Before (L8642-L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8642-L8643)

```diff
-         getReflectionTextureMatrix() {
-           return fV.b.IdentityReadOnly
+         on(ii, ui) {
+           return this._internalEventEmitter.on(ii, ui)
```

#### 366. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8645-L8646` → after: `L7209-L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7209-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7209-L7212) · [Before (L8645-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8645-L8646)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         onFeatureFlags(ii) {
+           return this.featureFlags ? this.featureFlags.onFeatureFlags(ii) : (ii([], {}, {
+             errorsLoading: !0
+           }), () => {})
```

#### 367. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8648-L8649` → after: `L7214-L7218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7214-L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7214-L7218) · [Before (L8648-L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8648-L8649)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         onSurveysLoaded(ii) {
+           return this.surveys ? this.surveys.onSurveysLoaded(ii) : (ii([], {
+             isLoaded: !1,
+             error: jS
+           }), () => {})
```

#### 368. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8651-L8653` → after: `L7220-L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7220-L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7220-L7222) · [Before (L8651-L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8651-L8653)

```diff
-         scale(VV) {}
-         get canRescale() {
-           return !1
+         onSessionId(ii) {
+           var ui, Ui;
+           return null !== (ui = null === (Ui = this.sessionManager) || void 0 === Ui ? void 0 : Ui.onSessionId(ii)) && void 0 !== ui ? ui : () => {}
```

#### 369. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8655-L8662` → after: `L7224-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7224-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7224-L7261) · [Before (L8655-L8662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8655-L8662)

```diff
-         _getFromCache(VV, GV, FV, kV, iV, lV) {
-           const fV = this._getEngine();
-           if (!fV) return null;
-           const KV = fV._getUseSRGBBuffer(!!iV, GV),
-             yV = fV.getLoadedTexturesCache();
-           for (let IV = 0; IV < yV.length; IV++) {
-             const fV = yV[IV];
-             if ((void 0 === iV || KV === fV._useSRGBBuffer) && (void 0 === kV || kV === fV.invertY) && fV.url === VV && fV.generateMipMaps === !GV && (!FV || FV === fV.samplingMode) && (void 0 === lV || lV === fV.isCube)) return fV.incrementReferences(), fV
+         getSurveys(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getSurveys(ii, ui) : ii([], {
+             isLoaded: !1,
+             error: jS
+           })
+         }
+         getActiveMatchingSurveys(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getActiveMatchingSurveys(ii, ui) : ii([], {
+             isLoaded: !1,
+             error: jS
+           })
+         }
+         onActiveMatchingSurveysChanged(ii) {
+           return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ii) : (ii([], {
+ ... (22 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8666-L8668` → after: `L7264-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7264-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7264-L7270) · [Before (L8666-L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8666-L8668)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         canRenderSurveyAsync(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var Ui, ei;
+           return null !== (Ui = null === (ei = this.surveys) || void 0 === ei ? void 0 : ei.canRenderSurveyAsync(ii, ui)) && void 0 !== Ui ? Ui : Promise.resolve({
+             visible: !1,
+             disabledReason: jS
+           })
```

#### 371. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8670-L8715` → after: `L7272-L7284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7272-L7284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7272-L7284) · [Before (L8670-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8670-L8715)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const VV = this.IFV();
-           VV && VV.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (30 more removed lines; see GitHub link above)
+         _validateIdentifyId(ii) {
+           return !ii || rU(ii) ? (cm.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ii ? (cm.critical(`The string "${ii}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(ii, ui, Ui) {
+           if (!this.__loaded || !this.persistence) return cm.uninitializedWarning("posthog.identify");
+           if (nU(ii) && (ii = ii.toString(), cm.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ii)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const ei = this.get_distinct_id(),
+             Ri = this.persistence.syncCookieProperties() && this.get_distinct_id() !== ei,
+             Wi = this._processCookieIdentityChange(!1),
+             mi = this.persistence._beginCookieSyncSuppression();
+           let li = !1;
```

#### 372. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8717-L8719` → after: `L7286-L7364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7286-L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7286-L7364) · [Before (L8717-L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8717-L8719)

```diff
-             return this._texture.isCube ? yV._readTexturePixelsSync(this._texture, fV, KV, VV, GV, FV, kV, iV) : yV._readTexturePixelsSync(this._texture, fV, KV, -1, GV, FV, kV, iV)
-           } catch (IV) {
-             return null
+             const ei = this.get_distinct_id();
+             this.register({
+               $user_id: ii
+             }), this.get_property("$device_id") || this.register_once({
+               $had_persisted_distinct_id: !0,
+               $device_id: ei
+             }, ""), ii !== ei && ii !== this.get_property("__alias") && (this.unregister(ri), this.register({
+               distinct_id: ii
+             }));
+             const mi = (this.persistence.get_property("$user_state") || "anonymous") === au,
+               Ii = ii !== ei,
+               vi = !Ii && mi;
+             if (Ii && mi) {
+               var Gi;
+               const Ri = this.config.reuseAnonymousId ? {
+                 distinct_id: ii
+ ... (63 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8722-L8723` → after: `L7370-L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7370-L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7370-L7373) · [Before (L8722-L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8722-L8723)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+         resetGroups() {
+           this.register({
+             $groups: {}
+           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
```

#### 374. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8725-L8726` → after: `L7375-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7375-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7375-L7378) · [Before (L8725-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8725-L8726)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         setPersonPropertiesForFlags(ii) {
+           let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Ui;
+           null === (Ui = this.featureFlags) || void 0 === Ui || Ui.setPersonPropertiesForFlags(ii, ui)
```

#### 375. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8728-L8729` → after: `L7380-L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7380-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7380-L7383) · [Before (L8728-L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8728-L8729)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         resetPersonPropertiesForFlags() {
+           let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var ui;
+           null === (ui = this.featureFlags) || void 0 === ui || ui.resetPersonPropertiesForFlags(ii)
```

#### 376. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8731-L8740` → after: `L7385-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7385-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7385-L7388) · [Before (L8731-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8731-L8740)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const VV = this._scene.textures.indexOf(this);
-             if (VV >= 0 && this._scene.textures.splice(VV, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const VV = this._parentContainer.textures.indexOf(this);
-               VV > -1 && this._parentContainer.textures.splice(VV, 1), this._parentContainer = null
-             }
-           }
-           this.MFV.notifyObservers(this), this.MFV.clear(), this.metadata = null, super.dispose()
+         setGroupPropertiesForFlags(ii) {
+           let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Ui;
+           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Ui = this.featureFlags) || void 0 === Ui || Ui.setGroupPropertiesForFlags(ii, ui))
```

#### 377. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8742-L8746` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7390-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7390-L7392) · [Before (L8742-L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8742-L8746)

```diff
-         serialize() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !VV) return null;
-           const GV = MV.b.Serialize(this);
-           return MV.b.AppendSerializedAnimations(this, GV), GV
+         resetGroupPropertiesForFlags(ii) {
+           var ui;
+           null === (ui = this.featureFlags) || void 0 === ui || ui.resetGroupPropertiesForFlags(ii)
```

#### 378. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8748-L9019` → after: `L7394-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7394-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7394-L7431) · [Before (L8748-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L8748-L9019)

```diff
-         static WhenAllReady(VV, GV) {
-           let FV = VV.length;
-           if (0 !== FV)
-             for (let kV = 0; kV < VV.length; kV++) {
-               const iV = VV[kV];
-               if (iV.isReady()) 0 === --FV && GV();
-               else {
-                 const VV = iV.onLoadObservable;
-                 VV ? VV.addOnce((() => {
-                   0 === --FV && GV()
-                 })) : 0 === --FV && GV()
-               }
-             } else GV()
-         }
-         static _IsScene(VV) {
-           return "Scene" === VV.getClassName()
- ... (256 more removed lines; see GitHub link above)
+         reset(ii) {
+           const ui = HU(ii) ? ii : null == ii ? void 0 : ii.resetDeviceID,
+             Ui = HU(ii) || null == ii ? void 0 : ii.bootstrap;
+           this._reset(ui, !1, Ui)
+         }
+         _reset(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Ui = arguments.length > 2 ? arguments[2] : void 0;
+           var ei, Ri, Wi, mi, li, Gi;
+           if (cm.info("reset"), !this.__loaded) return cm.uninitializedWarning("posthog.reset");
+           const Ii = null == Ui ? void 0 : Ui.sessionID;
+           this.config.bootstrap = Ui || (null === (ei = this._originalUserConfig) || void 0 === ei ? void 0 : ei.bootstrap) || {}, null === (Ri = this.featureFlags) || void 0 === Ri || null === (Wi = Ri.updateConfig) || void 0 === Wi || Wi.call(Ri, this.config, this._shouldDisabl … [truncated]
+           const vi = this.get_property(qi),
+             Si = this.get_property(gi),
+             Pi = this.get_property(Mi);
+           null === (mi = this.sessionRecording) || void 0 === mi || mi.flushBeforeIdentityReset();
+ ... (22 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9021-L9032` → after: `L7433-L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7433-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7433-L7439) · [Before (L9021-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9021-L9032)

```diff
-           },
-           metadata: lV
-         }, fG, KG), (0, kV.k)(null, null, pV, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "invertZ" in VV,
-             get: VV => VV.invertZ,
-             set: (VV, GV) => {
-               VV.invertZ = GV
+             if (this.register({
+                 $last_posthog_reset: (new Date).toISOString()
+               }, 1), Ui && (Ui.distinctID && !this._inCookielessMode() && (null === (Hi = this.persistence) || void 0 === Hi || Hi.set_property("$user_state", Ui.isIdentifiedID ? "identified" : "anonymous"), this.register({
+                 distinct_id: Ui.distinctID
+               })), null === (ni = this.featureFlags) || void 0 === ni || ni.initialize(), !jU(Ii) && !(null === (Vi = this.sessionManager) || void 0 === Vi ? void 0 : Vi.setBootstrapSessionId(Ii, !0)))) {
+               const ii = sR({}, Ui);
+               delete ii.sessionID, this.config.bootstrap = ii
```

#### 380. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9034-L9045` → after: `L7441-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7441-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7441-L7497) · [Before (L9034-L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9034-L9045)

```diff
-           },
-           metadata: lV
-         }, yG, IG), (0, kV.k)(null, null, aV, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "lodLevelInAlpha" in VV,
-             get: VV => VV.lodLevelInAlpha,
-             set: (VV, GV) => {
-               VV.lodLevelInAlpha = GV
+             delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Qi = !0
+           } finally {
+             var Ei, fi;
+             this._isConsentTransition = Xi, Zi && (null === (Ei = this.persistence) || void 0 === Ei || null === (fi = Ei._endCookieSyncSuppression) || void 0 === fi || fi.call(Ei, Qi))
+           }
+           this.reloadFeatureFlags()
+         }
+         shutdown(ii) {
+           var ui = this;
+           return MU((function*() {
+             if (!ui.__loaded) return void cm.uninitializedWarning("posthog.shutdown");
+             ui._isShutdown = !0, clearTimeout(ui._extensionInitTimeout), ui._extensionInitTimeout = void 0;
+             const ii = ui._featureFlagsReloadingUnsubscribe;
+             ui._featureFlagsReloadingUnsubscribe = void 0;
+             for (const Ui of [() => {
+                 var ii;
+ ... (41 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9047-L9058` → after: `L7499-L7560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7499-L7560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7499-L7560) · [Before (L9047-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9047-L9058)

```diff
-           },
-           metadata: lV
-         }, dG, XG), (0, kV.k)(null, null, UV, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "isRenderTarget" in VV,
-             get: VV => VV.isRenderTarget,
-             set: (VV, GV) => {
-               VV.isRenderTarget = GV
+           }))()
+         }
+         setIdentity(ii, ui) {
+           var Ui;
+           delete this.config.identity_claims, this.config.identity_distinct_id = ii, this.config.identity_hash = ui, this.alias(ii), null === (Ui = this.conversations) || void 0 === Ui || Ui._onIdentityChanged()
+         }
+         clearIdentity() {
+           var ii;
+           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ii = this.conversations) || void 0 === ii || ii._onIdentityCleared()
+         }
+         get_distinct_id() {
+           return this.get_property("distinct_id")
+         }
+         getGroups() {
+           return this.get_property("$groups") || {}
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9060-L9082` → after: `L7562-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7562-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7562-L7828) · [Before (L9060-L9082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9060-L9082)

```diff
-           },
-           metadata: lV
-         }, MG, LG), lV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: lV
-         })
-       })(), VV.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, VV
-     })();
-     (XV = jV.prototype).forceSphericalPolynomialsRecompute ?? (XV.forceSphericalPolynomialsRecompute = (0, LV.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(jV.prototype, "sphericalPolynomial") || Object.defineProperty(jV.prototype, "sph … [truncated]
-   },
-   43315: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV
-     });
- ... (7 more removed lines; see GitHub link above)
+             const ti = this._checkLocalStorageForDebug(this.config.debug);
+             var si;
+             HU(ti) && (this.config.debug = ti), HU(this.config.debug) && (this.config.debug ? (Wi.DEBUG = !0, Pl._is_supported() && Pl._set("ph_debug", !0), cm.info("set_config", {
+               config: ii,
+               oldConfig: ui,
+               newConfig: sR({}, this.config)
+             })) : (Wi.DEBUG = !1, Pl._is_supported() && Pl._remove("ph_debug"))), null === (Ui = this.featureFlags) || void 0 === Ui || null === (ei = Ui.updateConfig) || void 0 === ei || ei.call(Ui, this.config, this._shouldDisableFlags()), null === (Ri = this.exceptionObserver) … [truncated]
+           }
+         }
+         _overrideSDKInfo(ii, ui) {
+           Wi.LIB_NAME = ii, Wi.LIB_VERSION = ui
+         }
+         startSessionRecording(ii) {
+           const ui = !0 === ii,
+             Ui = {
+               sampling: ui || !!(null == ii ? void 0 : ii.sampling),
+ ... (251 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9084-L9085` → after: `L7830-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7830-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7830-L8307) · [Before (L9084-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9084-L9085)

```diff
-       get wrapV() {
-         return this._cachedWrapV
+     };
+     const wS = "$copy_autocapture",
+       BS = om("[AutoCapture]");
+ 
+     function pS(ii, ui) {
+       return ui.length > ii ? ui.slice(0, ii) + "..." : ui
+     }
+ 
+     function LS(ii) {
+       if (ii.previousElementSibling) return ii.previousElementSibling;
+       let ui = ii;
+       do {
+         ui = ui.previousSibling
+       } while (ui && !nl(ui));
+       return ui
+     }
+ ... (462 more added lines; see GitHub link above)
```

#### 384. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9087-L9088` → after: `L8309-L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8309-L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8309-L8358) · [Before (L9087-L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9087-L9088)

```diff
-       set wrapV(VV) {
-         this._cachedWrapV = VV
+     }
+     const WP = om("[TracingHeaders]"),
+       mP = om("[Web Vitals]"),
+       lP = 9e5,
+       GP = ["CLS", "FCP", "INP", "LCP"],
+       IP = ["INP", "LCP"],
+       vP = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       SP = "disabled",
+       PP = "lazy_loading",
+       DP = om("[SessionRecording]"),
+       ZP = [Vu, Hu, Eu, fu, Nu, yu, Ku, cu, ou],
+       XP = om("[Heatmaps]");
+ 
+     function QP(ii) {
+       return TU(ii) && "clientX" in ii && "clientY" in ii && nU(ii.clientX) && nU(ii.clientY)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9090-L9091` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8360-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8360-L8364) · [Before (L9090-L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9090-L9091)

```diff
-       get wrapR() {
-         return this._cachedWrapR
+       dispose() {
+         var ii, ui, Ui, ei, Ri;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ii = this._remoteConfigSubscription) || void 0 === ii || ii.dispose(), this._remoteConfigSubscription = void 0, null === (ui = this._surveyEventReceiver) || void 0  … [truncated]
+           ii.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (Ri = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Ri || Ri.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 386. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9093-L9094` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8366-L8367) · [Before (L9093-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9093-L9094)

```diff
-       set wrapR(VV) {
-         this._cachedWrapR = VV
+       get _config() {
+         return this._configSource.get()
```

#### 387. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9096-L9097` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8369-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8369-L8370) · [Before (L9096-L9097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9096-L9097)

```diff
-       get anisotropicFilteringLevel() {
-         return this._cachedAnisotropicFilteringLevel
+       initialize() {
+         this.loadIfEnabled()
```

#### 388. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9099-L9100` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8372-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8372-L8415) · [Before (L9099-L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9099-L9100)

```diff
-       set anisotropicFilteringLevel(VV) {
-         this._cachedAnisotropicFilteringLevel = VV
+       reset() {
+         var ii, ui;
+         null === (ii = this._surveyManager) || void 0 === ii || null === (ui = ii.clearInMemoryInProgressSurveyState) || void 0 === ui || ui.call(ii);
+         try {
+           var Ui;
+           null === (Ui = this._surveyEventReceiver) || void 0 === Ui || Ui.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const ii = [];
+           for (let ui = 0; ui < localStorage.length; ui++) {
+             const Ui = localStorage.key(ui);
+             ((null == Ui ? void 0 : Ui.startsWith("seenSurvey_")) || (null == Ui ? void 0 : Ui.startsWith("inProgressSurvey_"))) && ii.push(Ui)
+           }
+           ii.forEach((ii => localStorage.removeItem(ii)))
+         } catch (ii) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9102-L9103` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8417-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8417-L8424) · [Before (L9102-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9102-L9103)

```diff
-       get comparisonFunction() {
-         return this._comparisonFunction
+       _completeSurveyInitialization(ii, ui) {
+         var Ui, ei;
+         if (this._disposed) return;
+         this._surveyManager = ii(ui), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const Ri = null === (Ui = null !== (ei = this._client) && void 0 !== ei ? ei : this._initialClientState) || void 0 === Ui ? void 0 : Ui.kv.get(Gu);
+         Ri && this._registerEventOrActionBasedSurveys(Ri), PS.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 390. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9105-L9106` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8426-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8426-L8433) · [Before (L9105-L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9105-L9106)

```diff
-       set comparisonFunction(VV) {
-         this._comparisonFunction = VV
+       _handleSurveyLoadError(ii, ui) {
+         this._surveyInitializationFailed = !0, PS.error(ii, ui), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: ii
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: ii
+         })
```

#### 391. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9108-L9109` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8435-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8435-L8440) · [Before (L9108-L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9108-L9109)

```diff
-       get useMipMaps() {
-         return this._useMipMaps
+       onSurveysLoaded(ii) {
+         return this._surveyCallbacks.push(ii), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((ui => ui !== ii))
+         }
```

#### 392. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9111-L9112` → after: `L8442-L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8442-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8442-L8492) · [Before (L9111-L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9111-L9112)

```diff
-       set useMipMaps(VV) {
-         this._useMipMaps = VV
+       getSurveys(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var Ui;
+         const ei = null !== (Ui = this._client) && void 0 !== Ui ? Ui : this._initialClientState;
+         if (!ei || this._disposed) return;
+         if (this._config.disableSurveys) return PS.info(qP), ii([]);
+         const Ri = ei.kv.get(Gu);
+         if (Ri && !ui) return ii(Ri, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ui => {
+           let {
+             surveys: Ui,
+             context: ei
+           } = ui;
+           this._disposed || ii(Ui, ei)
+ ... (35 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9114-L9115` → after: `L8494-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8494-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8494-L8523) · [Before (L9114-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9114-L9115)

```diff
-       constructor() {
-         this.samplingMode = -1, this._useMipMaps = !0, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this._comparisonFunction = 0
+       _handleSurveyResponse(ii, ui) {
+         if (this._disposed) return {
+           surveys: [],
+           context: {
+             isLoaded: !1,
+             error: TP
+           }
+         };
+         const Ui = ui.statusCode;
+         if (200 !== Ui || !ui.json) {
+           const ii = `Surveys API could not be loaded, status: ${Ui}`;
+           return 0 !== Ui ? PS.error(ii) : ui.error || PS.warn(ii), this._lastSurveyRefreshFailedAt = Date.now(), {
+             surveys: [],
+             context: {
+               isLoaded: !1,
+               error: ii
+ ... (14 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9117-L9124` → after: `L8525-L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8525-L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8525-L8533) · [Before (L9117-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9117-L9124)

```diff
-       setParameters() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
-           GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2,
-           lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return this._cachedWrapU = VV, this._cachedWrapV = GV, this._cachedWrapR = FV, this._cachedAnisotropicFilteringLevel = kV, this.samplingMode = iV, this._comparisonFunction = lV, this
+       _registerEventOrActionBasedSurveys(ii) {
+         var ui;
+         const Ui = ii.filter((ii => function(ii) {
+           return !(!ii.start_date || ii.end_date)
+         }(ii) && (uS(ii) || function(ii) {
+           var ui;
+           return !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.actions) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length)
+         }(ii))));
+         null === (ui = this._surveyEventReceiver) || void 0 === ui || ui.replace(Ui)
```

#### 395. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9126-L9127` → after: `L8535-L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8535-L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8535-L8536) · [Before (L9126-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9126-L9127)

```diff
-       compareSampler(VV) {
-         return this._cachedWrapU === VV._cachedWrapU && this._cachedWrapV === VV._cachedWrapV && this._cachedWrapR === VV._cachedWrapR && this._cachedAnisotropicFilteringLevel === VV._cachedAnisotropicFilteringLevel && this.samplingMode === VV.samplingMode && this._comparisonFunc … [truncated]
+       _shouldBackgroundRefreshSurveys() {
+         return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
```

#### 396. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9129-L9134` → after: `L8538-L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8538-L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8538-L8541) · [Before (L9129-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9129-L9134)

```diff
-     }! function(VV) {
-       VV[VV.Unknown = 0] = "Unknown", VV[VV.Url = 1] = "Url", VV[VV.Temp = 2] = "Temp", VV[VV.Raw = 3] = "Raw", VV[VV.Dynamic = 4] = "Dynamic", VV[VV.RenderTarget = 5] = "RenderTarget", VV[VV.MultiRenderTarget = 6] = "MultiRenderTarget", VV[VV.Cube = 7] = "Cube", VV[VV.CubeRaw =  … [truncated]
-     }(kV || (kV = {}));
-     class fV extends lV {
-       get useMipMaps() {
-         return null === this._useMipMaps ? this.generateMipMaps : this._useMipMaps
+       _isSurveyCacheStale() {
+         var ii, ui;
+         const Ui = null === (ii = null !== (ui = this._client) && void 0 !== ui ? ui : this._initialClientState) || void 0 === ii ? void 0 : ii.kv.get(Iu);
+         return nU(Ui) && Date.now() - Ui > 3e5
```

#### 397. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9136-L9137` → after: `L8543-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8543-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8543-L8544) · [Before (L9136-L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9136-L9137)

```diff
-       set useMipMaps(VV) {
-         this._useMipMaps = VV
+       _isSurveyRefreshBackingOff() {
+         return nU(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
```

#### 398. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9139-L9140` → after: `L8546-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8546-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8546-L8556) · [Before (L9139-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9139-L9140)

```diff
-       get uniqueId() {
-         return this._uniqueId
+       markSurveyAsSeen(ii, ui) {
+         var Ui;
+         const ei = {
+           id: ii,
+           current_iteration: null !== (Ui = null == ui ? void 0 : ui.iteration) && void 0 !== Ui ? Ui : null
+         };
+         DS(ei);
+         try {
+           localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
+         } catch (ii) {}
+         this._notifyActiveMatchingSurveyCallbacks()
```

#### 399. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9142-L9143` → after: `L8558-L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8558-L8564) · [Before (L9142-L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9142-L9143)

```diff
-       _setUniqueId(VV) {
-         this._uniqueId = VV
+       _notifySurveyCallbacks(ii) {
+         for (const ui of this._surveyCallbacks) try {
+           if (!ii.isLoaded) return ui([], ii);
+           this.getSurveys(ui)
+         } catch (ii) {
+           PS.error("Error in survey callback", ii)
+         }
```

#### 400. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9145-L9146` → after: `L8566-L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8566-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8566-L8569) · [Before (L9145-L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9145-L9146)

```diff
-       JR() {
-         return this._engine
+       getActiveMatchingSurveys(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!jU(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(ii, ui);
+         PS.warn("init was not called")
```

#### 401. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9148-L9149` → after: `L8571-L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8571-L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8571-L8586) · [Before (L9148-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9148-L9149)

```diff
-       get source() {
-         return this._source
+       onActiveMatchingSurveysChanged(ii) {
+         var ui, Ui;
+         if (this._disposed) return () => {};
+         const ei = {
+           callback: ii,
+           active: !0,
+           revision: 0
+         };
+         this._activeMatchingSurveyCallbacks.push(ei), this._startActiveMatchingSurveyConditions();
+         const Ri = null === (ui = null !== (Ui = this._client) && void 0 !== Ui ? Ui : this._initialClientState) || void 0 === ui ? void 0 : ui.kv.get(Gu);
+         return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Ri && !jU(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(ei, {
+           isLoaded: !1
+         }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(ei), () => {
+           var ii;
+           ei.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((ii => ii !== ei)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (ii = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === ii || ii.call(this), t … [truncated]
+         }
```

#### 402. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9151-L9153` → after: `L8588-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8588-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8588-L8590) · [Before (L9151-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9151-L9153)

```diff
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(), this.isReady = !1, this.isCube = !1, this.is3D = !1, this.is2DArray = !1, this.isMultiview = !1, this.url = "", this.generateMipMaps = !1, this._useMipMaps = null, this.mipLevelCount = 1, this.samples = 0, this.type = -1, this.format = -1, this.onLoadedObservable … [truncated]
+       _startActiveMatchingSurveyConditions() {
+         var ii, ui, Ui;
+         this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (ii = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== ii || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ui = (Ui = this._configSource).onMatchingConditionsCh … [truncated]
```

#### 403. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9155-L9156` → after: `L8592-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8592-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8592-L8611) · [Before (L9155-L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9155-L9156)

```diff
-       incrementReferences() {
-         this._references++
+       _notifyActiveMatchingSurveyCallback(ii, ui) {
+         if (this._disposed || !ii.active) return;
+         const Ui = ++ii.revision,
+           ei = ei => {
+             if (!this._disposed && ii.active && Ui === ii.revision) try {
+               const Ui = null != ui ? ui : {
+                   isLoaded: !0
+                 },
+                 Ri = JSON.stringify([ei, Ui]);
+               if (Ri === ii.lastResult) return;
+               ii.lastResult = Ri, ii.callback(ei, Ui)
+             } catch (ii) {
+               PS.error("Error in active matching surveys callback", ii)
+             }
+           };
+         try {
+ ... (4 more added lines; see GitHub link above)
```

#### 404. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9158-L9160` → after: `L8613-L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8613-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8613-L8618) · [Before (L9158-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9158-L9160)

```diff
-       updateSize(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._engine.updateTextureDimensions(this, VV, GV, FV), this.width = VV, this.height = GV, this.depth = FV, this.baseWidth = VV, this.baseHeight = GV, this.baseDepth = FV, this._size = VV * GV * FV
+       _getSurveyById(ii) {
+         let ui = null;
+         return this.getSurveys((Ui => {
+           var ei;
+           ui = null !== (ei = Ui.find((ui => ui.id === ii))) && void 0 !== ei ? ei : null
+         })), ui
```

#### 405. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9162-L9215` → after: `L8620-L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8620-L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8620-L8628) · [Before (L9162-L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9162-L9215)

```diff
-       _rebuild() {
-         if (this.isReady = !1, this._cachedCoordinatesMode = null, this._cachedWrapU = null, this._cachedWrapV = null, this._cachedWrapR = null, this._cachedAnisotropicFilteringLevel = null, this.onRebuildCallback) {
-           const VV = this.onRebuildCallback(this),
-             GV = GV => {
-               GV._swapAndDie(this, !1), this.isReady = VV.isReady
-             };
-           return void(VV.isAsync ? VV.proxy.then(GV) : GV(VV.proxy))
-         }
-         let VV;
-         switch (this.source) {
-           case 2:
-           case 12:
-           case 14:
-           case 15:
-             break;
-           case 1:
- ... (38 more removed lines; see GitHub link above)
+       _checkSurveyEligibility(ii) {
+         if (jU(this._surveyManager)) return {
+           eligible: !1,
+           reason: TP
+         };
+         const ui = "string" == typeof ii ? this._getSurveyById(ii) : ii;
+         return ui ? this._surveyManager.checkSurveyEligibility(ui) : {
+           eligible: !1,
+           reason: "Survey not found"
```

#### 406. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9218-L9222` → after: `L8631-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8631-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8631-L8644) · [Before (L9218-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9218-L9222)

```diff
-       _swapAndDie(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._hardwareTexture?.setUsage(VV._source, this.generateMipMaps, this.is2DArray, this.isCube, this.is3D, this.width, this.height, this.depth), VV._hardwareTexture = this._hardwareTexture, VV._setUniqueId(fV._Counter++), GV && (VV._isRGBD = this._isRGBD), this._lodTexture … [truncated]
-         const FV = this._engine.getLoadedTexturesCache();
-         let kV = FV.indexOf(this); - 1 !== kV && FV.splice(kV, 1), kV = FV.indexOf(VV), -1 === kV && FV.push(VV)
+       _checkSurveyRenderability(ii) {
+         if (!this._configSource.isCapturing()) return {
+           eligible: !1,
+           reason: "PostHog is not capturing, so a survey response cannot be recorded"
+         };
+         if (jU(this._surveyManager)) return {
+           eligible: !1,
+           reason: TP
+         };
+         const ui = "string" == typeof ii ? this._getSurveyById(ii) : ii;
+         return ui ? this._surveyManager.checkSurveyRenderability(ui) : {
+           eligible: !1,
+           reason: "Survey not found"
+         }
```

#### 407. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9224-L9225` → after: `L8646-L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8646-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8646-L8655) · [Before (L9224-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9224-L9225)

```diff
-       dispose() {
-         this._references--, 0 === this._references && (this.onLoadedObservable.clear(), this.onErrorObservable.clear(), this._engine._releaseTexture(this), this._hardwareTexture = null, this._dynamicTextureSource = null)
+       canRenderSurvey(ii) {
+         if (jU(this._surveyManager)) return PS.warn("init was not called"), {
+           visible: !1,
+           disabledReason: TP
+         };
+         const ui = this._checkSurveyRenderability(ii);
+         return {
+           visible: ui.eligible,
+           disabledReason: ui.reason
+         }
```

#### 408. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9227-L9323` → after: `L8657-L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8657-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8657-L8676) · [Before (L9227-L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9227-L9323)

```diff
-     }
-     fV._Counter = 0
-   },
-   43438: (VV, GV, FV) => {
-     function kV(VV) {
-       return 13 === VV || 14 === VV || 15 === VV || 16 === VV || 17 === VV || 18 === VV || 19 === VV
-     }
- 
-     function iV(VV) {
-       return 8 === VV || 9 === VV || 10 === VV || 11 === VV
-     }
- 
-     function lV(VV) {
-       return 0 === VV || 5 === VV || 7 === VV || 11 === VV
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+       canRenderSurveyAsync(ii, ui) {
+         return jU(this._surveyManager) ? (PS.warn("init was not called"), Promise.resolve({
+           visible: !1,
+           disabledReason: TP
+         })) : new Promise((Ui => {
+           this.getSurveys((ui => {
+             var ei;
+             const Ri = null !== (ei = ui.find((ui => ui.id === ii))) && void 0 !== ei ? ei : null;
+             if (Ri) {
+               const ii = this._checkSurveyRenderability(Ri);
+               Ui({
+                 visible: ii.eligible,
+                 disabledReason: ii.reason
+               })
+             } else Ui({
+               visible: !1,
+ ... (4 more added lines; see GitHub link above)
```

#### 409. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9325-L9333` → after: `L8678-L8711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8678-L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8678-L8711) · [Before (L9325-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9325-L9333)

```diff
-       dispose() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.effect) {
-           const GV = this.effect;
-           VV ? GV.dispose() : kV.e.SetImmediate((() => {
-             GV.JR().onEndFrameObservable.addOnce((() => {
-               GV.dispose()
-             }))
-           })), this.effect = null
+       renderSurvey(ii, ui, Ui) {
+         var ei;
+         if (!this._configSource.isCapturing()) return;
+         if (jU(this._surveyManager)) return void PS.warn("init was not called");
+         const Ri = "string" == typeof ii ? this._getSurveyById(ii) : ii;
+         if (!(null == Ri ? void 0 : Ri.id)) return void PS.warn("Survey not found");
+         if (!ZS.includes(Ri.type)) return void PS.warn(`Surveys of type ${Ri.type} cannot be rendered in the app`);
+         const Wi = null == uU ? void 0 : uU.querySelector(ui);
+         if (Wi) {
+           if (null === (ei = Ri.appearance) || void 0 === ei ? void 0 : ei.surveyPopupDelaySeconds) {
+             PS.info(`Rendering survey ${Ri.id} with delay of ${Ri.appearance.surveyPopupDelaySeconds} seconds`);
+             const ii = setTimeout((() => {
+               var ui, ei;
+               this._renderTimeouts.delete(ii), !this._disposed && this._configSource.isCapturing() && (PS.info(`Rendering survey ${Ri.id} with delay of ${null===(ui=Ri.appearance)||void 0===ui?void 0:ui.surveyPopupDelaySeconds} seconds`), null === (ei = this._surveyManager) || vo … [truncated]
+             }), 1e3 * Ri.appearance.surveyPopupDelaySeconds);
+             return void this._renderTimeouts.add(ii)
+ ... (18 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9335` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8713) · [Before (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9335)

```diff
-         this.drawContext?.dispose()
+         ui.displayType !== VI ? this._surveyManager.handlePopoverSurvey(Ri, ui) : this.renderSurvey(Ri, ui.selector, ui.properties)
```

#### 411. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9337-L9363` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8715-L8716) · [Before (L9337-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9337-L9363)

```diff
-     }
-   },
-   43351: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => XV,
-       h: () => LV,
-       i: () => IV,
-       k: () => dV
-     });
-     var kV = FV(43356),
-       iV = FV(43365),
-       lV = FV(43342),
-       fV = FV(43335),
-       KV = FV(43384),
-       yV = FV(43371);
- 
- ... (11 more removed lines; see GitHub link above)
+       cancelPendingSurvey(ii) {
+         jU(this._surveyManager) ? PS.warn("init was not called") : this._surveyManager.cancelSurvey(ii)
```

#### 412. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9365` → after: `L8718-L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8718-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8718-L8722) · [Before (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9365)

```diff
-     }
+       handlePageUnload() {
+         var ii, ui;
+         null === (ii = this._surveyManager) || void 0 === ii || null === (ui = ii.handlePageUnload) || void 0 === ui || ui.call(ii)
+       }
+     };
```

#### 413. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9367-L9394` → after: `L8724-L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8724-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8724-L8737) · [Before (L9367-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9367-L9394)

```diff
-     function XV(VV, GV, FV, iV, lV, fV, yV) {
-       let IV, dV;
-       const XV = (0, kV.g)() ? fV?.getHostDocument() : null;
-       IV = "string" === typeof GV ? GV : "string" === typeof GV.vertexSource ? "source:" + GV.vertexSource : "string" === typeof GV.vertexElement ? XV?.getElementById(GV.vertexElement) || GV.vertexElement : GV.vertex || GV, dV = "string" === typeof GV ? GV : "string" === typeof G … [truncated]
-       const LV = [void 0, void 0],
-         jV = () => {
-           if (LV[0] && LV[1]) {
-             const [kV, IV] = LV;
-             (0, KV.f)(VV), (0, KV.k)(kV, VV, ((kV, dV) => {
-               yV && (yV._vertexSourceCodeBeforeMigration = dV), FV && (kV = FV("vertex", kV)), VV.isFragment = !0, (0, KV.k)(IV, VV, ((fV, IV) => {
-                 yV && (yV._fragmentSourceCodeBeforeMigration = IV), FV && (fV = FV("fragment", fV));
-                 const dV = (0, KV.d)(kV, fV, VV);
-                 VV = null;
-                 const XV = function(VV, GV, FV, kV) {
-                   if (FV) {
-                     return {
- ... (12 more removed lines; see GitHub link above)
+     function gP(ii, ui, Ui) {
+       if (jU(ii)) return !1;
+       switch (Ui) {
+         case "exact":
+           return ii === ui;
+         case "contains": {
+           const Ui = ui.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
+           return new RegExp(Ui, "i").test(ii)
+         }
+         case "regex":
+           try {
+             return new RegExp(ui).test(ii)
+           } catch (ii) {
+             return !1
```

#### 414. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9396-L9410` → after: `L8739-L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8739-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8739-L8740) · [Before (L9396-L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9396-L9410)

```diff
-         };
-       MV(IV, "Vertex", "", (VV => {
-         yV && (yV._rawVertexSourceCode = VV), LV[0] = VV, jV()
-       }), lV), MV(dV, "Fragment", "Pixel", (VV => {
-         yV && (yV._rawFragmentSourceCode = VV), LV[1] = VV, jV()
-       }), lV)
-     }
- 
-     function MV(VV, GV, FV, iV, fV, KV) {
-       if ("undefined" !== typeof HTMLElement && VV instanceof HTMLElement) {
-         return void iV((0, kV.c)(VV))
-       }
-       if ("source:" === VV.substring(0, 7)) return void iV(VV.substring(7));
-       if ("base64:" === VV.substring(0, 7)) {
-         return void iV(window.atob(VV.substring(7)))
+         default:
+           return !1
```

#### 415. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9419-L9426` → after: `L8743-L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8743-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8743-L8779) · [Before (L9419-L9426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9419-L9426)

```diff
-     const LV = (VV, GV, FV, kV) => {
-       try {
-         const lV = VV.context ? (0, iV.E)(VV.context) : null;
-         lV && (lV.disableParallelShaderCompile = VV.disableParallelCompilation);
-         const fV = VV.existingPipelineContext || GV(VV.shaderProcessingContext);
-         return fV._name = VV.name, VV.name && lV && (lV.cachedPipelines[VV.name] = fV), FV(fV, VV.vertex, VV.fragment, !!VV.createAsRaw, "", "", VV.rebuildRebind, VV.defines, VV.transformFeedbackVaryings, "", (() => {
-           kV(fV, (() => {
-             VV.onRenderingStateCompiled?.(fV)
+     var rP = class {
+         constructor(ii) {
+           this._instance = ii, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Jv, this._checkStep = (ii, ui) => this._checkStepEvent(ii, ui) && this._checkStepUrl(ii, ui) && this._checkStepElement(ii, ui) && this._checkStepProperties(i … [truncated]
+         }
+         init() {
+           var ii, ui;
+           hU(null === (ii = this._instance) || void 0 === ii ? void 0 : ii._addCaptureHook) || (this._captureHookUnsubscribe = null === (ui = this._instance) || void 0 === ui ? void 0 : ui._addCaptureHook(((ii, ui) => {
+             this.on(ii, ui)
+           })))
+         }
+         dispose() {
+           var ii, ui;
+           null === (ii = this._captureHookUnsubscribe) || void 0 === ii || ii.call(this), this._captureHookUnsubscribe = void 0, null === (ui = this._instance) || void 0 === ui || null === (ui = ui.autocapture) || void 0 === ui || ui.setElementSelectors(new Set, this), this._debu … [truncated]
+         }
+         register(ii) {
+           var ui, Ui;
+ ... (21 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9428-L9521` → after: `L8781-L8788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8781-L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8781-L8788) · [Before (L9428-L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9428-L9521)

```diff
-         })), fV
-       } catch (lV) {
-         throw fV.e.Error("Error compiling effect"), lV
-       }
-     }
-   },
-   43331: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => yV
-     });
-     var kV = FV(43319),
-       iV = FV(43335),
-       lV = FV(43342),
-       fV = FV(43351),
-       KV = FV(43386);
-     class yV {
- ... (78 more removed lines; see GitHub link above)
+         }
+         _addActionHook(ii) {
+           this.onAction("actionCaptured", (ui => ii(ui)))
+         }
+         _checkAction(ii, ui) {
+           if (null == (null == ui ? void 0 : ui.steps)) return !1;
+           for (const Ui of ui.steps)
+             if (this._checkStep(ii, Ui)) return !0;
```

#### 417. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9524-L9620` → after: `L8791-L8792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8791-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8791-L8792) · [Before (L9524-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9524-L9620)

```diff
-       }
-       _isReadyInternal() {
-         return !!this._engine.gFV || (!!this._isReady || !!this._pipelineContext && this._pipelineContext.isReady)
-       }
-       JR() {
-         return this._engine
-       }
-       getPipelineContext() {
-         return this._pipelineContext
-       }
-       getAttributesNames() {
-         return this._attributesNames
-       }
-       getAttributeLocation(VV) {
-         return this._attributes[VV]
-       }
- ... (81 more removed lines; see GitHub link above)
+         onAction(ii, ui) {
+           return this._debugEventEmitter.on(ii, ui)
```

#### 418. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9622-L9637` → after: `L8794-L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8794-L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8794-L8799) · [Before (L9622-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9622-L9637)

```diff
-       }
-       _rebuildProgram(VV, GV, FV, kV) {
-         this._isReady = !1, this._vertexSourceCodeOverride = VV, this._fragmentSourceCodeOverride = GV, this.onError = (VV, GV) => {
-           kV && kV(GV)
-         }, this.onCompiled = () => {
-           const VV = this.JR().scenes;
-           if (VV)
-             for (let GV = 0; GV < VV.length; GV++) VV[GV].markAllMaterialsAsDirty(127);
-           this._pipelineContext._handlesSpectorRebuildCallback?.(FV)
-         }, this._fallbacks = null, this._prepareEffect()
-       }
-       _onRenderingStateCompiled(VV) {
-         if (this._pipelineContext = VV, this._pipelineContext.setEngine(this._engine), this._attributes = [], this._pipelineContext._fillEffectInformation(this, this._uniformBuffersNames, this._uniformsNames, this._uniforms, this._samplerList, this._samplers, this._attributesName … [truncated]
-           for (let GV = 0; GV < this._attributesNames.length; GV++) {
-             const VV = this._attributesNames[GV];
-             this._attributeLocationByName[VV] = this._attributes[GV]
+         _checkStepUrl(ii, ui) {
+           if (null == ui ? void 0 : ui.url) {
+             var Ui;
+             const ei = null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$current_url;
+             if (!ei || "string" != typeof ei) return !1;
+             if (!gP(ei, ui.url, ui.url_matching || "contains")) return !1
```

#### 419. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9639-L9668` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8801) · [Before (L9639-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9639-L9668)

```diff
-         this._engine.bindSamplers(this), this._compilationError = "", this._isReady = !0, this.onCompiled && this.onCompiled(this), this.onCompileObservable.notifyObservers(this), this.onCompileObservable.clear(), this._fallbacks && this._fallbacks.unBindMesh(), yV.AutomaticallyC … [truncated]
-       }
-       _prepareEffect() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const GV = this._pipelineContext;
-         this._isReady = !1;
-         try {
-           const FV = !(!this._vertexSourceCodeOverride || !this._fragmentSourceCodeOverride),
-             kV = FV ? null : this.defines,
-             iV = FV ? this._vertexSourceCodeOverride : this._vertexSourceCode,
-             lV = FV ? this._fragmentSourceCodeOverride : this._fragmentSourceCode,
-             KV = this._engine;
-           this._pipelineContext = (0, fV.h)({
-             existingPipelineContext: VV ? GV : null,
-             vertex: iV,
-             fragment: lV,
- ... (14 more removed lines; see GitHub link above)
+           return !0
```

#### 420. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9670-L9680` → after: `L8803-L8804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8803-L8804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8803-L8804) · [Before (L9670-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9670-L9680)

```diff
-       }
-       _getShaderCodeAndErrorLine(VV, GV, FV) {
-         const kV = FV ? /FRAGMENT SHADER ERROR: 0:(\d+?):/ : /VERTEX SHADER ERROR: 0:(\d+?):/;
-         let iV = null;
-         if (GV && VV) {
-           const lV = GV.match(kV);
-           if (lV && 2 === lV.length) {
-             const GV = parseInt(lV[1]),
-               kV = VV.split("\n", -1);
-             kV.length >= GV && (iV = `Offending line [${GV}] in ${FV?"fragment":"vertex"} code: ${kV[GV-1]}`)
-           }
+         _checkStepElement(ii, ui) {
+           return !!this._checkStepHref(ii, ui) && !!this._checkStepText(ii, ui) && !!this._checkStepSelector(ii, ui)
```

#### 421. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9682-L9718` → after: `L8806-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8806-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8806-L8841) · [Before (L9682-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9682-L9718)

```diff
-         return [VV, iV]
-       }
-       _processCompilationErrors(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this._compilationError = "string" === typeof VV?.stack ? VV.stack : VV?.message ?? String(VV);
-         const FV = this._attributesNames,
-           kV = this._fallbacks;
-         if (iV.e.Error("Unable to compile effect:"), iV.e.Error(`Uniforms: ${this._uniformsNames.join(" ")}`), iV.e.Error(`Attributes: ${FV.join(" ")}`), iV.e.Error("Defines:\n" + this.defines), yV.LogShaderCodeOnCompilationError) {
-           let VV, GV = null,
-             FV = null;
-           this._pipelineContext?._getVertexShaderCode() && ([VV, GV] = this._getShaderCodeAndErrorLine(this._pipelineContext._getVertexShaderCode(), this._compilationError, !1), VV && (iV.e.Error("Vertex code:"), iV.e.Error(VV))), this._pipelineContext?._getFragmentShaderCode() & … [truncated]
-         }
-         iV.e.Error("Error: " + this._compilationError);
-         const lV = () => {
-           this.onError && this.onError(this, this._compilationError), this.onErrorObservable.notifyObservers(this), this._engine.onEffectErrorObservable.notifyObservers({
-             effect: this,
- ... (21 more removed lines; see GitHub link above)
+         _checkStepHref(ii, ui) {
+           var Ui;
+           if (!(null == ui ? void 0 : ui.href)) return !0;
+           const ei = this._getElementsList(ii);
+           if (ei.length > 0) return ei.some((ii => gP(ii.href, ui.href, ui.href_matching || "exact")));
+           const Ri = (null == ii || null === (Ui = ii.properties) || void 0 === Ui ? void 0 : Ui.$elements_chain) || "";
+           return !!Ri && gP(function(ii) {
+             const ui = ii.match(/(?::|")href="(.*?)"/);
+             return ui ? ui[1] : ""
+           }(Ri), ui.href, ui.href_matching || "exact")
+         }
+         _checkStepText(ii, ui) {
+           var Ui;
+           if (!(null == ui ? void 0 : ui.text)) return !0;
+           const ei = this._getElementsList(ii);
+           if (ei.length > 0) return ei.some((ii => gP(ii.text, ui.text, ui.text_matching || "exact") || gP(ii.$el_text, ui.text, ui.text_matching || "exact")));
+ ... (20 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9720-L9721` → after: `L8843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8843) · [Before (L9720-L9721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9720-L9721)

```diff
-           let iV = 0;
-           for (const VV of this._samplerList) this._samplers[VV] = iV, iV += 1
+           return !1
```

#### 423. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9723-L9859` → after: `L8845-L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8845-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8845-L8847) · [Before (L9723-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9723-L9859)

```diff
-         this._engine.setTextureArray(this._samplers[VV], this._uniforms[VV], GV, VV)
-       }
-       bindUniformBuffer(VV, GV) {
-         const FV = this._uniformBuffersNames[GV];
-         void 0 === FV || yV._BaseCache[FV] === VV && this._engine._features.useUBOBindingCache || (yV._BaseCache[FV] = VV, this._engine.bindUniformBufferBase(VV, FV, GV))
-       }
-       bindUniformBlock(VV, GV) {
-         this._engine.bindUniformBlock(this._pipelineContext, VV, GV)
-       }
-       setInt(VV, GV) {
-         return this._pipelineContext.setInt(VV, GV), this
-       }
-       setInt2(VV, GV, FV) {
-         return this._pipelineContext.setInt2(VV, GV, FV), this
-       }
-       setInt3(VV, GV, FV, kV) {
- ... (121 more removed lines; see GitHub link above)
+         _getElementsList(ii) {
+           var ui;
+           return null == (null == ii || null === (ui = ii.properties) || void 0 === ui ? void 0 : ui.$elements) ? [] : null == ii ? void 0 : ii.properties.$elements
```

#### 424. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9861-L9915` → after: `L8849-L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8849-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8849-L8856) · [Before (L9861-L9915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9861-L9915)

```diff
-         this._refCount > 0 || this._isDisposed || (this._onReleaseEffectsObserver && (this._engine.onReleaseEffectsObservable.remove(this._onReleaseEffectsObserver), this._onReleaseEffectsObserver = null), this._pipelineContext && (0, fV.k)(this._pipelineContext), this._engine._r … [truncated]
-       }
-       static RegisterShader(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         GV && (lV.c.GetShadersStore(kV)[`${VV}PixelShader`] = GV), FV && (lV.c.GetShadersStore(kV)[`${VV}VertexShader`] = FV)
-       }
-       static ResetCache() {
-         yV._BaseCache = {}
-       }
-     }
-     yV.LogShaderCodeOnCompilationError = !0, yV.PersistentMode = !1, yV.AutomaticallyClearCodeCache = !1, yV._UniqueIdSeed = 0, yV._BaseCache = {}, yV.ShadersStore = lV.c.ShadersStore, yV.IncludesShadersStore = lV.c.IncludesShadersStore
-   },
-   43775: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => kV
-     });
- ... (39 more removed lines; see GitHub link above)
+         _checkStepProperties(ii, ui) {
+           return !(null == ui ? void 0 : ui.properties) || 0 === ui.properties.length || WS(ui.properties.reduce(((ii, ui) => {
+             const Ui = OU(ui.value) ? ui.value.map(String) : null != ui.value ? [String(ui.value)] : [];
+             return ii[ui.key] = {
+               values: Ui,
+               operator: ui.operator || "exact"
+             }, ii
+           }), {}), null == ii ? void 0 : ii.properties)
```

#### 425. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9917-L9993` → after: `L8858-L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8858-L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8858-L8969) · [Before (L9917-L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9917-L9993)

```diff
-         return VV
-       }
-     }
-   },
-   43642: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       e: () => qV,
-       g: () => tV
-     });
-     var kV = FV(43331),
-       iV = FV(43467),
-       lV = FV(43493),
-       fV = FV(43623);
-     const KV = new iV.b,
-       yV = new iV.b,
- ... (61 more removed lines; see GitHub link above)
+       },
+       kP = class {
+         constructor(ii, ui) {
+           var Ui, ei;
+           this._pendingActivatedItems = [], this._instance = ii, this._onActivationChanged = ui, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Ui = this._instance) || void 0 === Ui || null = … [truncated]
+         }
+         _shouldPersistArmedActivation(ii) {
+           return !1
+         }
+         _getActivationTimestampsKey() {
+           return null
+         }
+         _writeActivationTimestamps(ii) {}
+         _clearActivationTimestampsStore() {}
+         _doesEventMatchFilter(ii, ui) {
+           return !!ii && WS(ii.propertyFilters, null == ui ? void 0 : ui.properties)
+ ... (96 more added lines; see GitHub link above)
```

#### 426. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9995-L10137` → after: `L8971-L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8971-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8971-L8985) · [Before (L9995-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L9995-L10137)

```diff
-           return GV
-       }
-     }
-     const YV = fV.b,
-       wV = kV.e,
-       oV = YV.prototype._updateMatrixForUniform,
-       OV = kV.e.prototype.setMatrix;
- 
-     function tV() {
-       kV.e.prototype.setMatrix = OV, wV._setMatrixOverride = void 0, YV.prototype._updateMatrixForUniform = oV, YV.prototype._updateMatrixForUniformOverride = void 0
-     }
- 
-     function qV() {
-       wV.prototype._setMatrixOverride = OV, wV.prototype.setMatrix = function(VV, GV) {
-         return this._setMatrixOverride(VV, gV(VV, GV)), this
-       }, YV.prototype._updateMatrixForUniformOverride = oV, YV.prototype._updateMatrixForUniform = function(VV, GV) {
- ... (127 more removed lines; see GitHub link above)
+           if (this._cancelEventToItems.has(ii)) {
+             const Ui = this._getMatchingItems(ii, ui, sI);
+             Ui.length > 0 && (Ri.info("cancel event matched, cancelling items", {
+               event: ii,
+               itemsToCancel: Ui.map((ii => ii.id))
+             }), this._deactivateItems(Ui.map((ii => ii.id))), Ui.forEach((ii => this._cancelPendingItem(ii.id))))
+           }
+           if (!this._eventToItems.has(ii)) return;
+           Ri.info("event name matched", {
+             event: ii,
+             eventPayload: ui,
+             items: this._eventToItems.get(ii)
+           });
+           const mi = this._getMatchingItems(ii, ui, dI);
+           this._activateItems(mi.map((ii => ii.id)))
```

#### 427. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10139-L10140` → after: `L8987-L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8987-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8987-L8988) · [Before (L10139-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10139-L10140)

```diff
-         get globalHue() {
-           return this._globalHue
+         onAction(ii) {
+           this._actionToItems.has(ii) && this._activateItems(this._actionToItems.get(ii) || [])
```

#### 428. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10142-L10143` → after: `L8990-L9018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8990-L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8990-L9018) · [Before (L10142-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10142-L10143)

```diff
-         set globalHue(VV) {
-           this._globalHue = VV, this._dirty = !0
+         _activateItems(ii) {
+           var ui, Ui;
+           if (0 === ii.length) return;
+           const ei = !!(null === (ui = this._instance) || void 0 === ui || null === (Ui = ui.get_session_id) || void 0 === Ui ? void 0 : Ui.call(ui)),
+             Ri = [];
+           for (const Wi of ii) ei && this._shouldPersistArmedActivation(Wi) ? this._persistActivation(Wi) && this._recordActivationTimestamp(Wi) : Ri.push(Wi);
+           Ri.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Ri])]), this._getLogger().info("updating activated items", {
+             activatedItems: this.getActivatedIds()
+           }), this._notifyActivationChanged()
+         }
+         _persistActivation(ii) {
+           this._pendingActivatedItems = this._pendingActivatedItems.filter((ui => ui !== ii));
+           const ui = this._getPersistedActivatedIds();
+           return !ui.includes(ii) && (this._setActivatedItems([...ui, ii]), this._stampActivationSession(), !0)
+         }
+         _deactivateItems(ii) {
+ ... (13 more added lines; see GitHub link above)
```

#### 429. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10145-L10146` → after: `L9020-L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9020-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9020-L9032) · [Before (L10145-L10146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10145-L10146)

```diff
-         get globalDensity() {
-           return this._globalDensity
+         _getRawActivationTimestamps() {
+           var ii;
+           const ui = this._getActivationTimestampsKey();
+           if (!ui) return {};
+           const Ui = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[ui];
+           return Ui && "object" == typeof Ui ? Ui : {}
+         }
+         _recordActivationTimestamp(ii) {
+           if (!this._getActivationTimestampsKey()) return;
+           const ui = this._getRawActivationTimestamps();
+           this._writeActivationTimestamps(sR(sR({}, ui), {}, {
+             [ii]: Date.now()
+           }))
```

#### 430. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10148-L10149` → after: `L9034-L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9034-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9034-L9040) · [Before (L10148-L10149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10148-L10149)

```diff
-         set globalDensity(VV) {
-           this._globalDensity = VV, this._dirty = !0
+         _clearActivationTimestamps(ii) {
+           if (!this._getActivationTimestampsKey()) return;
+           const ui = this._getRawActivationTimestamps(),
+             Ui = {};
+           let ei = !1;
+           for (const [Ri, Wi] of Object.entries(ui)) ii.includes(Ri) ? ei = !0 : Ui[Ri] = Wi;
+           ei && (qU(Ui) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Ui))
```

#### 431. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10151-L10152` → after: `L9042-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9042-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9042-L9043) · [Before (L10151-L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10151-L10152)

```diff
-         get globalSaturation() {
-           return this._globalSaturation
+         _clearAllActivationTimestamps() {
+           this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
```

#### 432. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10154-L10155` → after: `L9045-L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9045-L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9045-L9048) · [Before (L10154-L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10154-L10155)

```diff
-         set globalSaturation(VV) {
-           this._globalSaturation = VV, this._dirty = !0
+         getActivationTimestamp(ii) {
+           if (!this._getPersistedActivatedIds().includes(ii)) return;
+           const ui = this._getRawActivationTimestamps()[ii];
+           return nU(ui) ? ui : void 0
```

#### 433. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10157-L10158` → after: `L9050-L9078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9050-L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9050-L9078) · [Before (L10157-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10157-L10158)

```diff
-         get globalExposure() {
-           return this._globalExposure
+         _getRawPersistedActivatedIds() {
+           var ii;
+           const ui = this._getActivatedKey();
+           return (null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[ui]) || []
+         }
+         _getPersistedActivatedIds() {
+           var ii, ui, Ui;
+           const ei = this._getRawPersistedActivatedIds();
+           if (0 === ei.length) return [];
+           const Ri = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.props[this._getActivatedSessionKey()],
+             Wi = null === (ui = this._instance) || void 0 === ui || null === (Ui = ui.get_session_id) || void 0 === Ui ? void 0 : Ui.call(ui);
+           return Wi && Ri === Wi ? ei : []
+         }
+         _stampActivationSession() {
+           var ii, ui;
+           const Ui = null === (ii = this._instance) || void 0 === ii || null === (ui = ii.get_session_id) || void 0 === ui ? void 0 : ui.call(ii);
+ ... (13 more added lines; see GitHub link above)
```

#### 434. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10160-L10161` → after: `L9080-L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9080-L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9080-L9081) · [Before (L10160-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10160-L10161)

```diff
-         set globalExposure(VV) {
-           this._globalExposure = VV, this._dirty = !0
+         getActivatedIds() {
+           return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((ii => !this._isItemPermanentlyIneligible(ii)))
```

#### 435. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10163-L10164` → after: `L9083-L9085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9083-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9083-L9085) · [Before (L10163-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10163-L10164)

```diff
-         get highlightsHue() {
-           return this._highlightsHue
+         dispose() {
+           var ii, ui, Ui;
+           null === (ii = this._sessionIdUnsubscribe) || void 0 === ii || ii.call(this), this._sessionIdUnsubscribe = void 0, null === (ui = this._captureHookUnsubscribe) || void 0 === ui || ui.call(this), this._captureHookUnsubscribe = void 0, null === (Ui = this._actionMatcher)  … [truncated]
```

#### 436. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10166-L10167` → after: `L9087-L9088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9087-L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9087-L9088) · [Before (L10166-L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10166-L10167)

```diff
-         set highlightsHue(VV) {
-           this._highlightsHue = VV, this._dirty = !0
+         reset() {
+           this._pendingActivatedItems = [], this._getRawPersistedActivatedIds().length > 0 && this._setActivatedItems([]), this._clearActivationSession(), this._clearAllActivationTimestamps(), this._notifyActivationChanged()
```

#### 437. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10169-L10170` → after: `L9090-L9091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9090-L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9090-L9091) · [Before (L10169-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10169-L10170)

```diff
-         get highlightsDensity() {
-           return this._highlightsDensity
+         getEventToItemsMap() {
+           return this._eventToItems
```

#### 438. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10172-L10173` → after: `L9093-L9094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9093-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9093-L9094) · [Before (L10172-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10172-L10173)

```diff
-         set highlightsDensity(VV) {
-           this._highlightsDensity = VV, this._dirty = !0
+         _getActionMatcher() {
+           return this._actionMatcher
```

#### 439. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10175-L10176` → after: `L9096-L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9096-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9096-L9099) · [Before (L10175-L10176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10175-L10176)

```diff
-         get highlightsSaturation() {
-           return this._highlightsSaturation
+       },
+       jP = class extends kP {
+         constructor(ii, ui) {
+           super(ii, ui)
```

#### 440. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10178-L10179` → after: `L9101-L9102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9101-L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9101-L9102) · [Before (L10178-L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10178-L10179)

```diff
-         set highlightsSaturation(VV) {
-           this._highlightsSaturation = VV, this._dirty = !0
+         _getActivatedKey() {
+           return vu
```

#### 441. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10181-L10182` → after: `L9104-L9105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9104-L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9104-L9105) · [Before (L10181-L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10181-L10182)

```diff
-         get highlightsExposure() {
-           return this._highlightsExposure
+         _getActivatedSessionKey() {
+           return Su
```

#### 442. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10184-L10185` → after: `L9107-L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9107-L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9107-L9108) · [Before (L10184-L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10184-L10185)

```diff
-         set highlightsExposure(VV) {
-           this._highlightsExposure = VV, this._dirty = !0
+         _getActivationTimestampsKey() {
+           return Pu
```

#### 443. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10187-L10188` → after: `L9110-L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9110-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9110-L9114) · [Before (L10187-L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10187-L10188)

```diff
-         get midtonesHue() {
-           return this._midtonesHue
+         _writeActivationTimestamps(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
+             $surveys_activated_timestamps: ii
+           })
```

#### 444. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10190-L10191` → after: `L9116-L9118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9116-L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9116-L9118) · [Before (L10190-L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10190-L10191)

```diff
-         set midtonesHue(VV) {
-           this._midtonesHue = VV, this._dirty = !0
+         _clearActivationTimestampsStore() {
+           var ii;
+           null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii || ii.unregister("$surveys_activated_timestamps")
```

#### 445. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10193-L10194` → after: `L9120-L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9120-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9120-L9127) · [Before (L10193-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10193-L10194)

```diff
-         get midtonesDensity() {
-           return this._midtonesDensity
+         _shouldPersistArmedActivation(ii) {
+           var ui;
+           let Ui;
+           this._getItems((ui => {
+             Ui = ui.find((ui => ui.id === ii))
+           }));
+           const ei = null == Ui || null === (ui = Ui.appearance) || void 0 === ui ? void 0 : ui.surveyPopupDelaySeconds;
+           return nU(ei) && ei > 0
```

#### 446. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10196-L10197` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9129-L9130) · [Before (L10196-L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10196-L10197)

```diff
-         set midtonesDensity(VV) {
-           this._midtonesDensity = VV, this._dirty = !0
+         _getShownEventName() {
+           return qI
```

#### 447. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10199-L10200` → after: `L9132-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9132-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9132-L9134) · [Before (L10199-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10199-L10200)

```diff
-         get midtonesSaturation() {
-           return this._midtonesSaturation
+         _getItems(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || ui.getSurveys(ii)
```

#### 448. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10202-L10203` → after: `L9136-L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9136-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9136-L9138) · [Before (L10202-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10202-L10203)

```diff
-         set midtonesSaturation(VV) {
-           this._midtonesSaturation = VV, this._dirty = !0
+         _cancelPendingItem(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || ui.cancelPendingSurvey(ii)
```

#### 449. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10205-L10206` → after: `L9140-L9141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9140-L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9140-L9141) · [Before (L10205-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10205-L10206)

```diff
-         get midtonesExposure() {
-           return this._midtonesExposure
+         _getLogger() {
+           return PS
```

#### 450. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10208-L10209` → after: `L9143-L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9143-L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9143-L9147) · [Before (L10208-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10208-L10209)

```diff
-         set midtonesExposure(VV) {
-           this._midtonesExposure = VV, this._dirty = !0
+         _setActivatedItems(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
+             $surveys_activated: ii
+           })
```

#### 451. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10211-L10212` → after: `L9149-L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9149-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9149-L9153) · [Before (L10211-L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10211-L10212)

```diff
-         get shadowsHue() {
-           return this._shadowsHue
+         _setActivatedSession(ii) {
+           var ui;
+           null === (ui = this._instance) || void 0 === ui || null === (ui = ui.persistence) || void 0 === ui || ui.register({
+             $surveys_activated_session: ii
+           })
```

#### 452. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10214-L10215` → after: `L9155-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9155-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9155-L9157) · [Before (L10214-L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10214-L10215)

```diff
-         set shadowsHue(VV) {
-           this._shadowsHue = VV, this._dirty = !0
+         _clearActivatedSession() {
+           var ii;
+           null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii || ii.unregister("$surveys_activated_session")
```

#### 453. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10217-L10218` → after: `L9159-L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9159-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9159-L9160) · [Before (L10217-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10217-L10218)

```diff
-         get shadowsDensity() {
-           return this._shadowsDensity
+         _isItemPermanentlyIneligible() {
+           return !1
```

#### 454. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10220-L10221` → after: `L9162-L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9162-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9162-L9171) · [Before (L10220-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10220-L10221)

```diff
-         set shadowsDensity(VV) {
-           this._shadowsDensity = VV, this._dirty = !0
+         _activationOutcome(ii, ui, Ui) {
+           var ei;
+           if (ii === gI && !1 === (null == Ui || null === (ei = Ui.properties) || void 0 === ei ? void 0 : ei.$survey_completed)) return "ignore";
+           let Ri;
+           return this._getItems((ii => {
+             Ri = ii.find((ii => ii.id === ui))
+           })), !Ri || function(ii) {
+             var ui;
+             return uS(ii) && !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.events) || void 0 === ui ? void 0 : ui.repeatedActivation) || "always" === ii.schedule
+           }(Ri) ? ii === qI ? "consume" : "ignore" : ii === qI ? "persist" : ii === hI || ii === gI ? "consume" : "ignore"
```

#### 455. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10223-L10224` → after: `L9173-L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9173-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9173-L9174) · [Before (L10223-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10223-L10224)

```diff
-         get shadowsSaturation() {
-           return this._shadowsSaturation
+         getSurveys() {
+           return this.getActivatedIds()
```

#### 456. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10226-L10227` → after: `L9176-L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9176-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9176-L9177) · [Before (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10226-L10227)

```diff
-         set shadowsSaturation(VV) {
-           this._shadowsSaturation = VV, this._dirty = !0
+         getEventToSurveys() {
+           return this.getEventToItemsMap()
```

#### 457. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10229-L10230` → after: `L9179-L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9179-L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9179-L9182) · [Before (L10229-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10229-L10230)

```diff
-         get shadowsExposure() {
-           return this._shadowsExposure
+       },
+       nP = class {
+         constructor(ii) {
+           this._instance = ii
```

#### 458. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10232-L10233` → after: `L9184-L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9184-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9184-L9192) · [Before (L10232-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10232-L10233)

```diff
-         set shadowsExposure(VV) {
-           this._shadowsExposure = VV, this._dirty = !0
+         initialize() {}
+         get(ii) {
+           if ("string" == typeof ii) return this._instance.get_property(ii);
+           const ui = {};
+           for (const Ui of ii) {
+             const ii = this._instance.get_property(Ui);
+             hU(ii) || (ui[Ui] = ii)
+           }
+           return ui
```

#### 459. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10235-L10236` → after: `L9194-L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9194-L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9194-L9197) · [Before (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10235-L10236)

```diff
-         getClassName() {
-           return "ColorCurves"
+         set(ii, ui) {
+           this._instance.register("string" == typeof ii ? {
+             [ii]: ui
+           } : ii)
```

#### 460. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10238-L10239` → after: `L9199-L9200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9199-L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9199-L9200) · [Before (L10238-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10238-L10239)

```diff
-         _getColorGradingDataToRef(GV, FV, kV, iV, lV) {
-           null != GV && (GV = VV._Clamp(GV, 0, 360), FV = VV._Clamp(FV, -100, 100), kV = VV._Clamp(kV, -100, 100), iV = VV._Clamp(iV, -100, 100), FV = VV._ApplyColorGradingSliderNonlinear(FV), FV *= .5, iV = VV._ApplyColorGradingSliderNonlinear(iV), FV < 0 && (FV *= -1, GV = (GV  … [truncated]
+         remove(ii) {
+           "string" != typeof ii ? ii.forEach((ii => this._instance.unregister(ii))) : this._instance.unregister(ii)
```

#### 461. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10241-L10244` → after: `L9202-L9205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9202-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9202-L9205) · [Before (L10241-L10244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10241-L10244)

```diff
-         static _ApplyColorGradingSliderNonlinear(VV) {
-           VV /= 100;
-           let GV = Math.abs(VV);
-           return GV = Math.pow(GV, 2), VV < 0 && (GV *= -1), GV *= 100, GV
+       },
+       VP = class {
+         constructor(ii) {
+           this._instance = ii
```

#### 462. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10246-L10276` → after: `L9207-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9207-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9207-L9213) · [Before (L10246-L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10246-L10276)

```diff
-         static _FromHSBToRef(GV, FV, kV, iV) {
-           let lV = VV._Clamp(GV, 0, 360);
-           const fV = VV._Clamp(FV / 100, 0, 1),
-             KV = VV._Clamp(kV / 100, 0, 1);
-           if (0 === fV) iV.r = KV, iV.g = KV, iV.b = KV;
-           else {
-             lV /= 60;
-             const VV = Math.floor(lV),
-               GV = lV - VV,
-               FV = KV * (1 - fV),
-               kV = KV * (1 - fV * GV),
-               yV = KV * (1 - fV * (1 - GV));
-             switch (VV) {
-               case 0:
-                 iV.r = KV, iV.g = yV, iV.b = FV;
-                 break;
- ... (15 more removed lines; see GitHub link above)
+         get() {
+           const ii = this._instance.config;
+           return {
+             disableSurveys: ii.disable_surveys,
+             cookielessMode: !!ii.cookieless_mode,
+             advancedEnableSurveys: ii.advanced_enable_surveys,
+             requestTimeoutMs: ii.surveys_request_timeout_ms
```

#### 463. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10280-L10281` → after: `L9216-L9217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9216-L9217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9216-L9217) · [Before (L10280-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10280-L10281)

```diff
-         static _Clamp(VV, GV, FV) {
-           return Math.min(Math.max(VV, GV), FV)
+         isOptedOut() {
+           return this._instance.consent.isOptedOut()
```

#### 464. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10283-L10359` → after: `L9219-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9219-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9219-L9629) · [Before (L10283-L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10283-L10359)

```diff
-         clone() {
-           return OV.b.Clone((() => new VV), this)
-         }
-         serialize() {
-           return OV.b.Serialize(this)
-         }
-         _bind(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
-             FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
-             kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
-           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
-         }
-       }, (() => {
-         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         GV = [(0, iV.B)()], FV = [(0, iV.B)()], lV = [(0, iV.B)()], KV = [(0, iV.B)()], yV = [(0, iV.B)()], IV = [(0, iV.B)()], dV = [(0, iV.B)()], XV = [(0, iV.B)()], MV = [(0, iV.B)()], LV = [(0, iV.B)()], jV = [(0, iV.B)()], RV = [(0, iV.B)()], (0, kV.k)(null, null, GV, {
-           kind: "field",
- ... (61 more removed lines; see GitHub link above)
+         isCapturing() {
+           return this._instance.is_capturing()
+         }
+         getExtensions() {
+           const ii = null == IU ? void 0 : IU.__PosthogExtensions__;
+           if (!ii) return;
+           const {
+             generateSurveys: ui,
+             loadExternalDependency: Ui
+           } = ii;
+           return {
+             generateSurveys: ui ? ii => ui(this._instance, ii) : void 0,
+             loadExternalDependency: Ui ? ii => Ui(this._instance, "surveys", ii) : void 0
+           }
+         }
+         createEventReceiver(ii) {
+ ... (395 more added lines; see GitHub link above)
```

#### 465. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10361-L10372` → after: `L9631-L9645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9631-L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9631-L9645) · [Before (L10361-L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10361-L10372)

```diff
-           metadata: fV
-         }, cV, pV), (0, kV.k)(null, null, IV, {
-           kind: "field",
-           name: "_highlightsDensity",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_highlightsDensity" in VV,
-             get: VV => VV._highlightsDensity,
-             set: (VV, GV) => {
-               VV._highlightsDensity = GV
-             }
+           Pi = ii => {
+             var ui, Ui;
+             const Ri = null !== (ui = ii.json) && void 0 !== ui ? ui : {},
+               Wi = 200 !== ii.statusCode;
+             if (this._requestInFlight = !1, Gi !== this._requestGeneration) return void Si();
+             if (this._trackStatusZeroReachability(ii.statusCode), Wi || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), ei.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(vi, "skipped");
+             this._flagsLoadedFromRemote = !Wi;
+             const li = [];
+             ii.error ? li.push(ii.error instanceof Error && "AbortError" === ii.error.name ? "timeout" : ii.error instanceof Error ? FP : "unknown_error") : 200 !== ii.statusCode && li.push(`api_error_${ii.statusCode}`), Ri.errorsWhileComputingFlags && li.push("errors_while_compu … [truncated]
+             const Pi = !!(null === (Ui = Ri.quotaLimited) || void 0 === Ui ? void 0 : Ui.includes("feature_flags"));
+             Pi && li.push("quota_limited"), this._set({
+               [Ii]: li
+             }), Pi ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : ei.disable_flags || this._receivedFeatureFlags … [truncated]
+               partialResponse: mi
+             }), this._settleReloads(vi, ei.disable_flags ? "skipped" : li.length || !Ri.flags && !Ri.featureFlags ? "error" : "loaded"), Si()
```

#### 466. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10374-L10384` → after: `L9647-L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9647-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9647-L9669) · [Before (L10374-L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10374-L10384)

```diff
-           metadata: fV
-         }, aV, BV), (0, kV.k)(null, null, dV, {
-           kind: "field",
-           name: "_highlightsSaturation",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_highlightsSaturation" in VV,
-             get: VV => VV._highlightsSaturation,
-             set: (VV, GV) => {
-               VV._highlightsSaturation = GV
+           Di = ii => {
+             this._requestInFlight = !1, Gi === this._requestGeneration ? (this._set({
+               [Ii]: [FP]
+             }), this._logger.error("Feature flag request failed", ii), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(vi, "error"), Si()) : Si()
+           };
+         let Xi = null !== (ui = this._config.requestMaxRetries) && void 0 !== ui ? ui : 1;
+         const Qi = () => Xi > 0 && Gi === this._requestGeneration,
+           zi = () => {
+             if (Gi !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(vi, "skipped"), void Si();
+             try {
+               Ui.sendRequest(li, {
+                 target: "flags",
+                 method: "POST",
+                 body: ei,
+                 compression: this._config.compression,
+                 sentAt: "body",
+ ... (7 more added lines; see GitHub link above)
```

#### 467. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10386-L10478` → after: `L9671-L9681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9671-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9671-L9681) · [Before (L10386-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10386-L10478)

```diff
-           },
-           metadata: fV
-         }, mV, DV), (0, kV.k)(null, null, XV, {
-           kind: "field",
-           name: "_highlightsExposure",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "_highlightsExposure" in VV,
-             get: VV => VV._highlightsExposure,
-             set: (VV, GV) => {
-               VV._highlightsExposure = GV
-             }
-           },
-           metadata: fV
-         }, CV, UV), (0, kV.k)(null, null, MV, {
- ... (77 more removed lines; see GitHub link above)
+           };
+         zi()
+       }
+       _hasStatusZeroCircuitBreakerTripped() {
+         return yG(this._consecutiveStatusZeroFailures, 3)
+       }
+       _trackStatusZeroReachability(ii) {
+         this._consecutiveStatusZeroFailures = KG(ii, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refre … [truncated]
+       }
+       getFeatureFlag(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
```

#### 468. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10480-L10620` → after: `L9683-L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9683-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9683-L9797) · [Before (L10480-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10480-L10620)

```diff
-         let GV, FV, IV, LV, jV, RV, gV, tV, aV, BV, mV, DV, CV, UV, JV, EV, uV, rV, ZV, WV, vV, SV, PV, HV, nV, xV, sV, NV, zV = [],
-           bV = [],
-           hV = [],
-           QV = [],
-           VG = [],
-           GG = [],
-           FG = [],
-           kG = [],
-           iG = [],
-           lG = [],
-           fG = [],
-           KG = [],
-           yG = [],
-           IG = [],
-           dG = [],
-           XG = [],
- ... (125 more removed lines; see GitHub link above)
+         if (ui.fresh && !this._flagsLoadedFromRemote) return;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + ii + KP);
+         if (this._checkAndTriggerStaleRefresh()) return;
+         const ei = this.getFeatureFlagResult(ii, ui);
+         return null !== (Ui = null == ei ? void 0 : ei.variant) && void 0 !== Ui ? Ui : null == ei ? void 0 : ei.enabled
+       }
+       getFeatureFlagDetails(ii) {
+         return this.getFlagsWithDetails()[ii]
+       }
+       getFeatureFlagPayload(ii) {
+         const ui = this.getFeatureFlagResult(ii, {
+           send_event: !1
+         });
+         return null == ui ? void 0 : ui.payload
+       }
+       getFeatureFlagResult(ii) {
+ ... (99 more added lines; see GitHub link above)
```

#### 469. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10622-L10623` → after: `L9799-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9799-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9799-L9802) · [Before (L10622-L10623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10622-L10623)

```diff
-           set vignetteCentreY(VV) {
-             this.vignetteCenterY = VV
+           try {
+             ui(li)
+           } catch (ii) {
+             Ui._logger.error("Remote config feature flag callback failed", ii)
```

#### 470. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10625-L10626` → after: `L9804-L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9804-L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9804-L9867) · [Before (L10625-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10625-L10626)

```diff
-           get vignetteCentreX() {
-             return this.vignetteCenterX
+         }))()
+       }
+       isFeatureEnabled(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (ui.fresh && !this._flagsLoadedFromRemote) return ui.defaultValue;
+         if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + ii + KP), ui.defaultValue;
+         const Ui = this.getFeatureFlag(ii, ui);
+         return hU(Ui) ? ui.defaultValue : !!Ui
+       }
+       addFeatureFlagsHandler(ii) {
+         this.featureFlagEventHandlers.push(ii)
+       }
+       removeFeatureFlagsHandler(ii) {
+         this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ui => ui !== ii))
+       }
+       receivedFeatureFlags(ii, ui, Ui) {
+ ... (48 more added lines; see GitHub link above)
```

#### 471. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10628-L10629` → after: `L9869-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9869-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9869-L9948) · [Before (L10628-L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10628-L10629)

```diff
-           set vignetteCentreX(VV) {
-             this.vignetteCenterX = VV
+           let di = Zi,
+             si = Xi,
+             Oi = Ii;
+           if (null == Ri ? void 0 : Ri.partialResponse) {
+             const ii = Object.keys(di),
+               Ri = si || {};
+             di = sR(sR({}, ui), di), si = sR(sR({}, Ui), Ri), ii.forEach((ii => {
+               ii in Ri || null == si || delete si[ii]
+             })), Oi = sR(sR({}, ei), Oi)
+           } else if (ii.errorsWhileComputingFlags)
+             if (Ii) {
+               const ii = new Set(Object.keys(Ii).filter((ii => {
+                 var ui;
+                 return !(null === (ui = Ii[ii]) || void 0 === ui ? void 0 : ui.failed)
+               })));
+               di = sR(sR({}, ui), Object.fromEntries(Object.entries(di).filter((ui => {
+ ... (64 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10631-L10632` → after: `L9950-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9950-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9950-L9969) · [Before (L10631-L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10631-L10632)

```diff
-           get vignetteBlendMode() {
-             return this._vignetteBlendMode
+           if (ii && "object" == typeof ii) return this._set({
+             [di]: ii
+           }), this._fireFeatureFlagsCallbacks(), void yP.info("Flag overrides set", {
+             flags: ii
+           });
+           this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
+             overrideOptions: ii
+           })
+         } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
+       }
+       onFeatureFlags(ii) {
+         if (this.addFeatureFlagsHandler(ii), this._hasLoadedFlags) {
+           const {
+             flags: ui,
+             flagVariants: Ui
+           } = this._prepareFeatureFlagsForCallbacks();
+ ... (4 more added lines; see GitHub link above)
```

#### 473. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10634-L10635` → after: `L9971-L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L9971-L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L9971-L10029) · [Before (L10634-L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10634-L10635)

```diff
-           set vignetteBlendMode(VV) {
-             this._vignetteBlendMode !== VV && (this._vignetteBlendMode = VV, this._updateParameters())
+         }
+         return () => this.removeFeatureFlagsHandler(ii)
+       }
+       updateEarlyAccessFeatureEnrollment(ii, ui, Ui) {
+         var ei;
+         const Ri = (this._prop("$early_access_features") || []).find((ui => ui.flagKey === ii)),
+           Wi = {
+             [`$feature_enrollment/${ii}`]: ui
+           },
+           mi = {
+             $feature_flag: ii,
+             $feature_enrollment: ui,
+             $set: Wi
+           };
+         Ri && (mi.$early_access_feature_name = Ri.name), Ui && (mi.$feature_enrollment_stage = Ui);
+         const Gi = sR(sR({}, this.getFlagVariants()), {}, {
+ ... (43 more added lines; see GitHub link above)
```

#### 474. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10637-L10638` → after: `L10031-L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10031-L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10031-L10034) · [Before (L10637-L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10637-L10638)

```diff
-           get vignetteEnabled() {
-             return this._vignetteEnabled
+           try {
+             ii(Wi)
+           } catch (ii) {
+             Ui._logger.error("Early access feature callback failed", ii)
```

#### 475. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10640-L10641` → after: `L10036-L10058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10036-L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10036-L10058) · [Before (L10640-L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10640-L10641)

```diff
-           set vignetteEnabled(VV) {
-             this._vignetteEnabled !== VV && (this._vignetteEnabled = VV, this._updateParameters())
+         }))()
+       }
+       _prepareFeatureFlagsForCallbacks() {
+         const ii = this.getFlags(),
+           ui = this.getFlagVariants();
+         return {
+           flags: ii.filter((ii => ui[ii])),
+           flagVariants: Object.keys(ui).filter((ii => ui[ii])).reduce(((ii, Ui) => (ii[Ui] = ui[Ui], ii)), {})
+         }
+       }
+       _fireFeatureFlagsCallbacks(ii) {
+         this._rebuildEventProperties();
+         const {
+           flags: ui,
+           flagVariants: Ui
+         } = this._prepareFeatureFlagsForCallbacks();
+ ... (7 more added lines; see GitHub link above)
```

#### 476. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10643-L10644` → after: `L10060-L10231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10060-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10060-L10231) · [Before (L10643-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10643-L10644)

```diff
-           get ditheringEnabled() {
-             return this._ditheringEnabled
+         }))
+       }
+       setPersonPropertiesForFlags(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._setPersonPropertiesForFlags(ii, ui)
+       }
+       _setPersonPropertiesForFlags(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const Ui = this._prop("$stored_person_properties") || {},
+           ei = (null == ii ? void 0 : ii.$set) || ((null == ii ? void 0 : ii.$set_once) ? {} : ii),
+           Ri = null == ii ? void 0 : ii.$set_once,
+           Wi = {};
+         if (Ri)
+           for (const mi in Ri)({}).hasOwnProperty.call(Ri, mi) && (mi in Ui || (Wi[mi] = Ri[mi]));
+         this._set({
+           [Xi]: sR(sR(sR({}, Ui), Wi), ei)
+ ... (156 more added lines; see GitHub link above)
```

#### 477. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10646-L10647` → after: `L10233-L10251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10233-L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10233-L10251) · [Before (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10646-L10647)

```diff
-           set ditheringEnabled(VV) {
-             this._ditheringEnabled !== VV && (this._ditheringEnabled = VV, this._updateParameters())
+         })
+       }
+       constructor(ii, ui) {
+         var Ui;
+         this._configSource = ii, this._getSdkContext = ui, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = om("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted  … [truncated]
+           var ii, ui;
+           this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (ii = this._core) || void 0 === ii || ii.onReconnect(), null === (ui = this._consoleCore) || void 0 === ui || ui.onReconnect())
+         }, this._isLogsEnabled = !!(null === (Ui = ii.get()) || void 0 === Ui ? void 0 : Ui.captureConsoleLogs)
+       }
+       get _isRequestReady() {
+         return !0
+       }
+       _getConsoleLoader() {}
+       _listenForReconnect() {
+         if (!this._listeningForReconnect) {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10649-L10650` → after: `L10253-L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10253-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10253-L10754) · [Before (L10649-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10649-L10650)

```diff
-           get ditheringIntensity() {
-             return this._ditheringIntensity
+           this._window && (pm(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
+         }
+       }
+       _buildCore(ii, ui, Ui, ei) {
+         this._listenForReconnect();
+         const Ri = RD(this._configSource.get(), Ui);
+         return [new Hm(this._createHost(ii, ui), Ri, this._coreLogger, (() => this._getSdkContext()), (ii => ii()), void 0, ei), Ri]
+       }
+       _getCore() {
+         const ii = this._configSource.get();
+         var ui;
+         return this._core && this._resolvedFrom === ii || (null === (ui = this._core) || void 0 === ui || ui.reset(), this._resolvedFrom = ii, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (ii => {
+           this._queue = ii
+         }))), this._core
+       }
+       _getConsoleCore() {
+ ... (486 more added lines; see GitHub link above)
```

#### 479. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10652-L10653` → after: `L10756-L10757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10756-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10756-L10757) · [Before (L10652-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10652-L10653)

```diff
-           set ditheringIntensity(VV) {
-             this._ditheringIntensity !== VV && (this._ditheringIntensity = VV, this._updateParameters())
+           updateConfig(ii, ui) {
+             this._mutableConfigSource.update(ii, ui), this._onConfigUpdated()
```

#### 480. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10655-L10656` → after: `L10759-L10764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10759-L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10759-L10764) · [Before (L10655-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10655-L10656)

```diff
-           get skipFinalColorClamp() {
-             return this._skipFinalColorClamp
+         }
+       },
+       nD = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
```

#### 481. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10658-L10659` → after: `L10766-L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10766-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10766-L10767) · [Before (L10658-L10659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10658-L10659)

```diff
-           set skipFinalColorClamp(VV) {
-             this._skipFinalColorClamp !== VV && (this._skipFinalColorClamp = VV, this._updateParameters())
+           get _persistence() {
+             return this._instance.persistence
```

#### 482. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10661-L10662` → after: `L10769-L10791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10769-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10769-L10791) · [Before (L10661-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10661-L10662)

```diff
-           get applyByPostProcess() {
-             return this._applyByPostProcess
+           get started() {
+             var ii;
+             return !!(null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii ? void 0 : ii.isStarted)
+           }
+           get status() {
+             var ii, ui;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (ii = null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui ? void 0 : ui.status) && void 0 !== ii ? ii : this._recordingSta … [truncated]
+           }
+           constructor(ii) {
+             if (this._instance = ii, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = SP, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
+                 var ii, ui;
+                 if (!(null == uU ? void 0 : uU.visibilityState) || "visible" === uU.visibilityState) return !0;
+                 const Ui = null == Lu || null === (ii = Lu.performance) || void 0 === ii || null === (ui = ii.getEntriesByType) || void 0 === ui ? void 0 : ui.call(ii, "visibility-state");
+                 return !(null == Ui ? void 0 : Ui.length) || Ui.some((ii => "visible" === ii.name))
+               })(), this._onVisibilityChange = () => {
+                 var ii, ui;
+ ... (7 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10664-L10665` → after: `L10793-L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10793-L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10793-L10798) · [Before (L10664-L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10664-L10665)

```diff
-           set applyByPostProcess(VV) {
-             this._applyByPostProcess !== VV && (this._applyByPostProcess = VV, this._updateParameters())
+           dispose() {
+             let {
+               discardBufferedEvents: ii = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             var ui;
+             this._sessionRecordingDisposed = !0, null == uU || null === (ui = uU.removeEventListener) || void 0 === ui || ui.call(uU, "visibilitychange", this._onVisibilityChange), ii ? this._discardRecording(!0) : this.stopRecording()
```

#### 484. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10667-L10707` → after: `L10800-L10826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10800-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10800-L10826) · [Before (L10667-L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10667-L10707)

```diff
-           get isEnabled() {
-             return this._isEnabled
-           }
-           set isEnabled(VV) {
-             this._isEnabled !== VV && (this._isEnabled = VV, this._updateParameters())
-           }
-           _updateParameters() {
-             this.onUpdateParameters.notifyObservers(this)
-           }
-           getClassName() {
-             return "ImageProcessingConfiguration"
-           }
-           prepareDefines(GV) {
-             if ((arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) !== this.applyByPostProcess || !this._isEnabled) return GV.WHITEBALANCE = !1, GV.VIGNETTE = !1, GV.TONEMAPPING = 0, GV.CONTRAST = !1, GV.EXPOSURE = !1, GV.COLORCURVES = !1, GV.COLORGRADING = !1, GV. … [truncated]
-             if (GV.WHITEBALANCE = this._whiteBalanceEnabled, GV.VIGNETTE = this.vignetteEnabled, GV.VIGNETTEBLENDMODEMULTIPLY = this.vignetteBlendMode === VV._VIGNETTEMODE_MULTIPLY, GV.VIGNETTEBLENDMODEOPAQUE = !GV.VIGNETTEBLENDMODEMULTIPLY, this._toneMappingEnabled) switch (this … [truncated]
-               case VV.TONEMAPPING_KHR_PBR_NEUTRAL:
- ... (25 more removed lines; see GitHub link above)
+           get _isRecordingEnabled() {
+             var ii;
+             const ui = !!(null === (ii = this._instance.get_property("$session_recording_remote_config")) || void 0 === ii ? void 0 : ii.enabled),
+               Ui = !this._config.disable_session_recording,
+               ei = this._config.disable_session_recording || this._instance.consent.isOptedOut();
+             return Lu && ui && Ui && !ei
+           }
+           startIfEnabledOrStop(ii) {
+             var ui;
+             if (this._sessionRecordingDisposed) return;
+             if (this._isRecordingEnabled && (null === (ui = this._lazyLoadedSessionRecording) || void 0 === ui ? void 0 : ui.isStarted)) return;
+             const Ui = !hU(Object.assign) && !hU(Array.from);
+             this._isRecordingEnabled && Ui ? (this._lazyLoadAndStart(ii), DP.info("starting")) : (this._recordingStatus = SP, this.stopRecording())
+           }
+           _lazyLoadAndStart(ii) {
+             var ui, Ui;
+ ... (11 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10710-L10713` → after: `L10888-L10958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10888-L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10888-L10958) · [Before (L10710-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10710-L10713)

```diff
-             if (VV.setFloat("exposureLinear", this.exposure), VV.setFloat("contrast", this.contrast), this.colorGradingTexture) {
-               VV.setTexture("txColorTransform", this.colorGradingTexture);
-               const GV = this.colorGradingTexture.getSize().height;
-               VV.setFloat4("colorTransformSettings", (GV - 1) / GV, .5 / GV, GV, this.colorGradingTexture.level)
+           }
+           onRemoteConfig(ii) {
+             const ui = ii.ok ? ii.config : void 0;
+             return ui && "sessionRecording" in ui ? !1 === ui.sessionRecording ? (this._persistRemoteConfig(ui), void this._discardRecording()) : (this._persistRemoteConfig(ui), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingSt … [truncated]
+               [Hu]: !0
+             }), DP.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
+           }
+           log(ii) {
+             let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
+             var Ui;
+             (null === (Ui = this._lazyLoadedSessionRecording) || void 0 === Ui ? void 0 : Ui.log) ? this._lazyLoadedSessionRecording.log(ii, ui): DP.warn("log called before recorder was ready")
+           }
+           get _scriptName() {
+             var ii, ui;
+             const Ui = null === (ii = this._instance) || void 0 === ii || null === (ii = ii.persistence) || void 0 === ii ? void 0 : ii.get_property(Mi);
+             return (null == Ui || null === (ui = Ui.scriptConfig) || void 0 === ui ? void 0 : ui.script) || "lazy-recorder"
+ ... (55 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10716-L10934` → after: `L10964-L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R10964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L10964-L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L10964-L11044) · [Before (L10716-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10716-L10934)

```diff
-           clone() {
-             return OV.b.Clone((() => new VV), this)
-           }
-           serialize() {
-             return OV.b.Serialize(this)
-           }
-           static get VIGNETTEMODE_MULTIPLY() {
-             return this._VIGNETTEMODE_MULTIPLY
-           }
-           static get VIGNETTEMODE_OPAQUE() {
-             return this._VIGNETTEMODE_OPAQUE
-           }
-         }, (() => {
-           const lV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           GV = [(0, iV.g)()], FV = [(0, iV.B)()], IV = [(0, iV.v)("colorGradingTexture")], LV = [(0, iV.B)()], jV = [(0, iV.B)()], RV = [(0, iV.B)()], gV = [(0, iV.B)()], tV = [(0, iV.B)()], aV = [(0, iV.B)()], BV = [(0, iV.B)()], mV = [(0, iV.B)()], DV = [(0, iV.B)()], CV = [(0, … [truncated]
-             kind: "field",
- ... (203 more removed lines; see GitHub link above)
+           tryAddCustomEvent(ii, ui) {
+             var Ui;
+             return !!(null === (Ui = this._lazyLoadedSessionRecording) || void 0 === Ui ? void 0 : Ui.tryAddCustomEvent(ii, ui))
+           }
+           flushBeforeIdentityReset() {
+             var ii, ui;
+             null === (ii = this._lazyLoadedSessionRecording) || void 0 === ii || null === (ui = ii.flushBeforeIdentityReset) || void 0 === ui || ui.call(ii)
+           }
+         }
+       },
+       VD = {
+         autocapture: class extends CS {
+           constructor(ii) {
+             super(new iP(ii)), this.instance = ii
+           }
+         },
+ ... (65 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10936-L10947` → after: `L11046-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11046-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11046-L11064) · [Before (L10936-L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10936-L10947)

```diff
-             },
-             metadata: lV
-           }, cG, pG), (0, kV.k)(null, null, uV, {
-             kind: "field",
-             name: "vignetteWeight",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "vignetteWeight" in VV,
-               get: VV => VV.vignetteWeight,
-               set: (VV, GV) => {
-                 VV.vignetteWeight = GV
+               this._lastLocation = Ui
+             } catch (ui) {
+               cm.error(`Error capturing ${ii} pageview`, ui)
+             }
+           }
+           _isUrlChanging(ii) {
+             var ui, Ui;
+             return !(jU(ii) || !Lu) && (null === (ui = oG(String(ii))) || void 0 === ui ? void 0 : ui.href) !== (null === (Ui = Lu.location) || void 0 === Ui ? void 0 : Ui.href)
+           }
+           _flushPendingPageview() {
+             const ii = this._pendingPageview;
+             if (ii) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 ii()
+               } catch (ii) {
+ ... (3 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L10949-L11518` → after: `L11066-L11067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11066-L11067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11066-L11067) · [Before (L10949-L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L10949-L11518)

```diff
-             },
-             metadata: lV
-           }, aG, BG), (0, kV.k)(null, null, rV, {
-             kind: "field",
-             name: "vignetteColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "vignetteColor" in VV,
-               get: VV => VV.vignetteColor,
-               set: (VV, GV) => {
-                 VV.vignetteColor = GV
-               }
-             },
-             metadata: lV
-           }, mG, DG), (0, kV.k)(null, null, ZV, {
- ... (554 more removed lines; see GitHub link above)
+               this._lastLocation = this._getCurrentLocation()
+             }
```

#### 489. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11520-L11529` → after: `L11069-L11076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11069-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11069-L11076) · [Before (L11520-L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11520-L11529)

```diff
-           return this._scene.forceWireframe
-         }
-         set wireframe(GV) {
-           this.fillMode = GV ? VV.WireFrameFillMode : VV.TriangleFillMode
-         }
-         get pointsCloud() {
-           switch (this._fillMode) {
-             case VV.PointFillMode:
-             case VV.PointListDrawMode:
-               return !0
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const ii = () => {
+               this._capturePageview("popstate")
+             };
+             pm(Lu, "popstate", ii), this._popstateListener = () => {
+               Lu && Lu.removeEventListener("popstate", ii)
+             }
```

#### 490. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11531-L11678` → after: `L11078-L11085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11078-L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11078-L11085) · [Before (L11531-L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11531-L11678)

```diff
-           return this._scene.forcePointsCloud
-         }
-         set pointsCloud(GV) {
-           this.fillMode = GV ? VV.PointFillMode : VV.TriangleFillMode
-         }
-         get fillMode() {
-           return this._fillMode
-         }
-         set fillMode(GV) {
-           this._fillMode !== GV && (this._fillMode = GV, this.pFV(VV.MiscDirtyFlag))
-         }
-         get useLogarithmicDepth() {
-           return this._useLogarithmicDepth
-         }
-         set useLogarithmicDepth(VV) {
-           const GV = this.IFV().JR().getCaps().fragmentDepthSupported;
- ... (132 more removed lines; see GitHub link above)
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const ii = () => {
+               this._capturePageview("hashchange")
+             };
+             pm(Lu, "hashchange", ii), this._hashchangeListener = () => {
+               Lu && Lu.removeEventListener("hashchange", ii)
+             }
```

#### 491. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11680-L11682` → after: `L11087-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11087-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11087-L11090) · [Before (L11680-L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11680-L11682)

```diff
-           if (this.disableColorWrite) {
-             const VV = this._scene.JR();
-             this._cachedColorWriteState = VV.getColorWrite(), VV.setColorWrite(!1)
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
```

#### 492. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11684-L11686` → after: `L11092-L11094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11092-L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11092-L11094) · [Before (L11684-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11684-L11686)

```diff
-           if (0 !== this.depthFunction) {
-             const VV = this._scene.JR();
-             this._cachedDepthFunctionState = VV.getDepthFunction() || 0, VV.setDepthFunction(this.depthFunction)
+           constructor(ii) {
+             var ui;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = ii, this._enabledServerSide = !!(null === (ui = this.instance.persistence) || void 0 === ui ? void 0 : ui.props[Ni]), this.rageclicks = new JS(ii.config.rageclick)
```

#### 493. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11688-L11691` → after: `L11096-L11097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11096-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11096-L11097) · [Before (L11688-L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11688-L11691)

```diff
-         }
-         unbind() {
-           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
-             this._scene.JR().setDepthFunction(this._cachedDepthFunctionState)
+           initialize() {
+             this.startIfEnabled()
```

#### 494. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11693-L11694` → after: `L11099-L11101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11099-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11099-L11101) · [Before (L11693-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11693-L11694)

```diff
-           if (this.disableDepthWrite) {
-             this._scene.JR().setDepthWrite(this._cachedDepthWriteState)
+           get flushIntervalMilliseconds() {
+             let ii = 5e3;
+             return TU(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (ii = this._config.capture_heatmaps.flush_interval_milliseconds), ii
```

#### 495. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11696-L11697` → after: `L11103-L11104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11103-L11104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11103-L11104) · [Before (L11696-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11696-L11697)

```diff
-           if (this.disableColorWrite) {
-             this._scene.JR().setColorWrite(this._cachedColorWriteState)
+           get isEnabled() {
+             return jU(this._config.capture_heatmaps) ? jU(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
```

#### 496. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11699-L11717` → after: `L11106-L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11106-L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11106-L11112) · [Before (L11699-L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11699-L11717)

```diff
-         }
-         getAnimatables() {
-           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
-         }
-         getActiveTextures() {
-           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
-         }
-         hasTexture(VV) {
-           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = VV, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
-         }
-         clone(VV) {
-           return null
-         }
-         _clonePlugins(GV, FV) {
-           const kV = {};
-           if (this._serializePlugins(kV), VV._ParsePlugins(kV, GV, this._scene, FV), this.pluginManager)
- ... (3 more removed lines; see GitHub link above)
+           startIfEnabled() {
+             if (this.isEnabled) {
+               if (this._initialized) return;
+               XP.info("starting..."), this._setupListeners(), this._onVisibilityChange()
+             } else {
+               var ii;
+               clearInterval(null !== (ii = this._flushInterval) && void 0 !== ii ? ii : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 497. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11719-L11725` → after: `L11114-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11114-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11114-L11173) · [Before (L11719-L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11719-L11725)

```diff
-         }
-         getBindedMeshes() {
-           if (this.meshMap) {
-             const VV = [];
-             for (const GV in this.meshMap) {
-               const FV = this.meshMap[GV];
-               FV && VV.push(FV)
+           }
+           onRemoteConfig(ii) {
+             if (!ii.ok) return;
+             const ui = ii.config;
+             if (!("heatmaps" in ui)) return;
+             const Ui = !!ui.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [Ni]: Ui
+             }), this._enabledServerSide = Ui, this.startIfEnabled()
+           }
+           getAndClearBuffer() {
+             const ii = this._buffer;
+             return this._buffer = void 0, ii
+           }
+           _onDeadClick(ii) {
+             QP(ii.originalEvent) && this._onClick(ii.originalEvent, "deadclick")
+ ... (44 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11729-L11827` → after: `L11176-L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11176-L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11176-L11332) · [Before (L11729-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11729-L11827)

```diff
-           return this._scene.meshes.filter((VV => VV.material === this))
-         }
-         forceCompilation(VV, GV, FV, kV) {
-           const iV = {
-               clipPlane: !1,
-               useInstances: !1,
-               ...FV
-             },
-             lV = this.IFV(),
-             fV = this.allowShaderHotSwapping;
-           this.allowShaderHotSwapping = !1;
-           const KV = () => {
-             if (!this._scene || !this._scene.JR()) return;
-             const FV = lV.clipPlane;
-             if (iV.clipPlane && (lV.clipPlane = new XV.c(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
-               let FV = !0,
- ... (83 more removed lines; see GitHub link above)
+           _onClick(ii) {
+             let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
+             var Ui;
+             if (jl(ii.target) || !QP(ii)) return;
+             const ei = this._getProperties(ii, ui);
+             (null === (Ui = this.rageclicks) || void 0 === Ui ? void 0 : Ui.isRageClick(ii.clientX, ii.clientY, (new Date).getTime())) && eG(ol(ii), this.instance.config.rageclick) && this._capture(sR(sR({}, ei), {}, {
+               type: "rageclick"
+             })), this._capture(ei)
+           }
+           _onMouseMove(ii) {
+             !jl(ii.target) && QP(ii) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
+               this._capture(this._getProperties(ii, "mousemove"))
+             }), 500))
+           }
+           _capture(ii) {
+             if (!Lu) return;
+ ... (141 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L11831-L30366` → after: `L11344-L11382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11344-L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11344-L11382) · [Before (L11831-L30366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L11831-L30366)

```diff
-         setPrePassRenderer(VV) {
-           return !1
-         }
-         dispose(VV, GV, FV) {
-           const kV = this.IFV();
-           if (kV.stopAnimation(this), kV.freeProcessedMaterials(), kV.removeMaterial(this), this._eventInfo.forceDisposeTextures = GV, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
-             const VV = this._parentContainer.materials.indexOf(this);
-             VV > -1 && this._parentContainer.materials.splice(VV, 1), this._parentContainer = null
-           }
-           if (!0 !== FV)
-             if (this.meshMap)
-               for (const iV in this.meshMap) {
-                 const VV = this.meshMap[iV];
-                 this._disposeMeshResources(VV)
-               } else {
-                 const VV = kV.meshes;
- ... (18520 more removed lines; see GitHub link above)
+       },
+       HD = {
+         exceptionObserver: class {
+           constructor(ii) {
+             var ui;
+             this._startCapturing = () => {
+               var ii;
+               if (!Lu || !this.isEnabled || !(null === (ii = IU.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.errorWrappingFunctions)) return;
+               const ui = IU.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 Ui = IU.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 ei = IU.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ui(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Ui(this.captureExceptio … [truncated]
+               } catch (ii) {
+                 uP.error("failed to start", ii), this._stopCapturing()
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30368-L30370` → after: `L11384-L11385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11384-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11384-L11385) · [Before (L30368-L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30368-L30370)

```diff
-           const lV = kV.hasThinInstances || "InstancedMesh" === kV.getClassName() || "InstancedLinesMesh" === kV.getClassName() || FV.getCaps().instancedArrays && kV.instances.length > 0;
-           for (let VV = 0, GV = this._isReadyForMeshStage; VV < GV.length; VV++) {
-             GV[VV].action(kV, lV) || (iV = !1)
+           get isEnabled() {
+             return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
```

#### 501. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30372-L30383` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11387-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11387-L11388) · [Before (L30372-L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30372-L30383)

```diff
-           if (!GV) continue;
-           const fV = kV.material || this.defaultMaterial;
-           if (fV)
-             if (fV._storeEffectOnSubMeshes)
-               for (const VV of kV.jFV) {
-                 const GV = VV.nFV();
-                 GV && GV.hasRenderTargetTextures && null != GV.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(GV) && (this._processedMaterials.push(GV), this._materialsRenderTargets.concatWithNoDuplicate(GV.getRenderTargetTextures()))
-               } else fV.hasRenderTargetTextures && null != fV.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(fV) && (this._processedMaterials.push(fV), this._materialsRenderTargets.concatWithNoDuplicate(fV.getRenderTargetTextures()))
-         }
-         if (GV) {
-           for (VV = 0; VV < this._materialsRenderTargets.length; ++VV) {
-             this._materialsRenderTargets.data[VV].isReadyForRendering() || (iV = !1)
+           startIfEnabledOrStop() {
+             this.isEnabled ? (uP.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
```

#### 502. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30385-L30386` → after: `L11390-L11395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11390-L11395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11390-L11395) · [Before (L30385-L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30385-L30386)

```diff
-           for (VV = 0; VV < this.customRenderTargets.length; ++VV) {
-             this.customRenderTargets[VV].isReadyForRendering() || (iV = !1)
+           _loadScript(ii) {
+             var ui, Ui, ei;
+             (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.errorWrappingFunctions) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "exception-a … [truncated]
+               if (ui) return uP.error("failed to load script", ui);
+               ii()
+             }))
```

#### 503. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30388-L30543` → after: `L11397-L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11397-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11397-L11399) · [Before (L30388-L30543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30388-L30543)

```diff
-         }
-         for (VV = 0; VV < this.geometries.length; VV++) {
-           2 === this.geometries[VV].delayLoadState && (iV = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const lV of this.activeCameras) lV.isReady(!0) || (iV = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (iV = !1));
-         for (const lV of this.RFV) lV.isReady() || (iV = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const lV of this.proceduralTextures) lV.isReady() || (iV = !1);
-         if (this.layers)
-           for (const lV of this.layers) lV.isReady() || (iV = !1);
-         if (this.effectLayers)
-           for (const lV of this.effectLayers) lV.isLayerReady() || (iV = !1);
-         for (const lV of this._isReadyChecks) lV.isReady() || (iV = !1);
-         return FV.areAllEffectsReady() || (iV = !1), FV.currentRenderPassId = kV, iV
- ... (140 more removed lines; see GitHub link above)
+           _stopCapturing() {
+             var ii, ui, Ui;
+             null === (ii = this._unwrapOnError) || void 0 === ii || ii.call(this), this._unwrapOnError = void 0, null === (ui = this._unwrapUnhandledRejection) || void 0 === ui || ui.call(this), this._unwrapUnhandledRejection = void 0, null === (Ui = this._unwrapConsoleError) ||  … [truncated]
```

#### 504. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30545-L30594` → after: `L11401-L11406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11401-L11406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11401-L11406) · [Before (L30545-L30594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30545-L30594)

```diff
-           VV._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), VV.parent || VV._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(VV), GV
-       }
-       removeSkeleton(VV) {
-         const GV = this.skeletons.indexOf(VV);
-         return -1 !== GV && (this.skeletons.splice(GV, 1), this.onSkeletonRemovedObservable.notifyObservers(VV), this._executeActiveContainerCleanup(this._activeSkeletons)), GV
-       }
-       removeMorphTargetManager(VV) {
-         const GV = this.morphTargetManagers.indexOf(VV);
-         return -1 !== GV && this.morphTargetManagers.splice(GV, 1), GV
-       }
-       removeLight(VV) {
-         const GV = this.lights.indexOf(VV);
-         if (-1 !== GV) {
-           for (const GV of this.meshes) GV._removeLightSource(VV, !1);
- ... (34 more removed lines; see GitHub link above)
+           onRemoteConfig(ii) {
+             if (!ii.ok) return;
+             const ui = ii.config;
+             "autocaptureExceptions" in ui && (this._remoteEnabled = !!ui.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
+               [yi]: this._remoteEnabled
+             }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
```

#### 505. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30596-L30726` → after: `L11408-L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11408-L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11408-L11687) · [Before (L30596-L30726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30596-L30726)

```diff
-           VV._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(VV), GV
-       }
-       removeActionManager(VV) {
-         const GV = this.actionManagers.indexOf(VV);
-         return -1 !== GV && this.actionManagers.splice(GV, 1), GV
-       }
-       removeTexture(VV) {
-         const GV = this.textures.indexOf(VV);
-         return -1 !== GV && this.textures.splice(GV, 1), this.onTextureRemovedObservable.notifyObservers(VV), GV
-       }
-       removeFrameGraph(VV) {
-         const GV = this.frameGraphs.indexOf(VV);
-         return -1 !== GV && this.frameGraphs.splice(GV, 1), this.onFrameGraphRemovedObservable.notifyObservers(VV), GV
-       }
- ... (115 more removed lines; see GitHub link above)
+           onConfigChange() {
+             this._config = this._requiredConfig()
+           }
+           captureException(ii) {
+             try {
+               var ui, Ui, ei;
+               const Ri = null !== (ui = null == ii || null === (Ui = ii.$exception_list) || void 0 === Ui || null === (Ui = Ui[0]) || void 0 === Ui ? void 0 : Ui.type) && void 0 !== ui ? ui : "Exception";
+               if (this._rateLimiter.consumeRateLimit(Ri)) return void uP.info("Skipping exception capture because of client rate limiting.", {
+                 exception: Ri
+               });
+               null === (ei = this._instance.exceptions) || void 0 === ei || ei.sendExceptionEvent(ii)
+             } catch (ii) {}
+           }
+         },
+         exceptions: class {
+           constructor(ii) {
+ ... (264 more added lines; see GitHub link above)
```

#### 506. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30909-L30975` → after: `L11690-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11690-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11690-L11805) · [Before (L30909-L30975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30909-L30975)

```diff
-         return null
-       }
-       getNodeById(VV) {
-         const GV = this.getMeshById(VV);
-         if (GV) return GV;
-         const FV = this.getTransformNodeById(VV);
-         if (FV) return FV;
-         const kV = this.getLightById(VV);
-         if (kV) return kV;
-         const iV = this.getCameraById(VV);
-         if (iV) return iV;
-         const lV = this.getBoneById(VV);
-         return lV || null
-       }
-       getNodeByName(VV) {
-         const GV = this.getMeshByName(VV);
- ... (51 more removed lines; see GitHub link above)
+       },
+       ED = sR({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(ii) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = ii
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(ii) {
+             if (!ii.ok) return;
+             const ui = ii.config;
+             if ("productTours" in ui) {
+ ... (100 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30978-L30985` → after: `L11808-L12016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L11808-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L11808-L12016) · [Before (L30978-L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30978-L30985)

```diff
-         return null
-       }
-       getMorphTargetByName(VV) {
-         for (let GV = 0; GV < this.morphTargetManagers.length; ++GV) {
-           const FV = this.morphTargetManagers[GV];
-           for (let GV = 0; GV < FV.numTargets; ++GV) {
-             const kV = FV.getTarget(GV);
-             if (kV.name === VV) return kV
+       }, jD),
+       fD = {
+         siteApps: class {
+           constructor(ii) {
+             this._instance = ii, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(ii, ui) {
+             if (!ui) return;
+             const Ui = this.globalsForEvent(ui);
+             this._bufferedInvocations.push(Ui), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var ii;
+ ... (193 more added lines; see GitHub link above)
```

#### 508. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30988-L30993` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12019-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12019-L12053) · [Before (L30988-L30993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30988-L30993)

```diff
-         return null
-       }
-       getPostProcessByName(VV) {
-         for (let GV = 0; GV < this.postProcesses.length; ++GV) {
-           const FV = this.postProcesses[GV];
-           if (FV.name === VV) return FV
+       },
+       ND = {
+         tracingHeaders: class {
+           constructor(ii) {
+             this._instance = ii, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const ii = this._syncHostnamesForPatch();
+               var ui, Ui;
+               ii ? (hU(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ui = IU.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.tracingHeadersPatchFns) || void 0 === ui ? void 0 : ui._patchXHR(ii, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(ii) {
+             var ui, Ui, ei;
+             (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.tracingHeadersPatchFns) ? ii(): null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 509. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L30995-L31018` → after: `L12055-L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12055-L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12055-L12083) · [Before (L30995-L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L30995-L31018)

```diff
-         return null
-       }
-       isActiveMesh(VV) {
-         return -1 !== this._activeMeshes.indexOf(VV)
-       }
-       get uid() {
-         return this._uid || (this._uid = kV.f.RandomId()), this._uid
-       }
-       addExternalData(VV, GV) {
-         return this._externalData || (this._externalData = new yV), this._externalData.add(VV, GV)
-       }
-       getExternalData(VV) {
-         return this._externalData ? this._externalData.get(VV) : null
-       }
-       getOrAddExternalDataWithFactory(VV, GV) {
-         return this._externalData || (this._externalData = new yV), this._externalData.getOrAddWithFactory(VV, GV)
- ... (8 more removed lines; see GitHub link above)
+       },
+       yD = sR({
+         surveys: class extends hP {
+           constructor(ii) {
+             var ui;
+             super(new VP(ii), (ui = ii, {
+               get projectToken() {
+                 return ui.config.token
+               },
+               kv: new nP(ui)
+             })), this._instance = ii
+           }
+           _sendSurveysRequest(ii, ui) {
+             const Ui = ui.query ? hv(ii, ui.query) : ii;
+             return new Promise((ii => {
+               var ei;
+ ... (13 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31023-L31037` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12086-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12086-L12090) · [Before (L31023-L31037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31023-L31037)

```diff
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(VV) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== VV && (VV && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = VV)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let VV = 0; VV < this.activeCameras.length; VV++) {
-             const GV = this.activeCameras[VV];
-             GV && GV._activeMeshes && GV._activeMeshes.dispose()
+       }, jD),
+       KD = {
+         toolbar: class {
+           constructor(ii) {
+             this.instance = ii
```

#### 511. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31039-L31044` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12092-L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12092-L12093) · [Before (L31039-L31044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31039-L31044)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let VV = 0; VV < this.textures.length; VV++) {
-             const GV = this.textures[VV];
-             GV && GV.renderList && GV.freeRenderingGroups()
+           _setToolbarState(ii) {
+             IU.ph_toolbar_state = ii
```

#### 512. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31046-L31078` → after: `L12095-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12095-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12095-L12152) · [Before (L31046-L31078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31046-L31078)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           GV = arguments.length > 1 ? arguments[1] : void 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0,
-           kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const fV = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (17 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var ii;
+             return null !== (ii = IU.ph_toolbar_state) && void 0 !== ii ? ii : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var ei, Ri;
+             if (Lm(this.instance.config)) return !1;
+             if (!Lu || !uU) return !1;
+             ii = null !== (ei = ii) && void 0 !== ei ? ei : Lu.location, Ui = null !== (Ri = Ui) && void 0 !== Ri ? Ri : Lu.history;
+             try {
+ ... (42 more added lines; see GitHub link above)
```

#### 513. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31080-L31093` → after: `L12154-L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12154-L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12154-L12164) · [Before (L31080-L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31080-L31093)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = lV, this._skipEvaluateActiveMeshesCompletely = VV, kV)
-               for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._freeze();
-             GV && GV()
-           } else FV && FV("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let VV = 0; VV < this.meshes.length; VV++) {
-           const GV = this.meshes[VV];
-           GV._internalAbstractMeshDataInfo && (GV._internalAbstractMeshDataInfo._isActive = !1)
+             return !0
+           }
+           _loadEditor(ii) {
+             return this.loadToolbar(ii)
+           }
+           maybeLoadEditor() {
+             let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(ii, ui, Ui)
+           }
```

#### 514. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31095-L31111` → after: `L12166-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12166-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12166-L12207) · [Before (L31095-L31111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31095-L31111)

```diff
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
-           const VV = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
-           for (const GV of VV) GV.objectRenderer._unfreezeActiveMeshes()
-         } else
-           for (let VV = 0; VV < this._activeMeshes.length; VV++) this._activeMeshes.data[VV]._unFreeze();
-         return this._activeMeshesFrozen = !1, this
-       }
-       _executeActiveContainerCleanup(VV) {
-         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => VV.dispose()))
-       }
-       _evaluateActiveMeshes() {
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
-         if (this._activeMeshesFrozen && this._activeMeshes.length) {
-           if (!this._skipEvaluateActiveMeshesCompletely) {
-             const VV = this._activeMeshes.length;
-             for (let GV = 0; GV < VV; GV++) {
- ... (1 more removed lines; see GitHub link above)
+       },
+       cD = sR({
+         experiments: class ii {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(ui) {
+             var Ui = this;
+             this._instance = ui, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+               let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+               Ui.getWebExperiments((ui => {
+                 ii._logInfo("retrieved web experiments from the server"), Ui._flagToExperiments = new Map, ui.forEach((ui => {
+                   if (ui.feature_flag_key) {
+                     var ei;
+                     Ui._flagToExperiments && (ii._logInfo("setting flag key ", ui.feature_flag_key, " to web experiment ", ui), null === (ei = Ui._flagToExperiments) || void 0 === ei || ei.set(ui.feature_flag_key, ui));
+                     const Ri = Ui._instance.getFeatureFlag(ui.feature_flag_key);
+ ... (26 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31114-L31141` → after: `L12210-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12210-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12210-L12248) · [Before (L31114-L31141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31114-L31141)

```diff
-           if (this._activeParticleSystems) {
-             const VV = this._activeParticleSystems.length;
-             for (let GV = 0; GV < VV; GV++) this._activeParticleSystems.data[GV].animate()
-           }
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let iV = 0, lV = this._beforeEvaluateActiveMeshStage; iV < lV.length; iV++) {
-           lV[iV].action()
-         }
-         const VV = this.getActiveMeshCandidates(),
-           GV = VV.length,
-           FV = HV.b.Enabled,
-           kV = this.customLODSelector;
-         for (let iV = 0; iV < GV; iV++) {
- ... (12 more removed lines; see GitHub link above)
+           previewWebExperiment() {
+             const ui = ii.getWindowLocation();
+             if (null == ui ? void 0 : ui.search) {
+               const Ui = FG(null == ui ? void 0 : ui.search, "__experiment_id"),
+                 ei = FG(null == ui ? void 0 : ui.search, "__experiment_variant");
+               Ui && ei && (ii._logInfo(`previewing web experiments ${Ui} && ${ei}`), this.getWebExperiments((ii => {
+                 this._showPreviewWebExperiment(parseInt(Ui), ei, ii)
+               }), !1, !0))
+             }
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(ii, ui, Ui) {
+             if (this._config.disable_web_experiments && !Ui) return ii([]);
+             const ei = this._instance.get_property("$web_experiments");
+ ... (23 more added lines; see GitHub link above)
```

#### 516. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31144-L31151` → after: `L12252-L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12252-L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12252-L12287) · [Before (L31144-L31151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31144-L31151)

```diff
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let VV = 0; VV < this.RFV.length; VV++) {
-             const GV = this.RFV[VV];
-             if (!GV.isStarted() || !GV.emitter) continue;
-             const FV = GV.emitter;
-             FV.position && !FV.isEnabled() || (this._activeParticleSystems.push(GV), GV.animate(), this._renderingManager.dispatchParticles(GV))
+           static getWindowLocation() {
+             return null == Lu ? void 0 : Lu.location
+           }
+           static _matchUTMConditions(ii) {
+             var ui;
+             if (jU(ii.conditions) || jU(null === (ui = ii.conditions) || void 0 === ui ? void 0 : ui.utm)) return !0;
+             const Ui = wG();
+             if (Ui.utm_source) {
+               var ei, Ri, Wi, mi, li, Gi, Ii, vi;
+               const ui = !(null === (ei = ii.conditions) || void 0 === ei || null === (ei = ei.utm) || void 0 === ei ? void 0 : ei.utm_campaign) || (null === (Ri = ii.conditions) || void 0 === Ri || null === (Ri = Ri.utm) || void 0 === Ri ? void 0 : Ri.utm_campaign) == Ui.utm_cam … [truncated]
+                 Si = !(null === (Wi = ii.conditions) || void 0 === Wi || null === (Wi = Wi.utm) || void 0 === Wi ? void 0 : Wi.utm_source) || (null === (mi = ii.conditions) || void 0 === mi || null === (mi = mi.utm) || void 0 === mi ? void 0 : mi.utm_source) == Ui.utm_source,
+                 Pi = !(null === (li = ii.conditions) || void 0 === li || null === (li = li.utm) || void 0 === li ? void 0 : li.utm_medium) || (null === (Gi = ii.conditions) || void 0 === Gi || null === (Gi = Gi.utm) || void 0 === Gi ? void 0 : Gi.utm_medium) == Ui.utm_medium,
+                 Di = !(null === (Ii = ii.conditions) || void 0 === Ii || null === (Ii = Ii.utm) || void 0 === Ii ? void 0 : Ii.utm_term) || (null === (vi = ii.conditions) || void 0 === vi || null === (vi = vi.utm) || void 0 === vi ? void 0 : vi.utm_term) == Ui.utm_term;
+               return ui && Pi && Di && Si
+             }
+             return !1
+ ... (20 more added lines; see GitHub link above)
```

#### 517. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31155-L31168` → after: `L12290-L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12290-L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12290-L12392) · [Before (L31155-L31168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31155-L31168)

```diff
-       }
-       _prepareSkeleton(VV) {
-         this._skeletonsEnabled && VV.skeleton && (this._activeSkeletons.pushNoDuplicate(VV.skeleton) && (VV.skeleton.prepare(), this._activeBones.addCount(VV.skeleton.bones.length, !1)), VV.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(VV) && this.frameG … [truncated]
-       }
-       _activeMesh(VV, GV) {
-         this._prepareSkeleton(GV);
-         let FV = VV.hasInstances || VV.isAnInstance || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || GV.yE;
-         if (GV && GV.jFV && GV.jFV.length > 0) {
-           const kV = this.getActiveSubMeshCandidates(GV),
-             iV = kV.length;
-           FV = FV || 1 === iV;
-           for (let lV = 0; lV < iV; lV++) {
-             const iV = kV.data[lV];
-             this._evaluateSubMesh(iV, GV, VV, FV)
+       }, jD),
+       oD = {
+         conversations: class {
+           constructor(ii) {
+             this._instance = ii, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(ii) {
+             if (this._instance.config.disable_conversations) return;
+             if (this._remoteConfigSuccessful = ii.ok, !ii.ok) return;
+             const ui = ii.config.conversations;
+             jU(ui) || (HU(ui) ? this._isConversationsEnabled = ui : (this._isConversationsEnabled = ui.enabled, this._remoteConfig = ui), this.loadIfEnabled())
+           }
+           reset() {
+ ... (87 more added lines; see GitHub link above)
```

#### 518. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31170-L31224` → after: `L12394-L12398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12394-L12398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12394-L12398) · [Before (L31170-L31224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31170-L31224)

```diff
-         }
-       }
-       updateTransformMatrix(VV) {
-         const GV = this.activeCamera;
-         if (GV)
-           if (GV._renderingMultiview) {
-             const FV = GV._rigCameras[0],
-               kV = GV._rigCameras[1];
-             this.setTransformMatrix(FV.getViewMatrix(), FV.getProjectionMatrix(VV), kV.getViewMatrix(), kV.getProjectionMatrix(VV))
-           } else this.setTransformMatrix(GV.getViewMatrix(), GV.getProjectionMatrix(VV))
-       }
-       _bindFrameBuffer(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (VV && VV._multiviewTexture ? VV._multiviewTexture._bindFrameBuffer() : VV && VV.outputRenderTarget ? VV.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(VV) {
- ... (39 more removed lines; see GitHub link above)
+           restoreFromUrlToken() {
+             var ii = this;
+             return MU((function*() {
+               return ii._conversationsManager ? ii._conversationsManager.restoreFromUrlToken() : (UD.warn(eD), null)
+             }))()
```

#### 519. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31226-L31232` → after: `L12400-L12402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12400-L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12400-L12402) · [Before (L31226-L31232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31226-L31232)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const GV = this.getBoundingBoxRenderer?.();
-             GV && !VV && (VV = GV.renderList.length > 0 ? GV.renderList.data.slice() : [], VV.length = GV.renderList.length);
-             for (let VV = 0, FV = this._cameraDrawRenderTargetStage; VV < FV.length; VV++) {
-               lV = FV[VV].action(this.activeCamera) || lV
-             }
-             GV && VV && (GV.renderList.data = VV, GV.renderList.length = VV.length)
+           getCurrentTicketId() {
+             var ii, ui;
+             return null !== (ii = null === (ui = this._conversationsManager) || void 0 === ui ? void 0 : ui.getCurrentTicketId()) && void 0 !== ii ? ii : null
```

#### 520. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31234-L31308` → after: `L12404-L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12404-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12404-L12406) · [Before (L31234-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31234-L31308)

```diff
-           this._intermediateRendering = !1
-         }
-         lV && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || VV._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let kV = 0, KV = this._beforeCameraDrawStage; kV < KV.length; kV++) {
-           KV[kV].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const fV = iV.snapshotRendering && 1 === iV.snapshotRenderingMode;
-         fV && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !fV), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let kV = 0, KV = this._afterCameraDrawStage; kV < KV.length; kV++) {
-           KV[kV].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !VV._multiviewTexture) {
-           const GV = VV.outputRenderTarget ? VV.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(VV.isIntermediate, GV)
-         }
- ... (59 more removed lines; see GitHub link above)
+           getWidgetSessionId() {
+             var ii, ui;
+             return null !== (ii = null === (ui = this._conversationsManager) || void 0 === ui ? void 0 : ui.getWidgetSessionId()) && void 0 !== ii ? ii : null
```

#### 521. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31310-L31337` → after: `L12408-L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12408-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12408-L12414) · [Before (L31310-L31337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31310-L31337)

```diff
-       }
-       resetDrawCache(VV) {
-         if (this.meshes)
-           for (const GV of this.meshes) GV.resetDrawCache(VV)
-       }
-       _renderWithFrameGraph() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           GV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, VV)
-           for (const FV of this.cameras)
-             if (FV.update(), 0 !== FV.cameraRigMode)
-               for (let VV = 0; VV < FV._rigCameras.length; VV++) FV._rigCameras[VV].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(GV)
-         } finally {
- ... (12 more removed lines; see GitHub link above)
+           _onIdentityChanged() {
+             var ii;
+             null === (ii = this._conversationsManager) || void 0 === ii || ii.setIdentity()
+           }
+           _onIdentityCleared() {
+             var ii;
+             null === (ii = this._conversationsManager) || void 0 === ii || ii.clearIdentity()
```

#### 522. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31345-L31353` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12417-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12417-L12429) · [Before (L31345-L31353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31345-L31353)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const GV = this.getActiveMeshCandidates(),
-             FV = GV.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let VV = 0; VV < FV; VV++) {
-                 const FV = GV.data[VV];
-                 FV._internalAbstractMeshDataInfo._wasActiveLastFrame && FV.computeWorldMatrix()
+       },
+       FD = {
+         logs: class extends SD {
+           constructor(ii) {
+             super({
+               get() {
+                 var ui;
+                 return null == ii || null === (ui = ii.config) || void 0 === ui ? void 0 : ui.logs
+               },
+               captureHintKey: ai,
+               get remoteConfigWillArrive() {
+                 var ui, Ui;
+                 return !(null === (ui = ii._shouldDisableFlags) || void 0 === ui ? void 0 : ui.call(ii)) || !!(null === (Ui = IU._POSTHOG_REMOTE_CONFIG) || void 0 === Ui || null === (Ui = Ui[ii.config.token]) || void 0 === Ui ? void 0 : Ui.config)
```

#### 523. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31355-L31370` → after: `L12431-L12445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12431-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12431-L12445) · [Before (L31355-L31370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31355-L31370)

```diff
-             if (this.particlesEnabled) {
-               const VV = this._activeParticleSystems.length;
-               for (let GV = 0; GV < VV; GV++) this._activeParticleSystems.data[GV].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let kV = 0; kV < FV; kV++) {
-               const FV = GV.data[kV];
-               FV._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, FV.isBlocked || (this._totalVertices.addCount(FV.getTotalVertices(), !1), FV.isReady() && FV.isEnabled() && !FV.ZX.hasAZeroComponent && (FV.computeWorldMatrix(VV), FV.actionManager && FV.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let VV = 0; VV < this.RFV.length; VV++) {
-                 const GV = this.RFV[VV];
-                 if (!GV.isStarted() || !GV.emitter) continue;
-                 const FV = GV.emitter;
-                 FV.position && !FV.isEnabled() || (this._activeParticleSystems.push(GV), GV.animate())
+             }, (() => function(ii) {
+               var ui;
+               const Ui = {};
+               if (Ui.distinctId = ii.get_distinct_id(), ii.sessionManager) {
+                 const {
+                   sessionId: ui,
+                   windowId: ei,
+                   sessionStartTimestamp: Ri,
+                   lastActivityTimestamp: Wi
+                 } = ii.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 Ui.sessionId = ui, Ui.windowId = ei, jU(Ri) || (Ui.sessionStartTimestamp = Ri), jU(Wi) || (Ui.lastActivityTimestamp = Wi)
+               }
+               if ((null == IU || null === (ui = IU.location) || void 0 === ui ? void 0 : ui.href) && (Ui.currentUrl = ii.config.disable_capture_url_hashes ? PR(IU.location.href) : IU.location.href), ii.featureFlags) {
+                 const ui = ii.featureFlags.getFlags();
+                 ui && ui.length > 0 && (Ui.activeFeatureFlags = ui)
```

#### 524. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31374-L31420` → after: `L12473-L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12473-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12473-L12533) · [Before (L31374-L31420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31374-L31420)

```diff
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, VV._shouldRender()) {
-           if (this._renderId++, this.activeCamera = GV, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), VV.render(FV, kV)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.gFV) return;
-         const FV = this._renderingMeshEvaluationDepth;
- ... (31 more removed lines; see GitHub link above)
+       },
+       xD = {
+         metrics: class {
+           constructor(ii) {
+             this._instance = ii, this._logger = om("[metrics]"), this._disposed = !1
+           }
+           initialize() {
+             this.onConfigChange()
+           }
+           onConfigChange() {
+             var ii;
+             if (this._disposed) return;
+             const ui = !!(null === (ii = this._instance.config.metrics) || void 0 === ii ? void 0 : ii.network);
+             ui && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (ii => {
+               let ui = !0;
+               const Ui = () => ui ? (ii => {
+ ... (45 more added lines; see GitHub link above)
```

#### 525. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31422` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12535) · [Before (L31422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31422)

```diff
-             kV.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             return this._core.flush().catch((ii => this._logger.error("PostHog metrics flush failed:", ii)))
```

#### 526. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31424-L31426` → after: `L12537-L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12537-L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12537-L12539) · [Before (L31424-L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31424-L31426)

```diff
-           this._engine.currentRenderPassId = VV?.renderPassId ?? 0, this.activeCamera = VV, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let GV = 0, FV = this._beforeClearStage; GV < FV.length; GV++) {
-             FV[GV].action()
+           reset() {
+             var ii;
+             null === (ii = this._core) || void 0 === ii || ii.reset()
```

#### 527. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31428-L31430` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12541-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12541-L12543) · [Before (L31428-L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31428-L31430)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let GV = 0, FV = this._gatherRenderTargetsStage; GV < FV.length; GV++) {
-             FV[GV].action(this._renderTargets)
+           dispose() {
+             var ii, ui;
+             this._disposed = !0, null === (ii = this._stopNetworkMetrics) || void 0 === ii || ii.call(this), this._stopNetworkMetrics = void 0, null === (ui = this._core) || void 0 === ui || ui.reset()
```

#### 528. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31432-L31436` → after: `L12545-L12558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12545-L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12545-L12558) · [Before (L31432-L31436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31432-L31436)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let GV = 0; GV < this.activeCameras.length; GV++) this._processSubCameras(this.activeCameras[GV], GV > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           _createHost() {
+             const ii = this._instance,
+               ui = this;
+             return {
+               get isDisabled() {
+                 return !1
+               },
+               get optedOut() {
+                 return !ii.is_capturing()
+               },
+               _sendMetricsBatch: ii => ui._sendMetricsBatch(ii),
+               getLibraryId: () => Wi.LIB_NAME,
+               getLibraryVersion: () => Wi.LIB_VERSION
+             }
```

#### 529. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31438-L31446` → after: `L12560-L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12560-L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12560-L12604) · [Before (L31438-L31446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31438-L31446)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let FV = 0, kV = this._afterRenderStage; FV < kV.length; FV++) {
-           kV[FV].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let VV = 0; VV < this._toBeDisposed.length; VV++) {
-             const GV = this._toBeDisposed[VV];
-             GV && GV.dispose()
+           _sendMetricsBatch(ii, ui) {
+             return new Promise((Ui => {
+               let ei = !1;
+               const Ri = ii => {
+                   ei || (ei = !0, clearTimeout(Wi), Ui(ii))
+                 },
+                 Wi = setTimeout((() => Ri({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(sR(sR({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: ii,
+                 compression: "best-available",
+                 batchKey: "metrics"
+ ... (29 more added lines; see GitHub link above)
```

#### 530. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31473-L31488` → after: `L12607-L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12607-L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12607-L12765) · [Before (L31473-L31488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31473-L31488)

```diff
-         this.detachControl();
-         const GV = this._engine.getInputElement?.();
-         if (GV)
-           for (let lV = 0; lV < this.cameras.length; lV++) this.cameras[lV].detachControl();
-         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (VV => VV.dispose(!0))), this._disp … [truncated]
-         const FV = this.cameras;
-         this._disposeList(FV), this._disposeList(this.RFV), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multiv … [truncated]
-         let kV = this._engine.scenes.indexOf(this);
-         if (kV > -1 && this._engine.scenes.splice(kV, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, eV.g)(), oV.e._LastCreatedScene === this) {
-           oV.e._LastCreatedScene = null;
-           let VV = oV.e.Instances.length - 1;
-           for (; VV >= 0;) {
-             const GV = oV.e.Instances[VV];
-             if (GV.scenes.length > 0) {
-               oV.e._LastCreatedScene = GV.scenes[this._engine.scenes.length - 1];
-               break
+       },
+       aD = {
+         webMCP: class {
+           constructor(ii) {
+             this._instance = ii, this._isPatched = !1
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           startIfEnabled() {
+             if (!this._instance.config.capture_webmcp || this._isPatched) return;
+             const ii = null == uU ? void 0 : uU.modelContext;
+             if (!ii || !tU(ii.registerTool)) return;
+             const ui = OD.get(ii);
+             if (ui) return ui.instances.add(this._instance), void(this._isPatched = !0);
+             const Ui = {
+ ... (143 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L31493-L31852` → after: `L12769-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R12769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L12769-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L12769-L12783) · [Before (L31493-L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/333.js#L31493-L31852)

```diff
-         kV = this._engine._virtualScenes.indexOf(this), kV > -1 && this._engine._virtualScenes.splice(kV, 1), this._engine.wipeCaches(!0), this.MFV.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
-       }
-       _disposeList(VV, GV) {
-         const FV = VV.slice(0);
-         GV = GV ?? (VV => VV.dispose());
-         for (const kV of FV) GV(kV);
-         VV.length = 0
-       }
-       get gFV() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let VV = 0; VV < this.meshes.length; VV++) {
-           const GV = this.meshes[VV].geometry;
-           GV && GV.clearCachedData()
-         }
- ... (344 more removed lines; see GitHub link above)
+       };
+     bS.__defaultExtensionClasses = sR({}, sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR(sR({}, jD), nD), VD), HD), ED), fD), yD), ND), KD), cD), oD), FD), xD), aD));
+     const AD = function() {
+       Wi.SDK_DIST_CHANNEL = "npm";
+       const ii = hS[oS] = new bS;
+       return function() {
+         function ii() {
+           ii.done || (ii.done = !0, cv = !1, xm(hS, (function(ii) {
+             ii._dom_loaded()
+           })))
+         }(null == uU ? void 0 : uU.addEventListener) ? "complete" === uU.readyState ? ii() : pm(uU, "DOMContentLoaded", ii, {
+           capture: !1
+         }): Lu && cm.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), ii
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   43845: (VV, GV, FV) => {
+   42961: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L6)

```diff
-       default: () => rF
+       playDocsSound: () => Gi
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L281` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L8-L36) · [Before (L8-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L8-L281)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV);
-     const fV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       KV = 3e3;
- 
-     function yV(VV) {
-       return VV.down && VV.inPlay && !VV.bound
-     }
- 
-     function IV(VV, GV) {
-       let FV = 0,
-         kV = VV.length;
-       for (; FV < kV;) {
-         const iV = FV + kV >> 1;
-         VV[iV].atMs <= GV ? FV = iV + 1 : kV = iV
- ... (258 more removed lines; see GitHub link above)
+     var ei = Ui(8195),
+       Ri = Ui(13801),
+       Wi = Ui(1478),
+       mi = Ui(13794);
+     const li = new Map;
+ 
+     function Gi(ii, ui, Ui, Gi, Ii) {
+       let vi, Si = 0;
+       if (ui) vi = new ei.Howl({
+         src: [`${Wi.clientSideServerUrls.staticUrl}/sounds/music/${ii}.mp3`],
+         html5: !0,
+         volume: Ui
+       });
+       else {
+         const ui = (0, Ri.n)(ii);
+         Si = ui.ms / 1e3, vi = li.get(ii), vi || (vi = new ei.Howl({
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L283-L284` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L38-L39) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L283-L284)

```diff
-         onPointerUp: VV => {
-           null !== pV.current && (GV.seekToPosition(uV(VV.clientX).positionMs), pV.current = null)
+         Qi = () => {
+           Ii.onPlay(Di())
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L286-L287` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L41-L42) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L286-L287)

```diff
-         onPointerCancel: () => {
-           pV.current = null, cV(null)
+         zi = () => {
+           Xi(!1)
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L289-L290` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L44-L45) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L289-L290)

```diff
-         onPointerLeave: () => {
-           cV(null)
+         Yi = (ui, Ui) => {
+           console.error(`Could not play docs sound ${ii}`, Ui), Xi(!0)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L573-L577` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L48) · [Before (L573-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L573-L577)

```diff
-           const FV = iV[VV];
-           void 0 !== FV && (kV.push({
-             startMs: FV.sinceMs,
-             endMs: Math.min(GV, FV.sinceMs + 6e4)
-           }), delete iV[VV])
+           ui || li.get(ii) !== vi || (li.delete(ii), vi.unload()), Yi(Ui, ei)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L579-L1154` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L50-L52) · [Before (L579-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L579-L1154)

```diff
-       let fV = 0;
-       const KV = VV => {
-         for (; fV < FV.length && FV[fV].startMs <= VV; fV++) lV("mouse", FV[fV].startMs), lV("touch", FV[fV].startMs)
-       };
-       for (const yV of VV) {
-         const VV = GV.toEpoch(yV.timestamp);
-         KV(VV);
-         for (const GV of ["mouse", "touch"]) void 0 !== iV[GV] && VV - iV[GV].sinceMs > 6e4 && lV(GV, VV);
-         if (QV(yV)) lV("touch", VV);
-         else {
-           const GV = hV(yV),
-             FV = null === GV ? void 0 : iV[GV.kind];
-           1 === (null === GV || void 0 === GV ? void 0 : GV.change) && void 0 === FV ? iV[GV.kind] = {
-             count: 1,
-             sinceMs: VV
-           } : null !== GV && void 0 !== FV && (FV.count += GV.change, 0 === FV.count && lV(GV.kind, VV))
- ... (560 more removed lines; see GitHub link above)
+       return vi.on("play", Qi, Pi), vi.once("end", zi, Pi), vi.once("loaderror", di), vi.once("playerror", Yi, Pi), {
+         pause: () => {
+           vi.pause(Pi)
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1156-L1435` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L54-L55) · [Before (L1156-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L1156-L1435)

```diff
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
-       EG = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       uG = "(min-width: 0px)",
-       rG = "(not (min-width: 0px))",
-       ZG = /@media\b[^{;]*/gi,
- ... (264 more removed lines; see GitHub link above)
+         resume: () => {
+           vi.play(Pi)
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1437-L2253` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L57-L60) · [Before (L1437-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L1437-L2253)

```diff
-         lV = VV => iV(VV) * 2 ** 24 + 65536 * iV(VV + 1) + 256 * iV(VV + 2) + iV(VV + 3);
-       let fV = 0,
-         KV = !1,
-         yV = !1,
-         IV = 0;
-       for (; fV + 8 <= FV;) {
-         const VV = String.fromCharCode(iV(fV + 4), iV(fV + 5), iV(fV + 6), iV(fV + 7));
-         let GV = lV(fV);
-         if (1 === GV) {
-           if (fV + 16 > FV) break;
-           GV = lV(fV + 8) * 2 ** 32 + lV(fV + 12)
-         } else 0 === GV && (GV = FV - fV);
-         if (GV < 8 || fV + GV > FV) break;
-         fV += GV, "moov" === VV ? KV = !0 : "moof" === VV ? yV = !0 : "mdat" === VV && yV ? (yV = !1, IV = fV) : !yV && IV > 0 && (IV = fV)
-       }
-       return KV && IV > 0 ? IV : null
- ... (801 more removed lines; see GitHub link above)
+         seek: ii => {
+           const ui = Di(),
+             Ui = Math.max(ii, 0);
+           vi.seek(ui > 0 ? Math.min(Ui, ui) : Ui, Pi)
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2255-L2394` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L62-L64) · [Before (L2255-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L2255-L2394)

```diff
-         children: [(0, eV.jsxs)("div", {
-           ref: yV,
-           className: "brv-viewport",
-           onClick: () => {
-             null === LV || void 0 === LV || LV.togglePlay()
-           },
-           children: [null !== RV && null !== RV.notice && (0, eV.jsx)("div", {
-             className: "brv-overlay",
-             children: fV[RV.notice]
-           }), null !== LV && wV && qV && (0, eV.jsx)(wF, {
-             controller: LV,
-             labels: fV
-           })]
-         }), null !== LV && null !== RV && (0, eV.jsxs)(eV.Fragment, {
-           children: [(0, eV.jsx)(tV, {
-             controller: LV,
- ... (124 more removed lines; see GitHub link above)
+         bY: () => {
+           const ii = vi.seek(Pi);
+           return "number" === typeof ii ? Math.max(0, ii) : 0
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2396-L2433` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/334.js#L66-L71) · [Before (L2396-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/334.js#L2396-L2433)

```diff
-         telemetryUrls: {
-           load: async VV => (await cF.b.getReplaySegmentUrls(iV, GV, FV, [], VV)).telemetrySegments,
-           maxSequences: DV.j
-         }
-       })), [GV, FV]);
-       return (0, kV.useEffect)((() => {
-         let VV = !1;
-         return yV({
-           status: "loading"
-         }), (0, BV.z)({
-           getReplay: () => cF.b.getReplay(iV, GV, FV),
-           loadDomEvents: BV.u,
-           onPreparing: () => {
-             yV({
-               status: "preparing"
-             })
- ... (22 more removed lines; see GitHub link above)
+         getDuration: Di,
+         setVolume: ii => {
+           (0, mi.c)(vi, ii, Pi)
+         },
+         stop: () => {
+           Zi || (vi.stop(Pi), Xi(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (593 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L5)

```diff
-   43854: (VV, GV, FV) => {
+   43592: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7-L10` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6-L8) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L7-L10)

```diff
-       e: () => Cf,
-       g: () => Uf,
-       i: () => Jf,
-       m: () => My
+       b: () => li,
+       f: () => Ii,
+       g: () => Gi
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L12-L67` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L10-L16) · [Before (L12-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L12-L67)

```diff
-     var kV, iV = Object.defineProperty,
-       lV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? iV(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
-       fV = Object.defineProperty,
-       KV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? fV(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
-       yV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(yV || {});
-     const IV = {
- ... (40 more removed lines; see GitHub link above)
+     var ei = Ui(43373),
+       Ri = Ui(43288),
+       Wi = Ui(43521),
+       mi = Ui(43401);
+     class li {
+       get Jui() {
+         return this._isDisposed
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L69-L157` → after: `L18-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L18-L55) · [Before (L69-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L69-L157)

```diff
-     }
-     const jV = {};
- 
-     function RV(VV, GV, FV) {
-       var kV, iV;
-       const lV = null == (kV = jV[VV]) ? void 0 : kV[FV];
-       if (lV) return lV.call(GV);
-       const fV = LV(VV),
-         KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
-       return KV ? ((jV[VV] || (jV[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
-     }
-     const eV = {};
- 
-     function gV(VV, GV, FV) {
-       const kV = `${VV}.${String(FV)}`;
-       if (eV[kV]) return eV[kV].bind(GV);
- ... (73 more removed lines; see GitHub link above)
+       constructor(ii, ui, Ui) {
+         let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Wi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           li = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Gi = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           Ii = arguments.length > 7 ? arguments[7] : void 0,
+           vi = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, mi.c)(), ii && ii.aui ? this._engine = ii.aui().FX() : this._engine = ii, this._updatable = Ui, this._instanced = li, this._divisor = Ii || 1, this._label = vi, ui instanceof ei.b ? (this._data = null, this._buffer = u … [truncated]
+       }
+       createVertexBuffer(ii, ui, Ui, ei, Ri) {
+         let Wi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           mi = arguments.length > 6 ? arguments[6] : void 0;
+         const li = Wi ? ui : ui * Float32Array.BYTES_PER_ELEMENT,
+           Ii = ei ? Wi ? ei : ei * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
+         return new Gi(this._engine, this, ii, this._updatable, !0, Ii, void 0 === Ri ? this._instanced : Ri, li, Ui, void 0, void 0, !0, this._divisor || mi)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L160-L184` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L58-L59) · [Before (L160-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L160-L184)

```diff
-     };
- 
-     function oV(VV) {
-       return VV.nodeType === VV.ELEMENT_NODE
-     }
- 
-     function OV(VV) {
-       const GV = VV && "host" in VV && "mode" in VV && wV.host(VV) || null;
-       return Boolean(GV && "shadowRoot" in GV && wV.shadowRoot(GV) === VV)
-     }
- 
-     function tV(VV) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
-     }
- 
-     function qV(VV) {
- ... (9 more removed lines; see GitHub link above)
+       update(ii) {
+         this.create(ii)
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L186-L214` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L61-L69) · [Before (L186-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L186-L214)

```diff
-       var GV
-     }
- 
-     function AV(VV, GV) {
-       if (function(VV) {
-           return "styleSheet" in VV
-         }(VV)) {
-         let GV;
-         try {
-           GV = qV(VV.styleSheet) || function(VV) {
-             const {
-               cssText: GV
-             } = VV;
-             if (GV.split('"').length < 3) return GV;
-             const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
-             return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       updateDirectly(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ii, ei ? ui : ui * Float32Array.BYTES_PER_ELEMENT, Ui ? Ui * this.byteStride : void 0), this._data = 0 === ui && void 0 === Ui ? ii : null)
+       }
+       _increaseReferences() {
+         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       }
+       dispose() {
+         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L218-L219` → after: `L73-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L73-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L73-L119) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L218-L219)

```diff
-       constructor() {
-         KV(this, "idNodeMap", new Map), KV(this, "nodeMetaMap", new WeakMap)
+       get Jui() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(ii) {
+         const ui = 0 != ii;
+         this._instanceDivisor = ii, ui !== this._instanced && (this._instanced = ui, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const ii = this.getData();
+         return ii ? Array.isArray(ii) ? ii.length / (this.byteStride / 4) - this.byteOffset / 4 : (ii.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(ii, ui, Ui, ei, Ri, mi, Si, Pi, Di, Zi) {
+         let Xi, Qi = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L221-L224` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L121-L122) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L221-L224)

```diff
-       getId(VV) {
-         var GV;
-         if (!VV) return -1;
-         return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
+       _computeHashCode() {
+         this.hashCode = (Gi._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L226-L227` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L124-L125) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L226-L227)

```diff
-       QJ(VV) {
-         return this.idNodeMap.get(VV) || null
+       _rebuild() {
+         this._buffer?._rebuild()
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L229-L230` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L127-L128) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       getKind() {
+         return this._kind
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L232-L233` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L130-L131) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L232-L233)

```diff
-       getMeta(VV) {
-         return this.nodeMetaMap.get(VV) || null
+       isUpdatable() {
+         return this._buffer.isUpdatable()
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L235-L237` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L133-L134) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L235-L237)

```diff
-       removeNodeFromMap(VV) {
-         const GV = this.getId(VV);
-         this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
+       getData() {
+         return this._buffer.getData()
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L239-L240` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L136-L138) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L239-L240)

```diff
-       has(VV) {
-         return this.idNodeMap.has(VV)
+       getFloatData(ii, ui) {
+         const Ui = this.getData();
+         return Ui ? (0, Wi.m)(Ui, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, ii, ui) : null
```

#### 14. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L242-L243` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L140-L141) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L242-L243)

```diff
-       hasNode(VV) {
-         return this.nodeMetaMap.has(VV)
+       getBuffer() {
+         return this._buffer.getBuffer()
```

#### 15. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L245-L247` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L143-L144) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L245-L247)

```diff
-       add(VV, GV) {
-         const FV = GV.id;
-         this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
+       getWrapperBuffer() {
+         return this._buffer
```

#### 16. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L249-L255` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L146-L147) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L249-L255)

```diff
-       replace(VV, GV) {
-         const FV = this.QJ(VV);
-         if (FV) {
-           const VV = this.nodeMetaMap.get(FV);
-           VV && this.nodeMetaMap.set(GV, VV)
-         }
-         this.idNodeMap.set(VV, GV)
+       getStrideSize() {
+         return this.byteStride / (0, Wi.p)(this.type)
```

#### 17. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L257-L258` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L149-L150) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/335.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       eUi() {
+         return this.byteOffset / (0, Wi.p)(this.type)
```
