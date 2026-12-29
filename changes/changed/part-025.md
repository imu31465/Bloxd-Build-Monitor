# Changed — Bundle Modifications Report (Part 025 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `25 / 93` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 136. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1861-L1862` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2798-L2799) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1861-L1862)

```diff
-       setSkipInactive(ZZ) {
-         this.skipInactive = ZZ, this.emit()
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1864-L1867` → after: `L2801-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2801-L2802) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1864-L1867)

```diff
-       goToChapter(ZZ) {
-         const fZ = this.clock.timeMs(),
-           QZ = 1 === ZZ ? this.chapters.find((ZZ => ZZ.startMs > fZ + 500)) : this.chapters.findLast((ZZ => ZZ.startMs < fZ - 2e3));
-         void 0 !== QZ && this.seekToTime(QZ.startMs)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1869-L1871` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2804-L2805) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1869-L1871)

```diff
-       destroy() {
-         var ZZ;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       optInOut(kk) {
+         this.sCk._set(this._storageKey, kk ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1873-L1874` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2807-L2808) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1873-L1874)

```diff
-       getNotice(ZZ) {
-         return this.annotations.isHiddenAt(ZZ) ? "tabHidden" : this.videoLayer.failedAt(ZZ) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ZZ) ? "videoGap" : null : "nothingToShow"
+       reset() {
+         this.sCk._remove(this._storageKey, this._config.cross_subdomain_cookie)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1876-L1891` → after: `L2810-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2810-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2810-L2831) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1876-L1891)

```diff
-       applySkips() {
-         var ZZ;
-         if (!this.clock.playing) return;
-         const fZ = this.clock.timeMs(),
-           QZ = this.timeline.nextPlayableTime(fZ);
-         if (null === QZ) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const aZ = this.skipInactive ? this.annotations.inactiveRanges.find((ZZ => QZ >= ZZ.startMs && QZ < ZZ.endMs - 500)) : void 0,
-           sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.endMs) && void 0 !== ZZ ? ZZ : QZ;
-         sZ !== fZ && this.seekToTime(sZ)
-       }
-       seekToTime(ZZ) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ZZ))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var ZZ;
-         null === (ZZ = this.domLayer) || void 0 === ZZ || ZZ.sync(this.clock.timeMs(), this.clock.playing)
+       get _storageKey() {
+         const {
+           token: kk,
+           opt_out_capturing_cookie_prefix: ek,
+           consent_persistence_name: Ck
+         } = this._instance.config;
+         return Ck || (ek ? ek + kk : "__ph_opt_in_out_" + kk)
+       }
+       get _storedConsent() {
+         const kk = this.sCk._get(this._storageKey);
+         return sC(kk) ? 1 : uC(IC, kk) ? 0 : -1
+       }
+       get sCk() {
+         const kk = this._config.opt_out_capturing_persistence_type,
+           ek = "localStorage" === kk ? dw : Vw,
+           Ck = ek._is_supported() ? ek : pw;
+ ... (6 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1893-L1894` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2833-L2834) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+       _getDnt() {
+         return !!this._config.respect_dnt && [null == Fe ? void 0 : Fe.doNotTrack, null == Fe ? void 0 : Fe.msDoNotTrack, iC.doNotTrack, null == Fe ? void 0 : Fe.globalPrivacyControl].some((kk => sC(kk)))
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1896-L1898` → after: `L2836-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2836-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2836-L2846) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1896-L1898)

```diff
-       emitState(ZZ) {
-         this.lastState = ZZ;
-         for (const fZ of this.listeners) fZ(ZZ)
+     };
+ 
+     function aw(kk, ek) {
+       var Ck;
+       const Xk = null == kk || null === (Ck = kk.config) || void 0 === Ck ? void 0 : Ck.get_current_url;
+       if (!yC(Xk)) return ek;
+       try {
+         const kk = Xk(ek);
+         return pC(kk) && kk ? kk : ek
+       } catch (kk) {
+         return DT.error("Error in get_current_url, falling back to window.location.href", kk), ek
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1905-L1913` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2851-L2852) · [Before (L1905-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1905-L1913)

```diff
-       let {
-         label: fZ,
-         held: QZ,
-         wide: aZ = !1
-       } = ZZ;
-       return (0, qZ.jsx)("span", {
-         className: `brv-key${QZ?" brv-key-held":""}${aZ?" brv-key-wide":""}`,
-         children: fZ
-       })
+       var ek;
+       return kk instanceof Element && ("__POSTHOG_TOOLBAR__" === kk.id || !!(null === (ek = kk.closest) || void 0 === ek ? void 0 : ek.call(kk, ".toolbar-global-fade-container")))
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1927-L1978` → after: `L2856-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2856-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2856-L2860) · [Before (L1927-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1927-L1978)

```diff
-       const [fZ, QZ] = (0, aZ.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, aZ.useEffect)((() => {
-         let fZ = 0,
-           aZ = "";
-         const sZ = () => {
-           fZ = requestAnimationFrame(sZ);
-           const GZ = ZZ.timeline.toTime(ZZ.getPositionMs()),
-             {
-               actions: pZ,
-               keys: yZ
-             } = ZZ.input,
-             CZ = function(ZZ, fZ) {
-               const QZ = NZ(ZZ, fZ);
- ... (36 more removed lines; see GitHub link above)
+       return !!kk && 1 === kk.nodeType
+     }
+ 
+     function rw(kk, ek) {
+       return !!kk && !!kk.tagName && kk.tagName.toLowerCase() === ek.toLowerCase()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1982-L2053` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2864) · [Before (L1982-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L1982-L2053)

```diff
-       let {
-         controller: fZ,
-         labels: QZ
-       } = ZZ;
-       const {
-         bits: aZ,
-         presses: sZ
-       } = nQ(fZ), GZ = ZZ => function(ZZ, fZ) {
-         return 0 !== (ZZ & 1 << pZ.indexOf(fZ))
-       }(aZ, ZZ);
-       return (0, qZ.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, qZ.jsx)("div", {
-           className: "brv-input-slot",
-           children: sZ.map((ZZ => {
- ... (56 more removed lines; see GitHub link above)
+       return !!kk && 3 === kk.nodeType
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2075-L2084` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2868) · [Before (L2075-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2075-L2084)

```diff
-       let {
-         path: fZ
-       } = ZZ;
-       return (0, qZ.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, qZ.jsx)("path", {
-           d: fZ
-         })
-       })
+       return !!kk && 11 === kk.nodeType && bw(kk.host)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2093-L2105` → after: `L2872-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2872-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2872-L2881) · [Before (L2093-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2093-L2105)

```diff
-       let {
-         label: fZ,
-         onClick: QZ,
-         children: aZ
-       } = ZZ;
-       return (0, qZ.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: fZ,
-         "aria-label": fZ,
-         onClick: QZ,
-         children: aZ
-       })
+       return kk ? KC(kk).split(/\s+/) : []
+     }
+ 
+     function zw(kk, ek) {
+       const Ck = function(kk) {
+         var ek;
+         const Ck = null == Ne || null === (ek = Ne.location) || void 0 === ek ? void 0 : ek.href;
+         return lC(Ck) ? void 0 : aw(kk, Ck)
+       }(ek);
+       return !!(Ck && kk && kk.some((kk => Ck.match(kk))))
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2109-L2112` → after: `L2885-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2885-L2896) · [Before (L2109-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2109-L2112)

```diff
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === ZZ ? document.exitFullscreen() : ZZ.requestFullscreen()).catch((ZZ => {
-         console.warn("Couldn't toggle fullscreen.", ZZ)
-       }))
+       let ek = "";
+       switch (typeof kk.className) {
+         case "string":
+           ek = kk.className;
+           break;
+         case "object":
+           ek = (kk.className && "baseVal" in kk.className ? kk.className.baseVal : null) || kk.getAttribute("class") || "";
+           break;
+         default:
+           ek = ""
+       }
+       return Lw(ek)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2116-L2347` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2900) · [Before (L2116-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2116-L2347)

```diff
-       let {
-         data: fZ,
-         className: QZ,
-         autoPlay: sZ = !1,
-         options: GZ,
-         labels: pZ = cQ,
-         onController: yZ
-       } = ZZ;
-       const rZ = (0, aZ.useRef)(null),
-         NZ = (0, aZ.useRef)(null),
-         gZ = (0, aZ.useRef)(GZ);
-       gZ.current = GZ;
-       const IZ = (0, aZ.useRef)(sZ);
-       IZ.current = sZ;
-       const CZ = (0, aZ.useRef)(yZ);
-       CZ.current = yZ;
- ... (216 more removed lines; see GitHub link above)
+       return ZC(kk) ? null : KC(kk).split(/(\s+)/).filter((kk => Ji(kk))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2353-L2358` → after: `L2904-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2904-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2904-L2975) · [Before (L2353-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2353-L2358)

```diff
-       let {
-         gameAnalyticsId: fZ,
-         recordingId: QZ,
-         userContext: sZ,
-         autoPlay: GZ
-       } = ZZ;
+       let ek = "";
+       return wi(kk) && !ii(kk) && kk.childNodes && kk.childNodes.length && IT(kk.childNodes, (function(kk) {
+         var Ck;
+         Mw(kk) && kk.textContent && (ek += null !== (Ck = Dw(kk.textContent)) && void 0 !== Ck ? Ck : "")
+       })), KC(ek)
+     }
+ 
+     function sw(kk) {
+       var ek;
+       return lC(kk.target) ? kk.srcElement || null : (null === (ek = kk.target) || void 0 === ek ? void 0 : ek.shadowRoot) ? kk.composedPath()[0] || null : kk.target || null
+     }
+     const Iw = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function tw(kk, ek) {
+       const Ck = kk.matches || kk.matchesSelector || kk.msMatchesSelector || kk.mozMatchesSelector || kk.webkitMatchesSelector || kk.oMatchesSelector;
+       try {
+ ... (56 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2360-L2386` → after: `L2977-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2977-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2977-L2988) · [Before (L2360-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2360-L2386)

```diff
-         t: pZ
-       } = (0, AZ.J)(), [yZ, rZ] = (0, aZ.useState)({
-         status: "loading"
-       }), [NZ, gZ] = (0, aZ.useState)(0), IZ = (0, aZ.useMemo)((() => function(ZZ) {
-         return {
-           play: ZZ("studio:replayPlay"),
-           pause: ZZ("studio:replayPause"),
-           speed: ZZ("studio:replaySpeed"),
-           skipInactive: ZZ("studio:replaySkipIdle"),
-           fullscreen: ZZ("studio:replayFullscreen"),
-           tabHidden: ZZ("studio:replayTabHidden"),
-           videoFailed: ZZ("studio:replayVideoFailed"),
-           nothingToShow: ZZ("studio:replayNothingToShow"),
-           videoGap: ZZ("studio:replayVideoGap"),
-           error: ZZ("general:error"),
-           graphicsCrash: ZZ("studio:replayMarkerGraphicsCrash"),
- ... (11 more removed lines; see GitHub link above)
+         targetElementList: ik
+       } = Ti(kk, !1);
+       return !(Xk && function(kk, ek) {
+         let Ck, {
+           safeText: Xk,
+           ariaLabel: Sk
+         } = ek;
+         if (!0 === kk) Ck = mw;
+         else {
+           if (!AC(kk)) return !1;
+           if (kk.length > gw) return DT.error(`[PostHog] content_ignorelist array cannot exceed ${gw} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           Ck = kk.map((kk => kk.toLowerCase()))
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2388-L2398` → after: `L2990-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2990-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L2990-L3001) · [Before (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2388-L2398)

```diff
-       }(pZ)), [pZ]), CZ = (0, aZ.useMemo)((() => ({
-         resourceHosts: MQ,
-         loadTelemetryChunk: MZ.x,
-         refreshUrls: async () => (0, MZ.q)(await eQ.d.getReplay(sZ, fZ, QZ)),
-         segmentUrls: {
-           load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, ZZ, [])).videoSegments,
-           maxSequences: dZ.e
-         },
-         telemetryUrls: {
-           load: async ZZ => (await eQ.d.getReplaySegmentUrls(sZ, fZ, QZ, [], ZZ)).telemetrySegments,
-           maxSequences: dZ.k
+         return Ck.some((kk => Fw(Xk, kk) || Fw(Sk, kk)))
+       }(Xk, function(kk, ek) {
+         for (const Ck of ek)
+           if (ki(Ck)) return ei(Ck);
+         for (const Ck of ek) {
+           try {
+             if ("pointer" !== (null == Ne ? void 0 : Ne.getComputedStyle(Ck).getPropertyValue("cursor"))) break
+           } catch (kk) {
+             break
+           }
+           const ek = ei(Ck);
+           if (ek.safeText || ek.ariaLabel) return ek
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2400-L2401` → after: `L3003-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3003-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3003-L3011) · [Before (L2400-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2400-L2401)

```diff
-       })), [fZ, QZ]);
-       return (0, aZ.useEffect)((() => {
+         return ei(kk)
+       }(kk, ik)) || Ww(ik, Ck))
+     }
+     const oi = kk => !kk || rw(kk, "html") || !bw(kk),
+       Ti = (kk, ek) => {
+         if (!Ne || oi(kk)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2403-L2425` → after: `L3013-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3013-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3013-L3018) · [Before (L2403-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2403-L2425)

```diff
-         return rZ({
-           status: "loading"
-         }), (0, MZ.y)({
-           getReplay: () => eQ.d.getReplay(sZ, fZ, QZ),
-           loadDomEvents: MZ.u,
-           onPreparing: () => {
-             rZ({
-               status: "preparing"
-             })
-           },
-           wait: ZZ => new Promise((fZ => {
-             setTimeout(fZ, ZZ)
-           })),
-           isCancelled: () => ZZ
-         }).then((fZ => {
-           if (!ZZ && null !== fZ) {
- ... (7 more removed lines; see GitHub link above)
+         const Xk = [kk];
+         let Sk = kk;
+         for (; Sk.parentNode && !rw(Sk, "body");) {
+           if (jw(Sk.parentNode)) {
+             Xk.push(Sk.parentNode.host), Sk = Sk.parentNode.host;
+             continue
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2427-L2455` → after: `L3020-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3020-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3020-L3052) · [Before (L2427-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2427-L2455)

```diff
-         })).catch((fZ => {
-           console.error("Failed to load studio replay", fZ), ZZ || rZ({
-             status: "error",
-             message: (0, MZ.m)(fZ, pZ("studio:replayLoadFailed"))
-           })
-         })), () => {
-           ZZ = !0
-         }
-       }), [fZ, QZ, NZ]), "loading" === yZ.status ? (0, qZ.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, qZ.jsx)(SZ.d, {})
-       }) : "preparing" === yZ.status ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, qZ.jsx)(SZ.d, {}), pZ("studio:replayPreparing")]
-       }) : "error" === yZ.status ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (13 more removed lines; see GitHub link above)
+           const Tk = Hw(Sk);
+           if (!Tk) break;
+           if (ek || Iw.indexOf(Tk.tagName.toLowerCase()) > -1) Ck = !0;
+           else try {
+             const kk = Ne.getComputedStyle(Tk);
+             kk && "pointer" === kk.getPropertyValue("cursor") && (Ck = !0)
+           } catch (kk) {}
+           Xk.push(Tk), Sk = Tk
+         }
+         return {
+           parentIsUsefulElement: Ck,
+           targetElementList: Xk
+         }
+       };
+ 
+     function wi(kk) {
+ ... (17 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2459-L2476` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3056) · [Before (L2459-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2459-L2476)

```diff
-       let {
-         onPlay: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, AZ.J)();
-       return (0, qZ.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": QZ("general:play"),
-         onClick: fZ,
-         children: (0, qZ.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, qZ.jsx)(eZ.d, {
-             name: "play"
-           })
- ... (2 more removed lines; see GitHub link above)
+       return !!(rw(kk, "input") && !["button", "checkbox", "submit", "reset"].includes(kk.type) || rw(kk, "select") || rw(kk, "textarea") || "true" === kk.getAttribute("contenteditable"))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2478-L2504` → after: `L3058-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3058-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3058-L3063) · [Before (L2478-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2478-L2504)

```diff
-     var EQ = QZ(1581);
-     const tQ = MZ.L.replay,
-       iQ = MZ.L.filters,
-       HQ = MZ.L.endedAt,
-       PQ = {
-         newPlayers: "studio:replaysFilterNewPlayers",
-         quickQuits: "studio:replaysFilterQuickQuits",
-         neverMoved: "studio:replaysFilterNeverMoved",
-         leftAfterDying: "studio:replaysFilterLeftAfterDying",
-         unboundKeys: "studio:replaysFilterUnboundKeys",
-         lowFps: "studio:replaysFilterLowFps",
-         mobile: "studio:replaysFilterMobile",
-         chromebooks: "studio:replaysFilterChromebooks",
-         errors: "studio:replaysFilterErrors"
-       },
-       UQ = {
- ... (11 more removed lines; see GitHub link above)
+     const Gi = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       Vi = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       Yi = [16, 15, 14, 13],
+       di = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       ui = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       Ki = /[0-9A-Za-z_]/;
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2507-L2536` → after: `L3066-L3072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3066-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3066-L3072) · [Before (L2507-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2507-L2536)

```diff
-       let {
-         item: fZ,
-         selected: QZ,
-         onSelect: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, AZ.J)(), pZ = (0, MZ.o)(fZ);
-       return (0, qZ.jsxs)("button", {
-         type: "button",
-         className: GZ()("StudioReplayListItem", {
-           StudioReplayListItemSelected: QZ
-         }),
-         onClick: aZ,
-         children: [(0, qZ.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let ek = 0,
+         Ck = !1;
+       for (let Xk = kk.length - 1; Xk >= 0; Xk--) {
+         let Sk = kk.charCodeAt(Xk) - 48;
+         Ck && (Sk *= 2, Sk > 9 && (Sk -= 9)), ek += Sk, Ck = !Ck
+       }
+       return ek % 10 == 0
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2540-L2564` → after: `L3076-L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3076-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3076-L3106) · [Before (L2540-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2540-L2564)

```diff
-       let {
-         gameAnalyticsId: fZ,
-         userContext: QZ,
-         availability: aZ
-       } = ZZ;
-       const {
-         t: sZ
-       } = (0, AZ.J)();
-       return "on" === aZ ? (0, qZ.jsx)(DQ, {
-         gameAnalyticsId: fZ,
-         userContext: QZ
-       }) : "failed" === aZ ? (0, qZ.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, qZ.jsx)(eZ.d, {
-           name: "face-dizzy"
-         }), sZ("studio:replaysStartFailed"), (0, qZ.jsx)(LZ.U, {
- ... (9 more removed lines; see GitHub link above)
+       let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (ZC(kk)) return !1;
+       if (pC(kk)) {
+         if (kk = KC(kk), ek ? Gi.test((kk || "").replace(/[- ]/g, "")) : function(kk) {
+             let ek;
+             for (Vi.lastIndex = 0; ek = Vi.exec(kk);) {
+               const kk = ek[2];
+               if (!kk) continue;
+               const Ck = kk.replace(/[- ]/g, "");
+               for (let ek = 0; Ck.length > ek; ek++)
+                 for (const kk of Yi) {
+                   const Xk = ek + kk;
+                   if (Ck.length >= Xk) {
+                     const kk = Ck.slice(ek, Xk);
+                     if (Gi.test(kk) && Qi(kk)) return !0
+                   }
+ ... (15 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2568-L2599` → after: `L3110-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3110-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3110-L3112) · [Before (L2568-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2568-L2599)

```diff
-       var fZ, QZ;
-       let {
-         gameAnalyticsId: sZ,
-         userContext: pZ
-       } = ZZ;
-       const {
-         t: yZ
-       } = (0, AZ.J)(), rZ = function(ZZ, fZ) {
-         const {
-           t: QZ
-         } = (0, AZ.J)(), [sZ, GZ] = (0, aZ.useState)({
-           status: "loading"
-         });
-         return (0, aZ.useEffect)((() => {
-           let aZ = !1;
-           return GZ({
- ... (16 more removed lines; see GitHub link above)
+       let ek = Ew(kk);
+       return ek = `${ek} ${xi(kk)}`.trim(), Ji(ek) ? ek : ""
+     }
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2601-L2605` → after: `L3114-L3165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3114-L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3114-L3165) · [Before (L2601-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2601-L2605)

```diff
-       function EZ(ZZ) {
-         ZZ === hZ && ZZ === zZ || (dZ.current = null, bZ.current = !0, JZ(!0), oZ(ZZ), gZ((fZ => {
-           (0, WZ.i)(fZ, tQ, ZZ)
-         }), {
-           push: !0
+     function xi(kk) {
+       let ek = "";
+       return kk && kk.childNodes && kk.childNodes.length && IT(kk.childNodes, (function(kk) {
+         var Ck;
+         if (kk && "span" === (null === (Ck = kk.tagName) || void 0 === Ck ? void 0 : Ck.toLowerCase())) try {
+           const Ck = Ew(kk);
+           ek = `${ek} ${Ck}`.trim(), kk.childNodes && kk.childNodes.length && (ek = `${ek} ${xi(kk)}`.trim())
+         } catch (kk) {
+           DT.error("[AutoCapture]", kk)
+         }
+       })), ek
+     }
+ 
+     function ci(kk) {
+       return kk.replace(/"|\\"/g, '\\"')
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2609-L2612` → after: `L3183-L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L3183-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/336.js#L3183-L3250) · [Before (L2609-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/336.js#L2609-L2612)

```diff
-       function tZ(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         zZ !== hZ && (dZ.current = zZ), gZ((QZ => {
-           (0, WZ.i)(QZ, tQ, zZ), (0, WZ.i)(QZ, iQ, (0, MZ.g)(ZZ)), fZ && (0, WZ.i)(QZ, HQ, null)
+     function fi(kk, ek) {
+       let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const Xk = kk.config.segment;
+       if (!Xk) return ek();
+       const {
+         analytics: Sk,
+         filterProperties: Tk
+       } = (kk => yC(kk.register))(wk = Xk) ? {
+         analytics: wk
+       } : wk;
+       var wk;
+       ! function(kk, ek, Ck, Xk) {
+         const Sk = ek => {
+             const Sk = () => ek.anonymousId() || ow();
+             kk.config.get_device_id = Sk, Xk && ek.id() && (kk.register({
+               distinct_id: ek.id(),
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L5-L10)

```diff
-   44380: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => tp,
-       e: () => ip,
-       g: () => Hp,
-       k: () => Kr
+   43713: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       playDocsSound: () => Gk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L12-L8385` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L11) · [Before (L12-L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L12-L8385)

```diff
-     var aZ, sZ = Object.defineProperty,
-       GZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? sZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
-       pZ = Object.defineProperty,
-       yZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? pZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" !== typeof fZ ? fZ + "" : fZ, QZ),
-       rZ = (ZZ => (ZZ[ZZ.Document = 0] = "Document", ZZ[ZZ.DocumentType = 1] = "DocumentType", ZZ[ZZ.Element = 2] = "Element", ZZ[ZZ.Text = 3] = "Text", ZZ[ZZ.CDATA = 4] = "CDATA", ZZ[ZZ.Comment = 5] = "Comment", ZZ))(rZ || {});
-     const NZ = {
- ... (8358 more removed lines; see GitHub link above)
+     var Xk = Ck(8679),
+       Sk = Ck(14288),
+       Tk = Ck(1522),
+       wk = Ck(14273);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8490-L8530` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L14-L19) · [Before (L8490-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L8490-L8530)

```diff
-     function Jy(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = [],
-         yZ = Object.getOwnPropertyNames(ZZ);
-       for (const rZ of yZ)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(rZ)) try {
-           if ("function" !== typeof ZZ[rZ]) continue;
-           const yZ = fp(ZZ, rZ, (function(ZZ) {
-             return function() {
-               for (var pZ = arguments.length, yZ = new Array(pZ), NZ = 0; NZ < pZ; NZ++) yZ[NZ] = arguments[NZ];
-               const gZ = ZZ.apply(this, yZ);
-               if (qy(gZ, GZ, this), "tagName" in this.canvas && !Cp(this.canvas, aZ, sZ, !0)) {
-                 const ZZ = hy(yZ, GZ, this),
-                   aZ = {
-                     type: fZ,
-                     property: rZ,
-                     args: ZZ
- ... (25 more removed lines; see GitHub link above)
+     function Gk(kk, ek, Ck, Gk, Vk) {
+       let Yk, dk = 0;
+       if (ek) Yk = new Xk.Howl({
+         src: [`${Tk.clientSideServerUrls.staticUrl}/sounds/music/${kk}.mp3`],
+         html5: !0,
+         volume: Ck
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8532-L8901` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L21-L32) · [Before (L8532-L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L8532-L8901)

```diff
- 
-     function Ay(ZZ) {
-       let fZ;
-       try {
-         if (fZ = by && (self.URL || self.webkitURL).createObjectURL(by), !fZ) throw "";
-         const QZ = new Worker(fZ, {
-           name: null == ZZ ? void 0 : ZZ.name
-         });
-         return QZ.addEventListener("error", (() => {
-           (self.URL || self.webkitURL).revokeObjectURL(fZ)
-         })), QZ
-       } catch (QZ) {
-         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(cy), {
-           name: null == ZZ ? void 0 : ZZ.name
-         })
-       } finally {
- ... (354 more removed lines; see GitHub link above)
+       else {
+         const ek = (0, Sk.q)(kk);
+         dk = ek.ms / 1e3, Yk = ik.get(kk), Yk || (Yk = new Xk.Howl({
+           src: [...ek.src],
+           volume: 1
+         }), ik.set(kk, Yk))
+       }
+       const uk = ek ? Yk.play() : Yk.play(wk.b);
+       (0, wk.f)(Yk, Ck, uk), Gk > 0 && Yk.seek(Gk, uk);
+       const Kk = () => {
+         const kk = Yk.duration();
+         return ek || kk > 0 ? kk : dk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8904-L8910` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L36) · [Before (L8904-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L8904-L8910)

```diff
-           ey({
-             type: tp.IncrementalSnapshot,
-             data: {
-               source: ip.Mutation,
-               ...ZZ
-             }
-           })
+           Qk || (Qk = !0, Yk.off("play", Pk, uk), Yk.off("end", xk, uk), Yk.off("loaderror", Ak), Yk.off("playerror", ck, uk), ek && Yk.unload(), Vk.onEnd(kk))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8912-L8980` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L38-L39) · [Before (L8912-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L8912-L8980)

```diff
-         YZ = ZZ => ey({
-           type: tp.IncrementalSnapshot,
-           data: {
-             source: ip.Scroll,
-             ...ZZ
-           }
-         }),
-         OZ = ZZ => ey({
-           type: tp.IncrementalSnapshot,
-           data: {
-             source: ip.CanvasMutation,
-             ...ZZ
-           }
-         }),
-         FZ = new Sy({
-           mutationCb: DZ,
- ... (53 more removed lines; see GitHub link above)
+         Pk = () => {
+           Vk.onPlay(Kk())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8982-L9261` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L41-L42) · [Before (L8982-L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L8982-L9261)

```diff
-         mirror: Ey
-       });
-       My = function() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!JZ) return;
-         ey({
-           type: tp.Meta,
-           data: {
-             href: window.location.href,
-             width: gp(),
-             height: Np()
-           }
-         }, ZZ), FZ.reset(), mZ.init(), xp.forEach((ZZ => ZZ.lock()));
-         const fZ = function(ZZ, fZ) {
-           const {
-             mirror: QZ = new WZ,
- ... (264 more removed lines; see GitHub link above)
+         xk = () => {
+           Jk(!1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9263-L11197` → after: `L44-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L44-L48) · [Before (L9263-L11197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L9263-L11197)

```diff
-         sZ = ZZ.performance && ZZ.performance.now ? ZZ.performance.now.bind(ZZ.performance) : Date.now;
-       const GZ = (pZ = ZZ.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(pZ) ? 1 : 0);
-       var pZ;
- 
-       function yZ(ZZ, fZ) {
-         this.scrollLeft = ZZ, this.scrollTop = fZ
-       }
- 
-       function rZ(ZZ) {
-         if (null === ZZ || "object" !== typeof ZZ || void 0 === ZZ.behavior || "auto" === ZZ.behavior || "instant" === ZZ.behavior) return !0;
-         if ("object" === typeof ZZ && "smooth" === ZZ.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + ZZ.behavior + " is not a valid value for enumeration ScrollBehavior.")
-       }
- 
-       function NZ(ZZ, fZ) {
-         return "Y" === fZ ? ZZ.clientHeight + GZ < ZZ.scrollHeight : "X" === fZ ? ZZ.clientWidth + GZ < ZZ.scrollWidth : void 0
- ... (1919 more removed lines; see GitHub link above)
+         ck = (ek, Ck) => {
+           console.error(`Could not play docs sound ${kk}`, Ck), Jk(!0)
+         },
+         Ak = (Ck, Xk) => {
+           ek || ik.get(kk) !== Yk || (ik.delete(kk), Yk.unload()), ck(Ck, Xk)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L11199-L11239` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/337.js#L50-L71) · [Before (L11199-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/337.js#L11199-L11239)

```diff
-         this.tailPositions.push(ZZ), GZ(), setTimeout((() => {
-           this.tailPositions = this.tailPositions.filter((fZ => fZ !== ZZ)), GZ()
-         }), sZ / this.speedService.state.context.timer.speed)
-       }
-       hoverElements(ZZ) {
-         var fZ;
-         null == (fZ = this.lastHoveredRootNode || this.iframe.contentDocument) || fZ.querySelectorAll(".\\:hover").forEach((ZZ => {
-           ZZ.classList.remove(":hover")
-         })), this.lastHoveredRootNode = ZZ.getRootNode();
-         let QZ = ZZ;
-         for (; QZ;) QZ.classList && QZ.classList.add(":hover"), QZ = QZ.parentElement
-       }
-       isUserInteraction(ZZ) {
-         return ZZ.type === tp.IncrementalSnapshot && (ZZ.data.source > ip.Mutation && ZZ.data.source <= ip.Input)
-       }
-       backToNormal() {
- ... (25 more removed lines; see GitHub link above)
+       return Yk.on("play", Pk, uk), Yk.once("end", xk, uk), Yk.once("loaderror", Ak), Yk.once("playerror", ck, uk), {
+         pause: () => {
+           Yk.pause(uk)
+         },
+         resume: () => {
+           Yk.play(uk)
+         },
+         seek: kk => {
+           const ek = Kk(),
+             Ck = Math.max(kk, 0);
+           Yk.seek(ek > 0 ? Math.min(Ck, ek) : Ck, uk)
+         },
+         Fy: () => {
+           const kk = Yk.seek(uk);
+           return "number" === typeof kk ? Math.max(0, kk) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L37` → after: `L4-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L30257) · [Before (L4-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L37)

```diff
-   44394: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       PRESET_SOURCES: () => aZ
-     });
-     const aZ = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
- ... (18 more removed lines; see GitHub link above)
+   44308: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       c: () => ik,
+       e: () => Vk,
+       f: () => Gk
+     });
+     var Xk = Ck(44110),
+       Sk = Ck(44041),
+       Tk = Ck(44244),
+       wk = Ck(44142);
+     class ik {
+       get rCk() {
+         return this._isDisposed
+       }
+       constructor(kk, ek, Ck) {
+         let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (30238 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/339.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/339.js#L5)

```diff
-   44404: (ZZ, fZ, QZ) => {
+   44540: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/339.js#L6) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/339.js#L7-L24)

```diff
-       FirebaseError: () => aZ.e,
-       SDK_VERSION: () => aZ.h,
-       _DEFAULT_ENTRY_NAME: () => aZ.l,
-       _addComponent: () => aZ.o,
-       _addOrOverwriteComponent: () => aZ.r,
-       _apps: () => aZ.u,
-       _clearComponents: () => aZ.x,
-       _components: () => aZ.B,
-       _getProvider: () => aZ.C,
-       _registerComponent: () => aZ.D,
-       _removeServiceInstance: () => aZ.E,
-       deleteApp: () => aZ.F,
-       getApp: () => aZ.M,
-       getApps: () => aZ.I,
-       initializeApp: () => aZ.P,
-       onLog: () => aZ.Q,
- ... (2 more removed lines; see GitHub link above)
+       default: () => DC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L26-L27` → after: `L8-L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L2712) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/339.js#L26-L27)

```diff
-     var aZ = QZ(44409);
-     (0, aZ.S)("firebase", "9.23.0", "app")
+     var Xk = Ck(62),
+       Sk = Ck(1363),
+       Tk = Ck.n(Sk);
+     const wk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       ik = 3e3;
+ 
+     function Gk(kk) {
+       return kk.down && kk.inPlay && !kk.bound
+     }
+ 
+     function Vk(kk, ek) {
+       let Ck = 0,
+         Xk = kk.length;
+       for (; Ck < Xk;) {
+         const Sk = Ck + Xk >> 1;
+         kk[Sk].atMs <= ek ? Ck = Sk + 1 : Xk = Sk
+ ... (2689 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see vulf6.340.661ad5b7.chunk.js.LICENSE.txt */
+ /*! For license information please see gzjsf9.340.ff81cd12.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L5)

```diff
-   44420: (ZZ, fZ, QZ) => {
+   44544: (kk, ek, Ck) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7-L21` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L7-L8) · [Before (L7-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L7-L21)

```diff
-       $: () => WZ,
-       A: () => kZ,
-       B: () => dZ,
-       F: () => SZ,
-       I: () => XZ,
-       M: () => IZ,
-       P: () => gZ,
-       R: () => CZ,
-       U: () => VZ,
-       X: () => vZ,
-       Z: () => qZ,
-       d: () => KZ,
-       db: () => hZ,
-       fb: () => oZ,
-       gb: () => uZ,
+       c: () => qT,
+       e: () => bT,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L23-L30` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10) · [Before (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L23-L30)

```diff
-       jb: () => zZ,
-       k: () => cZ,
-       lb: () => MZ,
-       o: () => JZ,
-       pb: () => eZ,
-       rb: () => nZ,
-       s: () => yZ,
-       w: () => pZ
+       j: () => Yi
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L32-L39` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L12-L31) · [Before (L32-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L32-L39)

```diff
-     const aZ = function(ZZ) {
-         const fZ = [];
-         let QZ = 0;
-         for (let aZ = 0; aZ < ZZ.length; aZ++) {
-           let sZ = ZZ.charCodeAt(aZ);
-           sZ < 128 ? fZ[QZ++] = sZ : sZ < 2048 ? (fZ[QZ++] = sZ >> 6 | 192, fZ[QZ++] = 63 & sZ | 128) : 55296 === (64512 & sZ) && aZ + 1 < ZZ.length && 56320 === (64512 & ZZ.charCodeAt(aZ + 1)) ? (sZ = 65536 + ((1023 & sZ) << 10) + (1023 & ZZ.charCodeAt(++aZ)), fZ[QZ++] = sZ >> 1 … [truncated]
-         }
-         return fZ
+     var Xk, Sk = Object.defineProperty,
+       Tk = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? Sk(kk, ek, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Ck
+       }) : kk[ek] = Ck)(kk, "symbol" !== typeof ek ? ek + "" : ek, Ck),
+       wk = Object.defineProperty,
+       ik = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? wk(kk, ek, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Ck
+       }) : kk[ek] = Ck)(kk, "symbol" !== typeof ek ? ek + "" : ek, Ck),
+       Gk = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(Gk || {});
+     const Vk = {
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L42-L131` → after: `L34-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L34-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L34-L67) · [Before (L42-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L42-L131)

```diff
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(ZZ, fZ) {
-           if (!Array.isArray(ZZ)) throw Error("encodeByteArray takes an array as a parameter");
-           this.init_();
-           const QZ = fZ ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
- ... (74 more removed lines; see GitHub link above)
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
+       },
+       dk = {},
+       uk = {};
+ 
+     function Kk(kk) {
+       if (dk[kk]) return dk[kk];
+       const ek = globalThis[kk],
+         Ck = ek.prototype,
+         Xk = kk in Vk ? Vk[kk] : void 0,
+         Sk = Boolean(Xk && Xk.every((kk => {
+           var ek, Xk;
+           return Boolean(null == (Xk = null == (ek = Object.getOwnPropertyDescriptor(Ck, kk)) ? void 0 : ek.get) ? void 0 : Xk.toString().includes("[native code]"))
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L134-L138` → after: `L70-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L70-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L70-L92) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L134-L138)

```diff
-     const pZ = function(ZZ) {
-         return function(ZZ) {
-           const fZ = aZ(ZZ);
-           return sZ.encodeByteArray(fZ, !0)
-         }(ZZ).replace(/\./g, "")
+     const Qk = {};
+ 
+     function Jk(kk, ek, Ck) {
+       var Xk, Sk;
+       const Tk = null == (Xk = Qk[kk]) ? void 0 : Xk[Ck];
+       if (Tk) return Tk.call(ek);
+       const wk = Kk(kk),
+         ik = null == (Sk = Object.getOwnPropertyDescriptor(wk, Ck)) ? void 0 : Sk.get;
+       return ik ? ((Qk[kk] || (Qk[kk] = {}))[Ck] = ik, ik.call(ek)) : ek[Ck]
+     }
+     const Pk = {};
+ 
+     function xk(kk, ek, Ck) {
+       const Xk = `${kk}.${String(Ck)}`;
+       if (Pk[Xk]) return Pk[Xk].bind(ek);
+       const Sk = Kk(kk)[Ck];
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L140-L171` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L94-L95) · [Before (L140-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L140-L171)

```diff
-       yZ = function(ZZ) {
-         try {
-           return sZ.decodeString(ZZ, !0)
-         } catch (fZ) {
-           console.error("base64Decode failed: ", fZ)
-         }
-         return null
-       };
-     const rZ = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof QZ.g) return QZ.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       NZ = () => {
-         try {
- ... (16 more removed lines; see GitHub link above)
+       childNodes: function(kk) {
+         return Jk("Node", kk, "childNodes")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L173-L175` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L97-L98) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L173-L175)

```diff
-       gZ = ZZ => {
-         var fZ, QZ;
-         return null === (QZ = null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ.emulatorHosts) || void 0 === QZ ? void 0 : QZ[ZZ]
+       parentNode: function(kk) {
+         return Jk("Node", kk, "parentNode")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L177-L179` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L100-L101) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L177-L179)

```diff
-       IZ = () => {
-         var ZZ;
-         return null === (ZZ = NZ()) || void 0 === ZZ ? void 0 : ZZ.config
+       parentElement: function(kk) {
+         return Jk("Node", kk, "parentElement")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L181-L193` → after: `L103-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L103-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L103-L157) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L181-L193)

```diff
-       CZ = ZZ => {
-         var fZ;
-         return null === (fZ = NZ()) || void 0 === fZ ? void 0 : fZ[`_${ZZ}`]
-       };
-     class KZ {
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((ZZ, fZ) => {
-           this.resolve = ZZ, this.reject = fZ
-         }))
-       }
-       wrapCallback(ZZ) {
-         return (fZ, QZ) => {
-           fZ ? this.reject(fZ) : this.resolve(QZ), "function" === typeof ZZ && (this.promise.catch((() => {})), 1 === ZZ.length ? ZZ(fZ) : ZZ(fZ, QZ))
+       textContent: function(kk) {
+         return Jk("Node", kk, "textContent")
+       },
+       firstChild: function(kk) {
+         return Jk("Node", kk, "firstChild")
+       },
+       lastChild: function(kk) {
+         return Jk("Node", kk, "lastChild")
+       },
+       nextSibling: function(kk) {
+         return Jk("Node", kk, "nextSibling")
+       },
+       previousSibling: function(kk) {
+         return Jk("Node", kk, "previousSibling")
+       },
+       contains: function(kk, ek) {
+ ... (39 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L196-L204` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L160) · [Before (L196-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L196-L204)

```diff
-     }
- 
-     function vZ() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function uZ() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(vZ())
-     }
+     };
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L206-L208` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L162-L163) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L206-L208)

```diff
-     function qZ() {
-       const ZZ = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof ZZ && void 0 !== ZZ.id
+     function yk(kk) {
+       return kk.nodeType === kk.ELEMENT_NODE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L211-L212` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L166-L168) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L211-L212)

```diff
-     function zZ() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function Uk(kk) {
+       const ek = kk && "host" in kk && "mode" in kk && Ak.host(kk) || null;
+       return Boolean(ek && "shadowRoot" in ek && Ak.shadowRoot(ek) === kk)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L215-L217` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L171-L172) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L215-L217)

```diff
-     function hZ() {
-       const ZZ = vZ();
-       return ZZ.indexOf("MSIE ") >= 0 || ZZ.indexOf("Trident/") >= 0
+     function Rk(kk) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(kk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L220` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L175) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L220)

```diff
-     function oZ() {
+     function lk(kk) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L222` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L177-L182) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L222)

```diff
-         return "object" === typeof indexedDB
+         const Ck = kk.rules || kk.cssRules;
+         if (!Ck) return null;
+         let Xk = kk.href;
+         !Xk && kk.ownerNode && (Xk = kk.ownerNode.baseURI);
+         const Sk = Array.from(Ck, (kk => pk(kk, Xk))).join("");
+         return (ek = Sk).includes(" background-clip: text;") && !ek.includes(" -webkit-background-clip: text;") && (ek = ek.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ek
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L224` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L184) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L224)

```diff
-         return !1
+         return null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L228-L229` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L189-L193) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L228-L229)

```diff
-     function nZ() {
-       return new Promise(((ZZ, fZ) => {
+     function pk(kk, ek) {
+       if (function(kk) {
+           return "styleSheet" in kk
+         }(kk)) {
+         let ek;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L231-L241` → after: `L195-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L195-L202) · [Before (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L231-L241)

```diff
-           let QZ = !0;
-           const aZ = "validate-browser-context-for-indexeddb-analytics-module",
-             sZ = self.indexedDB.open(aZ);
-           sZ.onsuccess = () => {
-             sZ.result.close(), QZ || self.indexedDB.deleteDatabase(aZ), ZZ(!0)
-           }, sZ.onupgradeneeded = () => {
-             QZ = !1
-           }, sZ.onerror = () => {
-             var ZZ;
-             fZ((null === (ZZ = sZ.error) || void 0 === ZZ ? void 0 : ZZ.message) || "")
-           }
+           ek = lk(kk.styleSheet) || function(kk) {
+             const {
+               cssText: ek
+             } = kk;
+             if (ek.split('"').length < 3) return ek;
+             const Ck = ["@import", `url(${JSON.stringify(kk.href)})`];
+             return "" === kk.layerName ? Ck.push("layer") : kk.layerName && Ck.push(`layer(${kk.layerName})`), kk.supportsText && Ck.push(`supports(${kk.supportsText})`), kk.media.length && Ck.push(kk.media.mediaText), Ck.join(" ") + ";"
+           }(kk)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L243` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L204) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L243)

```diff
-           fZ(QZ)
+           ek = kk.cssText
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L245-L253` → after: `L206-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L206-L214) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L245-L253)

```diff
-       }))
-     }
- 
-     function JZ() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class cZ extends Error {
-       constructor(ZZ, fZ, QZ) {
-         super(fZ), this.code = ZZ, this.customData = QZ, this.name = "FirebaseError", Object.setPrototypeOf(this, cZ.prototype), Error.captureStackTrace && Error.captureStackTrace(this, bZ.prototype.create)
+         return kk.styleSheet.href ? hk(ek, kk.styleSheet.href) : ek
+       } {
+         let Ck = kk.cssText;
+         return function(kk) {
+           return "selectorText" in kk
+         }(kk) && kk.selectorText.includes(":") && (Ck = function(kk) {
+           const ek = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
+           return kk.replace(ek, "$1\\$2")
+         }(Ck)), ek ? hk(Ck, ek) : Ck
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L257-L271` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L218-L219) · [Before (L257-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L257-L271)

```diff
-       constructor(ZZ, fZ, QZ) {
-         this.service = ZZ, this.serviceName = fZ, this.errors = QZ
-       }
-       create(ZZ) {
-         const fZ = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           QZ = `${this.service}/${ZZ}`,
-           aZ = this.errors[ZZ],
-           sZ = aZ ? function(ZZ, fZ) {
-             return ZZ.replace(AZ, ((ZZ, QZ) => {
-               const aZ = fZ[QZ];
-               return null != aZ ? String(aZ) : `<${QZ}?>`
-             }))
-           }(aZ, fZ) : "Error",
-           GZ = `${this.serviceName}: ${sZ} (${QZ}).`;
-         return new cZ(QZ, GZ, fZ)
+       constructor() {
+         ik(this, "idNodeMap", new Map), ik(this, "nodeMetaMap", new WeakMap)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L273-L292` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L221-L224) · [Before (L273-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L273-L292)

```diff
-     }
-     const AZ = /\{\$([^}]+)}/g;
- 
-     function WZ(ZZ) {
-       for (const fZ in ZZ)
-         if (Object.prototype.hasOwnProperty.call(ZZ, fZ)) return !1;
-       return !0
-     }
- 
-     function SZ(ZZ, fZ) {
-       if (ZZ === fZ) return !0;
-       const QZ = Object.keys(ZZ),
-         aZ = Object.keys(fZ);
-       for (const sZ of QZ) {
-         if (!aZ.includes(sZ)) return !1;
-         const QZ = ZZ[sZ],
- ... (4 more removed lines; see GitHub link above)
+       getId(kk) {
+         var ek;
+         if (!kk) return -1;
+         return (null == (ek = this.getMeta(kk)) ? void 0 : ek.id) ?? -1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L294-L338` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L226-L227) · [Before (L294-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L294-L338)

```diff
-       for (const sZ of aZ)
-         if (!QZ.includes(sZ)) return !1;
-       return !0
-     }
- 
-     function LZ(ZZ) {
-       return null !== ZZ && "object" === typeof ZZ
-     }
- 
-     function eZ(ZZ) {
-       const fZ = [];
-       for (const [QZ, aZ] of Object.entries(ZZ)) Array.isArray(aZ) ? aZ.forEach((ZZ => {
-         fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(ZZ))
-       })) : fZ.push(encodeURIComponent(QZ) + "=" + encodeURIComponent(aZ));
-       return fZ.length ? "&" + fZ.join("&") : ""
-     }
- ... (29 more removed lines; see GitHub link above)
+       getNode(kk) {
+         return this.idNodeMap.get(kk) || null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L340-L343` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L229-L230) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L340-L343)

```diff
-       next(ZZ) {
-         this.forEachObserver((fZ => {
-           fZ.next(ZZ)
-         }))
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L345-L348` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L232-L233) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L345-L348)

```diff
-       error(ZZ) {
-         this.forEachObserver((fZ => {
-           fZ.error(ZZ)
-         })), this.close(ZZ)
+       getMeta(kk) {
+         return this.nodeMetaMap.get(kk) || null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L350-L353` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L235-L237) · [Before (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L350-L353)

```diff
-       complete() {
-         this.forEachObserver((ZZ => {
-           ZZ.complete()
-         })), this.close()
+       removeNodeFromMap(kk) {
+         const ek = this.getId(kk);
+         this.idNodeMap.delete(ek), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L355-L373` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L239-L240) · [Before (L355-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L355-L373)

```diff
-       subscribe(ZZ, fZ, QZ) {
-         let aZ;
-         if (void 0 === ZZ && void 0 === fZ && void 0 === QZ) throw new Error("Missing Observer.");
-         aZ = function(ZZ, fZ) {
-           if ("object" !== typeof ZZ || null === ZZ) return !1;
-           for (const QZ of fZ)
-             if (QZ in ZZ && "function" === typeof ZZ[QZ]) return !0;
-           return !1
-         }(ZZ, ["next", "error", "complete"]) ? ZZ : {
-           next: ZZ,
-           error: fZ,
-           complete: QZ
-         }, void 0 === aZ.next && (aZ.next = tZ), void 0 === aZ.error && (aZ.error = tZ), void 0 === aZ.complete && (aZ.complete = tZ);
-         const sZ = this.unsubscribeOne.bind(this, this.observers.length);
-         return this.finalized && this.task.then((() => {
-           try {
- ... (3 more removed lines; see GitHub link above)
+       has(kk) {
+         return this.idNodeMap.has(kk)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L375-L376` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L242-L243) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L375-L376)

```diff
-       unsubscribeOne(ZZ) {
-         void 0 !== this.observers && void 0 !== this.observers[ZZ] && (delete this.observers[ZZ], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       hasNode(kk) {
+         return this.nodeMetaMap.has(kk)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L380` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L245-L247) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L378-L380)

```diff
-       forEachObserver(ZZ) {
-         if (!this.finalized)
-           for (let fZ = 0; fZ < this.observers.length; fZ++) this.sendOne(fZ, ZZ)
+       add(kk, ek) {
+         const Ck = ek.id;
+         this.idNodeMap.set(Ck, kk), this.nodeMetaMap.set(kk, ek)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L382-L389` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L249-L255) · [Before (L382-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L382-L389)

```diff
-       sendOne(ZZ, fZ) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[ZZ]) try {
-             fZ(this.observers[ZZ])
-           } catch (QZ) {
-             "undefined" !== typeof console && console.error && console.error(QZ)
-           }
-         }))
+       replace(kk, ek) {
+         const Ck = this.getNode(kk);
+         if (Ck) {
+           const kk = this.nodeMetaMap.get(Ck);
+           kk && this.nodeMetaMap.set(ek, kk)
+         }
+         this.idNodeMap.set(kk, ek)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L391-L394` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L257-L258) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L391-L394)

```diff
-       close(ZZ) {
-         this.finalized || (this.finalized = !0, void 0 !== ZZ && (this.finalError = ZZ), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L398-L412` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L262-L263) · [Before (L398-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L398-L412)

```diff
-     function tZ() {}
-     const iZ = 1e3,
-       HZ = 2,
-       PZ = 144e5,
-       UZ = .5;
- 
-     function kZ(ZZ) {
-       let fZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HZ;
-       const QZ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iZ) * Math.pow(fZ, ZZ),
-         aZ = Math.round(UZ * QZ * (Math.random() - .5) * 2);
-       return Math.min(PZ, QZ + aZ)
-     }
- 
-     function VZ(ZZ) {
-       return ZZ && ZZ._delegate ? ZZ._delegate : ZZ
+     function fk() {
+       return new nk
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L459-L469` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L267-L276) · [Before (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L459-L469)

```diff
-       return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (yZ || (yZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return ZZ.apply(zZ(this), QZ), qZ(rZ.get(this))
-       } : function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return qZ(ZZ.apply(zZ(this), QZ))
-       } : function(fZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         const GZ = ZZ.call(zZ(this), fZ, ...aZ);
-         return gZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), qZ(GZ)
-       }
+       let {
+         element: ek,
+         maskInputOptions: Ck,
+         tagName: Xk,
+         type: Sk,
+         value: Tk,
+         maskInputFn: wk
+       } = kk, ik = Tk || "";
+       const Gk = Sk && ak(Sk);
+       return (Ck[Xk.toLowerCase()] || Gk && Ck[Gk]) && (ik = wk ? wk(ik, ek) : "*".repeat(ik.length)), ik
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L473-L489` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L280) · [Before (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L473-L489)

```diff
-       return "function" === typeof ZZ ? vZ(ZZ) : (ZZ instanceof IDBTransaction && function(ZZ) {
-         if (NZ.has(ZZ)) return;
-         const fZ = new Promise(((fZ, QZ) => {
-           const aZ = () => {
-               ZZ.removeEventListener("complete", sZ), ZZ.removeEventListener("error", GZ), ZZ.removeEventListener("abort", GZ)
-             },
-             sZ = () => {
-               fZ(), aZ()
-             },
-             GZ = () => {
-               QZ(ZZ.error || new DOMException("AbortError", "AbortError")), aZ()
-             };
-           ZZ.addEventListener("complete", sZ), ZZ.addEventListener("error", GZ), ZZ.addEventListener("abort", GZ)
-         }));
-         NZ.set(ZZ, fZ)
-       }(ZZ), fZ = ZZ, (pZ || (pZ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ZZ => fZ instanceof ZZ)) ? new Proxy(ZZ, KZ) : ZZ);
- ... (1 more removed lines; see GitHub link above)
+       return kk.toLowerCase()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L493-L512` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L285-L286) · [Before (L493-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L493-L512)

```diff
-       if (ZZ instanceof IDBRequest) return function(ZZ) {
-         const fZ = new Promise(((fZ, QZ) => {
-           const aZ = () => {
-               ZZ.removeEventListener("success", sZ), ZZ.removeEventListener("error", GZ)
-             },
-             sZ = () => {
-               fZ(qZ(ZZ.result)), aZ()
-             },
-             GZ = () => {
-               QZ(ZZ.error), aZ()
-             };
-           ZZ.addEventListener("success", sZ), ZZ.addEventListener("error", GZ)
-         }));
-         return fZ.then((fZ => {
-           fZ instanceof IDBCursor && rZ.set(fZ, ZZ)
-         })).catch((() => {})), CZ.set(fZ, ZZ), fZ
- ... (4 more removed lines; see GitHub link above)
+       const ek = kk.type;
+       return kk.hasAttribute("data-rr-is-password") ? "password" : ek ? ak(ek) : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L617` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L292) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L617)

```diff
-         ZZ.container.HfZ(fZ)
+         Ck = new URL(kk, ek ?? window.location.href)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L619` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L294) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L619)

```diff
-         WZ.debug(`Component ${fZ.name} failed to register with FirebaseApp ${ZZ.name}`, QZ)
+         return null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L624` → after: `L305-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L305-L319) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L624)

```diff
-       ZZ.container.addOrOverwriteComponent(fZ)
+       return (kk || "").replace(Mk, ((kk, Ck, Xk, Sk, Tk, wk) => {
+         const ik = Xk || Tk || wk,
+           Gk = Ck || Sk || "";
+         if (!ik) return kk;
+         if (jk.test(ik) || Lk.test(ik)) return `url(${Gk}${ik}${Gk})`;
+         if (zk.test(ik)) return `url(${Gk}${ik}${Gk})`;
+         if ("/" === ik[0]) return `url(${Gk}${function(kk){let ek="";return ek=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],ek=ek.split("?")[0],ek}(ek)+ik}${Gk})`;
+         const Vk = ik.split("#")[0],
+           Yk = ik.substring(Vk.length),
+           dk = ek.split("#")[0].split("/"),
+           uk = Vk.split("/");
+         dk.pop();
+         for (const ek of uk) "." !== ek && (".." === ek ? dk.pop() : dk.push(ek));
+         return `url(${Gk}${dk.join("/")}${Yk}${Gk})`
+       }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L628-L639` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L326) · [Before (L628-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L628-L639)

```diff
-       const fZ = ZZ.name;
-       if (ff.has(fZ)) return WZ.debug(`There were multiple attempts to register component ${fZ}.`), !1;
-       ff.set(fZ, ZZ);
-       for (const QZ of Zf.values()) Qf(QZ, ZZ);
-       return !0
-     }
- 
-     function Gf(ZZ, fZ) {
-       const QZ = ZZ.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return QZ && QZ.triggerHeartbeat(), ZZ.container.getProvider(fZ)
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.replace(sk, "") : kk.replace(Ek, "$1")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L643-L705` → after: `L330-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L330-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L330-L375) · [Before (L643-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L643-L705)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jZ;
-       Gf(ZZ, fZ).clearInstance(QZ)
-     }
- 
-     function yf() {
-       ff.clear()
-     }
-     const rf = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
- ... (47 more removed lines; see GitHub link above)
+       return function(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Xk = Array.from(ek.childNodes),
+           Sk = [];
+         let Tk = 0;
+         if (Xk.length > 1 && kk && "string" === typeof kk) {
+           let ek = Ik(kk, Ck);
+           const wk = ek.length / kk.length;
+           for (let ik = 1; ik < Xk.length; ik++)
+             if (Xk[ik].textContent && "string" === typeof Xk[ik].textContent) {
+               const Gk = Ik(Xk[ik].textContent, Ck),
+                 Vk = 100;
+               let Yk = 3;
+               for (; Yk < Gk.length && (Gk[Yk].match(/[a-zA-Z0-9]/) || -1 !== Gk.indexOf(Gk.substring(0, Yk), 1)); Yk++);
+               for (; Yk < Gk.length; Yk++) {
+                 let dk = Gk.substring(0, Yk),
+ ... (30 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L707-L727` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L377-L378) · [Before (L707-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L707-L727)

```diff
-       }
-       const sZ = Object.assign({
-           name: jZ,
-           automaticDataCollectionEnabled: !1
-         }, fZ),
-         pZ = sZ.name;
-       if ("string" !== typeof pZ || !pZ) throw Nf.create("bad-app-name", {
-         appName: String(pZ)
-       });
-       if (QZ || (QZ = (0, GZ.M)()), !QZ) throw Nf.create("no-options");
-       const yZ = Zf.get(pZ);
-       if (yZ) {
-         if ((0, GZ.F)(QZ, yZ.options) && (0, GZ.F)(sZ, yZ.config)) return yZ;
-         throw Nf.create("duplicate-app", {
-           appName: pZ
-         })
- ... (5 more removed lines; see GitHub link above)
+         return Sk.push(kk), Sk
+       }(kk, ek).join("/* rr_split */")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L731-L737` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L384) · [Before (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L731-L737)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jZ;
-       const fZ = Zf.get(ZZ);
-       if (!fZ && ZZ === jZ && (0, GZ.M)()) return Cf();
-       if (!fZ) throw Nf.create("no-app", {
-         appName: ZZ
-       });
-       return fZ
+       return Wk++
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L740-L745` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L391-L392) · [Before (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L740-L745)

```diff
-     function vf() {
-       return Array.from(Zf.values())
-     }
-     async function uf(ZZ) {
-       const fZ = ZZ.name;
-       Zf.has(fZ) && (Zf.delete(fZ), await Promise.all(ZZ.container.getProviders().map((ZZ => ZZ.delete()))), ZZ.isDeleted = !0)
+     function Fk(kk, ek) {
+       return ek && "" !== ek.trim() ? ee(kk, ek) : ek
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L748-L761` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L395-L396) · [Before (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L748-L761)

```diff
-     function qf(ZZ, fZ, QZ) {
-       var sZ;
-       let GZ = null !== (sZ = BZ[ZZ]) && void 0 !== sZ ? sZ : ZZ;
-       QZ && (GZ += `-${QZ}`);
-       const pZ = GZ.match(/\s|\//),
-         yZ = fZ.match(/\s|\//);
-       if (pZ || yZ) {
-         const ZZ = [`Unable to register library "${GZ}" with version "${fZ}":`];
-         return pZ && ZZ.push(`library name "${GZ}" contains illegal characters (whitespace or "/")`), pZ && yZ && ZZ.push("and"), yZ && ZZ.push(`version name "${fZ}" contains illegal characters (whitespace or "/")`), void WZ.warn(ZZ.join(" "))
-       }
-       sf(new aZ.g(`${GZ}-version`, (() => ({
-         library: GZ,
-         version: fZ
-       })), "VERSION"))
+     function ke(kk) {
+       return Boolean("svg" === kk.tagName || kk.ownerSVGElement)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L765-L766` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L400-L404) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L765-L766)

```diff
-       if (null !== ZZ && "function" !== typeof ZZ) throw Nf.create("invalid-log-argument");
-       (0, sZ.i)(ZZ, fZ)
+       let Ck = Bk.get(kk);
+       if (Ck || (Ck = kk.createElement("a"), Bk.set(kk, Ck)), ek) {
+         if (ek.startsWith("blob:") || ek.startsWith("data:")) return ek
+       } else ek = "";
+       return Ck.setAttribute("href", ek), Ck.href
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L769-L770` → after: `L407-L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L407-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L407-L8779) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L769-L770)

```diff
-     function hf(ZZ) {
-       (0, sZ.h)(ZZ)
+     function Ce(kk, ek, Ck, Xk) {
+       return Xk ? "src" === Ck || "href" === Ck && ("use" !== ek || "#" !== Xk[0]) || "xlink:href" === Ck && "#" !== Xk[0] || "background" === Ck && ["table", "td", "th"].includes(ek) ? Fk(kk, Xk) : "srcset" === Ck ? function(kk, ek) {
+         if ("" === ek.trim()) return ek;
+         let Ck = 0;
+ 
+         function Xk(kk) {
+           let Xk;
+           const Sk = kk.exec(ek.substring(Ck));
+           return Sk ? (Xk = Sk[0], Ck += Xk.length, Xk) : ""
+         }
+         const Sk = [];
+         for (; Xk(Nk), !(Ck >= ek.length);) {
+           let Tk = Xk(gk);
+           if ("," === Tk.slice(-1)) Tk = Fk(kk, Tk.substring(0, Tk.length - 1)), Sk.push(Tk);
+           else {
+             let Xk = "";
+ ... (8357 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L772-L773` → after: `L8781-L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8781-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L8781-L8805) · [Before (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L772-L773)

```diff
-     const of = "firebase-heartbeat-store";
-     let nf = null;
+     class pw {
+       constructor() {
+         Tk(this, "nodeMap", new WeakMap), Tk(this, "active", !1)
+       }
+       inOtherBuffer(kk, ek) {
+         const Ck = this.nodeMap.get(kk);
+         return Ck && Array.from(Ck).some((kk => kk !== ek))
+       }
+       add(kk, ek) {
+         this.active || (this.active = !0, requestAnimationFrame((() => {
+           this.nodeMap = new WeakMap, this.active = !1
+         }))), this.nodeMap.set(kk, (this.nodeMap.get(kk) || new Set).add(ek))
+       }
+       destroy() {}
+     }
+     let nw, fw, Zw, aw = !1;
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L776-L796` → after: `L8808-L9345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8808-L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L8808-L9345) · [Before (L776-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L776-L796)

```diff
-       return nf || (nf = function(ZZ, fZ) {
-         let {
-           blocked: QZ,
-           upgrade: aZ,
-           blocking: sZ,
-           terminated: GZ
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const pZ = indexedDB.open(ZZ, fZ),
-           yZ = qZ(pZ);
-         return aZ && pZ.addEventListener("upgradeneeded", (ZZ => {
-           aZ(qZ(pZ.result), ZZ.oldVersion, ZZ.newVersion, qZ(pZ.transaction), ZZ)
-         })), QZ && pZ.addEventListener("blocked", (ZZ => QZ(ZZ.oldVersion, ZZ.newVersion, ZZ))), yZ.then((ZZ => {
-           GZ && ZZ.addEventListener("close", (() => GZ())), sZ && ZZ.addEventListener("versionchange", (ZZ => sZ(ZZ.oldVersion, ZZ.newVersion, ZZ)))
-         })).catch((() => {})), yZ
-       }("firebase-heartbeat-database", 1, {
-         upgrade: (ZZ, fZ) => {
- ... (5 more removed lines; see GitHub link above)
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       const {
+         emit: ek,
+         checkoutEveryNms: Ck,
+         checkoutEveryNth: Xk,
+         blockClass: Sk = "rr-block",
+         blockSelector: Tk = null,
+         ignoreClass: wk = "rr-ignore",
+         ignoreSelector: ik = null,
+         maskTextClass: Gk = "rr-mask",
+         maskTextSelector: Vk = null,
+         inlineStylesheet: Yk = !0,
+         maskAllInputs: dk,
+         maskInputOptions: uk,
+         slimDOMOptions: Kk,
+         maskInputFn: Qk,
+ ... (522 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L798` → after: `L9347-L9415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9347-L9415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L9347-L9415) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L798)

```diff
-       }))), nf
+       }
+     }
+     bw.addCustomEvent = (kk, ek) => {
+       if (!aw) throw new Error("please add custom event after start recording");
+       nw({
+         type: qT.Custom,
+         data: {
+           tag: kk,
+           payload: ek
+         }
+       })
+     }, bw.freezePage = () => {
+       vT.forEach((kk => kk.freeze()))
+     }, bw.takeFullSnapshot = kk => {
+       if (!aw) throw new Error("please take full snapshot after start recording");
+       fw(kk)
+ ... (53 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L800` → after: `L9417-L9431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9417-L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L9417-L9431) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L800)

```diff
-     async function bf(ZZ, fZ) {
+ 
+     function jw(kk, ek) {
+       if (kk.type === qT.IncrementalSnapshot && kk.data.source === bT.MouseMove && kk.data.positions && kk.data.positions.length) {
+         const Ck = kk.data.positions[0].timeOffset,
+           Xk = kk.timestamp + Ck;
+         return kk.delay = Xk - ek, Xk - ek
+       }
+       return kk.delay = kk.timestamp - ek, kk.delay
+     }
+ 
+     function Lw(kk, ek) {
+       var Ck = "function" == typeof Symbol && kk[Symbol.iterator];
+       if (!Ck) return kk;
+       var Xk, Sk, Tk = Ck.call(kk),
+         wk = [];
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L802-L804` → after: `L9433-L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9433-L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L9433-L9434) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L802-L804)

```diff
-         const QZ = (await Jf()).transaction(of, "readwrite"),
-           aZ = QZ.objectStore(of);
-         await aZ.put(fZ, Af(ZZ)), await QZ.done
+         for (;
+           (void 0 === ek || ek-- > 0) && !(Xk = Tk.next()).done;) wk.push(Xk.value)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L806-L811` → after: `L9436-L10059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9436-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L9436-L10059) · [Before (L806-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L806-L811)

```diff
-         if (QZ instanceof GZ.k) WZ.warn(QZ.message);
-         else {
-           const ZZ = Nf.create("idb-set", {
-             originalErrorMessage: null === QZ || void 0 === QZ ? void 0 : QZ.message
-           });
-           WZ.warn(ZZ.message)
+         Sk = {
+           error: ik
+         }
+       } finally {
+         try {
+           Xk && !Xk.done && (Ck = Tk.return) && Ck.call(Tk)
+         } finally {
+           if (Sk) throw Sk.error
+         }
+       }
+       return wk
+     }
+     var zw, hw;
+     (hw = zw || (zw = {}))[hw.NotStarted = 0] = "NotStarted", hw[hw.Running = 1] = "Running", hw[hw.Stopped = 2] = "Stopped";
+     var Dw = {
+       type: "xstate.init"
+ ... (608 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L817` → after: `L10156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10156) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L817)

```diff
-       return `${ZZ.name}!${ZZ.options.appId}`
+       return kk.type == qT.IncrementalSnapshot && (kk.data.source == bT.TouchMove || kk.data.source == bT.MouseInteraction && kk.data.type == rT.TouchStart)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L820-L845` → after: `L10159-L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10159-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10159-L10164) · [Before (L820-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L820-L845)

```diff
-       constructor(ZZ) {
-         this.container = ZZ, this._heartbeatsCache = null;
-         const fZ = this.container.getProvider("app").getImmediate();
-         this.PfZ = new Lf(fZ), this._heartbeatsCachePromise = this.PfZ.read().then((ZZ => (this._heartbeatsCache = ZZ, ZZ)))
-       }
-       async triggerHeartbeat() {
-         const ZZ = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           fZ = Sf();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== fZ && !this._heartbeatsCache.heartbeats.some((ZZ => ZZ.date === fZ))) return this._heartbeatsCache.heartbeats.push({
-           date: fZ,
-           agent: ZZ
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((ZZ => {
-           const fZ = new Date(ZZ.date).valueOf();
-           return Date.now() - fZ <= 2592e6
-         })), this.PfZ.overwrite(this._heartbeatsCache)
-       }
- ... (10 more removed lines; see GitHub link above)
+       constructor(kk, ek) {
+         var Ck = this;
+         if (Tk(this, "wrapper"), Tk(this, "iframe"), Tk(this, "UNSAFE_replayCanvas", !1), Tk(this, "service"), Tk(this, "speedService"), Tk(this, "config"), Tk(this, "usingVirtualDom", !1), Tk(this, "virtualDom", new po), Tk(this, "mouse"), Tk(this, "mouseTail", null), Tk(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const ek of [this.mouseTail, this.iframe]) ek && (ek.setAttribute("width", String(kk.width)), ek.setAttribute("height", String(kk.height)))
+           })), Tk(this, "applyEventsSynchronously", (kk => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L847-L858` → after: `L10166-L10173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10166-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10166-L10173) · [Before (L847-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L847-L858)

```diff
-               const ZZ = QZ.find((ZZ => ZZ.agent === sZ.agent));
-               if (ZZ) {
-                 if (ZZ.dates.push(sZ.date), ef(QZ) > fZ) {
-                   ZZ.dates.pop();
-                   break
-                 }
-               } else if (QZ.push({
-                   agent: sZ.agent,
-                   dates: [sZ.date]
-                 }), ef(QZ) > fZ) {
-                 QZ.pop();
-                 break
+               switch (ek.type) {
+                 case qT.DomContentLoaded:
+                 case qT.Load:
+                   continue;
+                 case qT.FullSnapshot:
+                 case qT.Meta:
+                 case qT.Plugin:
+                 case qT.IncrementalSnapshot:
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L860` → after: `L10175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10175) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L860)

```diff
-               aZ = aZ.slice(1)
+               this.getCastFn(ek, !0)()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L862-L864` → after: `L10177-L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10177-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10177-L10221) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: QZ,
-               unsentEntries: aZ
+           })), Tk(this, "getCastFn", (function(kk) {
+             let ek, Xk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             switch (kk.type) {
+               case qT.DomContentLoaded:
+               case qT.Load:
+                 break;
+               case qT.Custom:
+                 ek = () => {
+                   Ck.emitter.emit(zT.CustomEvent, kk)
+                 };
+                 break;
+               case qT.Meta:
+                 ek = () => Ck.emitter.emit(zT.Resize, {
+                   width: kk.data.width,
+                   height: kk.data.height
+                 });
+ ... (29 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L866-L890` → after: `L10223-L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10223-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10223-L10295) · [Before (L866-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L866-L890)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           aZ = (0, GZ.w)(JSON.stringify({
-             version: 2,
-             heartbeats: fZ
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = ZZ, QZ.length > 0 ? (this._heartbeatsCache.heartbeats = QZ, await this.PfZ.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.PfZ.overwrite(this._heartbeatsCache)), aZ
-       }
-     }
- 
-     function Sf() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class Lf {
-       constructor(ZZ) {
-         this.app = ZZ, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
- ... (9 more removed lines; see GitHub link above)
+             return () => {
+               ek && ek();
+               for (const ek of Ck.config.plugins || []) ek.handler && ek.handler(kk, Xk, {
+                 replayer: Ck
+               });
+               Ck.service.send({
+                 type: "CAST_EVENT",
+                 payload: {
+                   event: kk
+                 }
+               });
+               const Sk = Ck.service.state.context.events.length - 1;
+               if (!Ck.config.liveMode && kk === Ck.service.state.context.events[Sk]) {
+                 const ek = () => {
+                   Sk < Ck.service.state.context.events.length - 1 || (Ck.backToNormal(), Ck.service.send("END"), Ck.emitter.emit(zT.Finish))
+                 };
+ ... (57 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L892-L897` → after: `L10297-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10297-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10297-L10367) · [Before (L892-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L892-L897)

```diff
-               if (fZ instanceof GZ.k) WZ.warn(fZ.message);
-               else {
-                 const ZZ = Nf.create("idb-get", {
-                   originalErrorMessage: null === fZ || void 0 === fZ ? void 0 : fZ.message
-                 });
-                 WZ.warn(ZZ.message)
+               this.warn(kk)
+             }
+             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
+               for (const kk in this.legacy_missingNodeRetryMap) try {
+                 const ek = this.legacy_missingNodeRetryMap[kk],
+                   Xk = yo(ek.node, this.mirror, this.virtualDom.mirror);
+                 co(Xk, ek.node, Ck, this.virtualDom.mirror), ek.node = Xk
+               } catch (ek) {
+                 this.warn(ek)
+               }
+             this.constructedStyleMutations.forEach((kk => {
+               this.applyStyleSheetMutation(kk)
+             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((kk => {
+               this.applyAdoptedStyleSheet(kk)
+             })), this.adoptedStyleSheets = []
+           }
+ ... (55 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L903-L914` → after: `L10371-L10385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10371-L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10371-L10385) · [Before (L903-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L903-L914)

```diff
-         }
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(ZZ) {
-         var fZ;
-         if (await this._canUseIndexedDBPromise) {
-           const QZ = await this.read();
-           return bf(this.app, {
-             lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
-             heartbeats: ZZ.heartbeats
+         }, {
+           actions: {
+             setSpeed: (kk, ek) => {
+               "payload" in ek && kk.timer.setSpeed(ek.payload.speed)
+             },
+             recordSpeed: sw({
+               normalSpeed: kk => kk.timer.speed
+             }),
+             restoreSpeed: kk => {
+               kk.timer.setSpeed(kk.normalSpeed)
+             }
+           }
+         })), this.speedService.start(), this.speedService.subscribe((kk => {
+           this.emitter.emit(zT.StateChange, {
+             speed: kk
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L918-L926` → after: `L10413-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10413-L10414) · [Before (L918-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L918-L926)

```diff
-       async add(ZZ) {
-         var fZ;
-         if (await this._canUseIndexedDBPromise) {
-           const QZ = await this.read();
-           return bf(this.app, {
-             lastSentHeartbeatDate: null !== (fZ = ZZ.lastSentHeartbeatDate) && void 0 !== fZ ? fZ : QZ.lastSentHeartbeatDate,
-             heartbeats: [...QZ.heartbeats, ...ZZ.heartbeats]
-           })
-         }
+       get timer() {
+         return this.service.state.context.timer
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L928-L947` → after: `L10416-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10416-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10416-L10420) · [Before (L928-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L928-L947)

```diff
-     }
- 
-     function ef(ZZ) {
-       return (0, GZ.w)(JSON.stringify({
-         version: 2,
-         heartbeats: ZZ
-       })).length
-     }
-     var Mf;
-     Mf = "", sf(new aZ.g("platform-logger", (ZZ => new cZ(ZZ)), "PRIVATE")), sf(new aZ.g("heartbeat", (ZZ => new Wf(ZZ)), "PRIVATE")), qf(bZ, AZ, Mf), qf(bZ, AZ, "esm2017"), qf("fire-js", "")
-   },
-   44412: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ,
-       g: () => sZ
-     });
- ... (4 more removed lines; see GitHub link above)
+       on(kk, ek) {
+         return this.emitter.on(kk, ek), this
+       }
+       off(kk, ek) {
+         return this.emitter.off(kk, ek), this
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L949-L950` → after: `L10422-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10422-L10430) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L949-L950)

```diff
-       setInstantiationMode(ZZ) {
-         return this.instantiationMode = ZZ, this
+       setConfig(kk) {
+         Object.keys(kk).forEach((ek => {
+           kk[ek], this.config[ek] = kk[ek]
+         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof kk.speed && this.speedService.send({
+           type: "SET_SPEED",
+           payload: {
+             speed: kk.speed
+           }
+         }), "undefined" !== typeof kk.mouseTail && (!1 === kk.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L952-L953` → after: `L10432-L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10432-L10439) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L952-L953)

```diff
-       setMultipleInstances(ZZ) {
-         return this.multipleInstances = ZZ, this
+       getMetaData() {
+         const kk = this.service.state.context.events[0],
+           ek = this.service.state.context.events[this.service.state.context.events.length - 1];
+         return {
+           startTime: kk.timestamp,
+           endTime: ek.timestamp,
+           totalTime: ek.timestamp - kk.timestamp
+         }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L955-L956` → after: `L10441-L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10441-L10442) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L955-L956)

```diff
-       setServiceProps(ZZ) {
-         return this.serviceProps = ZZ, this
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L958-L959` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10444-L10449) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L958-L959)

```diff
-       setInstanceCreatedCallback(ZZ) {
-         return this.onInstanceCreated = ZZ, this
+       getTimeOffset() {
+         const {
+           baselineTime: kk,
+           events: ek
+         } = this.service.state.context;
+         return kk - ek[0].timestamp
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L961-L978` → after: `L10451-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10451-L10452) · [Before (L961-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L961-L978)

```diff
-     }
-     const GZ = "[DEFAULT]";
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.name = ZZ, this.container = fZ, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(ZZ) {
-         const fZ = this.normalizeInstanceIdentifier(ZZ);
-         if (!this.instancesDeferred.has(fZ)) {
-           const ZZ = new aZ.d;
-           if (this.instancesDeferred.set(fZ, ZZ), this.isInitialized(fZ) || this.shouldAutoInitialize()) try {
-             const QZ = this.getOrInitializeService({
-               instanceIdentifier: fZ
-             });
-             QZ && ZZ.resolve(QZ)
-           } catch (QZ) {}
- ... (2 more removed lines; see GitHub link above)
+       getMirror() {
+         return this.mirror
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L980-L995` → after: `L10454-L10464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10454-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10454-L10464) · [Before (L980-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L980-L995)

```diff
-       getImmediate(ZZ) {
-         var fZ;
-         const QZ = this.normalizeInstanceIdentifier(null === ZZ || void 0 === ZZ ? void 0 : ZZ.identifier),
-           aZ = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.optional) && void 0 !== fZ && fZ;
-         if (!this.isInitialized(QZ) && !this.shouldAutoInitialize()) {
-           if (aZ) return null;
-           throw Error(`Service ${this.name} is not available`)
-         }
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: QZ
-           })
-         } catch (sZ) {
-           if (aZ) return null;
-           throw sZ
-         }
+       play() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         var ek, Ck;
+         this.service.state.matches("paused") || this.service.send({
+           type: "PAUSE"
+         }), this.service.send({
+           type: "PLAY",
+           payload: {
+             timeOffset: kk
+           }
+         }), null == (Ck = null == (ek = this.iframe.contentDocument) ? void 0 : ek.getElementsByTagName("html")[0]) || Ck.classList.remove("rrweb-paused"), this.emitter.emit(zT.Start)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L997-L998` → after: `L10466-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10466-L10472) · [Before (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L997-L998)

```diff
-       getComponent() {
-         return this.component
+       pause(kk) {
+         var ek, Ck;
+         void 0 === kk && this.service.state.matches("playing") && this.service.send({
+           type: "PAUSE"
+         }), "number" === typeof kk && (this.play(kk), this.service.send({
+           type: "PAUSE"
+         })), null == (Ck = null == (ek = this.iframe.contentDocument) ? void 0 : ek.getElementsByTagName("html")[0]) || Ck.classList.add("rrweb-paused"), this.emitter.emit(zT.Pause)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1000-L1018` → after: `L10474-L10485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10474-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10474-L10485) · [Before (L1000-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1000-L1018)

```diff
-       setComponent(ZZ) {
-         if (ZZ.name !== this.name) throw Error(`Mismatching Component ${ZZ.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = ZZ, this.shouldAutoInitialize()) {
-           if (function(ZZ) {
-               return "EAGER" === ZZ.instantiationMode
-             }(ZZ)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: GZ
-             })
-           } catch (fZ) {}
-           for (const [ZZ, QZ] of this.instancesDeferred.entries()) {
-             const aZ = this.normalizeInstanceIdentifier(ZZ);
-             try {
-               const ZZ = this.getOrInitializeService({
-                 instanceIdentifier: aZ
- ... (3 more removed lines; see GitHub link above)
+       resume() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(kk), this.emitter.emit(zT.Resume)
+       }
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(zT.Destroy)
+       }
+       startLive(kk) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: kk
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1020` → after: `L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10487) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1020)

```diff
-         }
+         })
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1022-L1024` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10489-L10496) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1022-L1024)

```diff
-       clearInstance() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         this.instancesDeferred.delete(ZZ), this.instancesOptions.delete(ZZ), this.instances.delete(ZZ)
+       addEvent(kk) {
+         const ek = this.config.unpackFn ? this.config.unpackFn(kk) : kk;
+         Vi(ek) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: ek
+           }
+         })))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1026-L1028` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10498-L10499) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1026-L1028)

```diff
-       async delete() {
-         const ZZ = Array.from(this.instances.values());
-         await Promise.all([...ZZ.filter((ZZ => "INTERNAL" in ZZ)).map((ZZ => ZZ.INTERNAL.delete())), ...ZZ.filter((ZZ => "_delete" in ZZ)).map((ZZ => ZZ._delete()))])
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1030-L1031` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10501-L10502) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1033-L1035` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10504-L10505) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1033-L1035)

```diff
-       isInitialized() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.instances.has(ZZ)
+       resetCache() {
+         this.cache = BC()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1037-L1039` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10507-L10519) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1037-L1039)

```diff
-       getOptions() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.instancesOptions.get(ZZ) || {}
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var ek;
+           if (!kk.root.isConnected) throw new Error(FC);
+           const Ck = kk.root.ownerDocument.createElement("iframe");
+           for (const [Sk, Tk] of Object.entries(kk.iframeAttributes || {})) "sandbox" !== Sk && Ck.setAttribute(Sk, Tk);
+           Ck.setAttribute("sandbox", "allow-same-origin"), kk.root.appendChild(Ck);
+           const Xk = Ck.contentDocument;
+           if (!Xk || !Ck.contentWindow) throw null == (ek = Ck.parentNode) || ek.removeChild(Ck), new Error(FC);
+           return kX.add(Xk), Ck
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (rw(this.iframe.contentWindow, this.iframe.contentDocument), QT(this.iframe.contentWindow))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1041-L1042` → after: `L10521-L10550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10521-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10521-L10550) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1041-L1042)

```diff
-       initialize() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       rebuildFullSnapshot(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const Ck = [],
+           Xk = new Set,
+           Sk = (ek, Sk) => {
+             if ("DIALOG" === ek.nodeName && Xk.add(ek), this.collectIframeAndAttachDocument(Ck, ek), this.mediaManager.isSupportedMediaElement(ek)) {
+               const {
+                 events: Ck
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(ek, kk.timestamp - Ck[0].timestamp, this.mirror)
+             }
+             for (const kk of this.config.plugins || []) kk.onBuild && kk.onBuild(ek, {
+               id: Sk,
+               replayer: this
+ ... (14 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1044-L1053` → after: `L10552-L10618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10552-L10618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10552-L10618) · [Before (L1044-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1044-L1053)

```diff
-           options: fZ = {}
-         } = ZZ, QZ = this.normalizeInstanceIdentifier(ZZ.instanceIdentifier);
-         if (this.isInitialized(QZ)) throw Error(`${this.name}(${QZ}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const aZ = this.getOrInitializeService({
-           instanceIdentifier: QZ,
-           options: fZ
-         });
-         for (const [sZ, GZ] of this.instancesDeferred.entries()) {
-           QZ === this.normalizeInstanceIdentifier(sZ) && GZ.resolve(aZ)
+           documentElement: Tk,
+           head: wk
+         } = this.iframe.contentDocument;
+         this.insertStyleRules(Tk, wk), Xk.forEach((kk => oi(kk))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(zT.FullsnapshotRebuilded, kk), ek || this.waitForStylesheetLoad … [truncated]
+       }
+       insertStyleRules(kk, ek) {
+         var Ck;
+         const Xk = (Sk = this.config.blockClass, [`.${Sk} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var Sk;
+         if (this.config.pauseAnimation && Xk.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Xk.length)
+           if (this.usingVirtualDom) {
+             const Ck = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(Ck, Eo(Ck, this.virtualDom.unserializedId)), kk.insertBefore(Ck, ek), Ck.rules.push({
+               source: bT.StyleSheetRule,
+               adds: Xk.map(((kk, ek) => ({
+                 rule: kk,
+ ... (51 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1057` → after: `L10621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10621) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1057)

```diff
-       onInit(ZZ, fZ) {
+       waitForStylesheetLoad() {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1059-L1064` → after: `L10623-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10623-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10623-L10642) · [Before (L1059-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1059-L1064)

```diff
-         const aZ = this.normalizeInstanceIdentifier(fZ),
-           sZ = null !== (QZ = this.onInitCallbacks.get(aZ)) && void 0 !== QZ ? QZ : new Set;
-         sZ.add(ZZ), this.onInitCallbacks.set(aZ, sZ);
-         const GZ = this.instances.get(aZ);
-         return GZ && ZZ(GZ, aZ), () => {
-           sZ.delete(ZZ)
+         const ek = null == (kk = this.iframe.contentDocument) ? void 0 : kk.head;
+         if (ek) {
+           const kk = new Set;
+           let Ck, Xk = this.service.state;
+           const Sk = () => {
+             Xk = this.service.state
+           };
+           this.emitter.on(zT.Start, Sk), this.emitter.on(zT.Pause, Sk);
+           const Tk = () => {
+             this.emitter.off(zT.Start, Sk), this.emitter.off(zT.Pause, Sk)
+           };
+           ek.querySelectorAll('link[rel="stylesheet"]').forEach((ek => {
+             ek.sheet || (kk.add(ek), ek.addEventListener("load", (() => {
+               kk.delete(ek), 0 === kk.size && -1 !== Ck && (Xk.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(zT.LoadStylesheetEnd), Ck && clearTimeout(Ck), Tk())
+             })))
+           })), kk.size > 0 && (this.service.send({
+ ... (4 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1067-L1072` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10645-L10653) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(ZZ, fZ) {
-         const QZ = this.onInitCallbacks.get(fZ);
-         if (QZ)
-           for (const sZ of QZ) try {
-             sZ(ZZ, fZ)
-           } catch (aZ) {}
+       async preloadAllImages() {
+         const kk = [];
+         for (const ek of this.service.state.context.events)
+           if (ek.type === qT.IncrementalSnapshot && ek.data.source === bT.CanvasMutation) {
+             kk.push(this.deserializeAndPreloadCanvasEvents(ek.data, ek));
+             ("commands" in ek.data ? ek.data.commands : [ek.data]).forEach((kk => {
+               this.preloadImages(kk, ek)
+             }))
+           } return Promise.all(kk)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1074-L1086` → after: `L10655-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10655-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10655-L10687) · [Before (L1074-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1074-L1086)

```diff
-       getOrInitializeService(ZZ) {
-         let {
-           instanceIdentifier: fZ,
-           options: QZ = {}
-         } = ZZ, aZ = this.instances.get(fZ);
-         if (!aZ && this.component && (aZ = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (sZ = fZ, sZ === GZ ? void 0 : sZ),
-             options: QZ
-           }), this.instances.set(fZ, aZ), this.instancesOptions.set(fZ, QZ), this.invokeOnInitCallbacks(aZ, fZ), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, fZ, aZ)
-         } catch (pZ) {}
-         var sZ;
-         return aZ || null
+       preloadImages(kk, ek) {
+         if ("drawImage" === kk.property && "string" === typeof kk.args[0] && !this.imageMap.has(ek)) {
+           const kk = document.createElement("canvas"),
+             ek = kk.getContext("2d"),
+             Ck = null == ek ? void 0 : ek.createImageData(kk.width, kk.height);
+           null == ek || ek.putImageData(Ck, 0, 0)
+         }
+       }
+       async deserializeAndPreloadCanvasEvents(kk, ek) {
+         if (!this.canvasEventMap.has(ek)) {
+           const Ck = {
+             isUnchanged: !0
+           };
+           if ("commands" in kk) {
+             const Xk = await Promise.all(kk.commands.map((async kk => {
+               const ek = await Promise.all(kk.args.map(ki(this.imageMap, null, Ck)));
+ ... (17 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1088-L1090` → after: `L10689-L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10689-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10689-L10850) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GZ;
-         return this.component ? this.component.multipleInstances ? ZZ : GZ : ZZ
+       applyIncremental(kk, ek) {
+         var Ck, Xk, Sk;
+         const {
+           data: Tk
+         } = kk;
+         switch (Tk.source) {
+           case bT.Mutation:
+             try {
+               this.applyMutation(Tk, ek)
+             } catch (wk) {
+               this.warn(`Exception in mutation ${wk.message||wk}`, Tk)
+             }
+             break;
+           case bT.Drag:
+           case bT.TouchMove:
+           case bT.MouseMove:
+ ... (146 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1092-L1093` → after: `L10852-L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L10852-L11020) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       applyMutation(kk, ek) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && ek && (this.usingVirtualDom = !0, ho(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const Gk in this.legacy_missingNodeRetryMap) try {
+             const kk = this.legacy_missingNodeRetryMap[Gk],
+               ek = zo(kk.node, this.virtualDom, this.mirror);
+             ek && (kk.node = ek)
+           } catch (ik) {
+             this.warn(ik)
+           }
+         const Ck = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         kk.removes = kk.removes.filter((ek => !!Ck.getNode(ek.id) || (this.warnNodeNotFound(kk, ek.id), !1))), kk.removes.forEach((ek => {
+           var Xk;
+           const Sk = Ck.getNode(ek.id);
+           if (!Sk) return;
+           let Tk = Ck.getNode(ek.parentId);
+           if (!Tk) return this.warnNodeNotFound(kk, ek.parentId);
+ ... (153 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1095-L1098` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11022-L11043) · [Before (L1095-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1095-L1098)

```diff
-     }
-     class yZ {
-       constructor(ZZ) {
-         this.name = ZZ, this.providers = new Map
+       applyScroll(kk, ek) {
+         var Ck, Xk;
+         const Sk = this.mirror.getNode(kk.id);
+         if (!Sk) return this.debugNodeNotFound(kk, kk.id);
+         const Tk = this.mirror.getMeta(Sk);
+         if (Sk === this.iframe.contentDocument) null == (Ck = this.iframe.contentWindow) || Ck.scrollTo({
+           top: kk.y,
+           left: kk.x,
+           behavior: ek ? "auto" : "smooth"
+         });
+         else if ((null == Tk ? void 0 : Tk.type) === hT.Document) null == (Xk = Sk.defaultView) || Xk.scrollTo({
+           top: kk.y,
+           left: kk.x,
+           behavior: ek ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1100-L1103` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11045-L11050) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1100-L1103)

```diff
-       HfZ(ZZ) {
-         const fZ = this.getProvider(ZZ.name);
-         if (fZ.isComponentSet()) throw new Error(`Component ${ZZ.name} has already been registered with ${this.name}`);
-         fZ.setComponent(ZZ)
+       applyInput(kk) {
+         const ek = this.mirror.getNode(kk.id);
+         if (!ek) return this.debugNodeNotFound(kk, kk.id);
+         try {
+           ek.checked = kk.isChecked, ek.value = kk.text
+         } catch (Ck) {}
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1105-L1106` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11052-L11078) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(ZZ) {
-         this.getProvider(ZZ.name).isComponentSet() && this.providers.delete(ZZ.name), this.HfZ(ZZ)
+       applySelection(kk) {
+         try {
+           const ek = new Set,
+             Ck = kk.Ld.map((kk => {
+               let {
+                 start: Ck,
+                 startOffset: Xk,
+                 end: Sk,
+                 endOffset: Tk
+               } = kk;
+               const wk = this.mirror.getNode(Ck),
+                 ik = this.mirror.getNode(Sk);
+               if (!wk || !ik) return;
+               const Gk = new Range;
+               Gk.setStart(wk, Xk), Gk.setEnd(ik, Tk);
+               const Vk = wk.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1108-L1111` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11080-L11083) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1108-L1111)

```diff
-       getProvider(ZZ) {
-         if (this.providers.has(ZZ)) return this.providers.get(ZZ);
-         const fZ = new pZ(ZZ, this);
-         return this.providers.set(ZZ, fZ), fZ
+       applyStyleSheetMutation(kk) {
+         var ek;
+         let Ck = null;
+         kk.styleId ? Ck = this.styleMirror.getStyle(kk.styleId) : kk.id && (Ck = (null == (ek = this.mirror.getNode(kk.id)) ? void 0 : ek.sheet) || null), Ck && (kk.source === bT.StyleSheetRule ? this.applyStyleSheetRule(kk, Ck) : kk.source === bT.StyleDeclaration && this.applySt … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1113-L1114` → after: `L11085-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11085-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11085-L11122) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       applyStyleSheetRule(kk, ek) {
+         var Ck, Xk, Sk, Tk;
+         if (null == (Ck = kk.adds) || Ck.forEach((kk => {
+             let {
+               rule: Ck,
+               index: Xk
+             } = kk;
+             try {
+               if (Array.isArray(Xk)) {
+                 const {
+                   positions: kk,
+                   index: Sk
+                 } = RT(Xk), Tk = UT(ek.cssRules, kk);
+                 null == Tk || Tk.insertRule(Ck, Sk)
+               } else {
+                 const kk = void 0 === Xk ? void 0 : Math.min(Xk, ek.cssRules.length);
+ ... (22 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1116-L1156` → after: `L11124-L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11124-L11132) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1116-L1156)

```diff
-     }
-   },
-   44425: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       e: () => NZ,
-       h: () => gZ,
-       i: () => IZ
-     });
-     const aZ = [];
-     var sZ;
-     ! function(ZZ) {
-       ZZ[ZZ.DEBUG = 0] = "DEBUG", ZZ[ZZ.VERBOSE = 1] = "VERBOSE", ZZ[ZZ.INFO = 2] = "INFO", ZZ[ZZ.WARN = 3] = "WARN", ZZ[ZZ.ERROR = 4] = "ERROR", ZZ[ZZ.SILENT = 5] = "SILENT"
-     }(sZ || (sZ = {}));
-     const GZ = {
-         debug: sZ.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       applyStyleDeclaration(kk, ek) {
+         if (kk.set) {
+           const Ck = UT(ek.rules, kk.index);
+           (null == Ck ? void 0 : Ck.style) && Ck.style.setProperty(kk.set.property, kk.set.value, kk.set.priority)
+         }
+         if (kk.remove) {
+           const Ck = UT(ek.rules, kk.index);
+           (null == Ck ? void 0 : Ck.style) && Ck.style.removeProperty(kk.remove.property)
+         }
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1158-L1159` → after: `L11134-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11134-L11154) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       applyAdoptedStyleSheet(kk) {
+         var ek;
+         const Ck = this.mirror.getNode(kk.id);
+         if (!Ck) return;
+         null == (ek = kk.styles) || ek.forEach((kk => {
+           var ek;
+           let Xk = null,
+             Sk = null;
+           if (yT(Ck) ? Sk = (null == (ek = Ck.ownerDocument) ? void 0 : ek.defaultView) || null : "#document" === Ck.nodeName && (Sk = Ck.defaultView), Sk) try {
+             Xk = new Sk.CSSStyleSheet, this.styleMirror.add(Xk, kk.styleId), this.applyStyleSheetRule({
+               source: bT.StyleSheetRule,
+               adds: kk.rules
+             }, Xk)
+           } catch (Tk) {}
+         }));
+         let Xk = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1161-L1163` → after: `L11156-L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11156-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11156-L11174) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1161-L1163)

```diff
-       set logLevel(ZZ) {
-         if (!(ZZ in sZ)) throw new TypeError(`Invalid value "${ZZ}" assigned to \`logLevel\``);
-         this._logLevel = ZZ
+       legacy_resolveMissingNode(kk, ek, Ck, Xk) {
+         const {
+           previousId: Sk,
+           nextId: Tk
+         } = Xk, wk = Sk && kk[Sk], ik = Tk && kk[Tk];
+         if (wk) {
+           const {
+             node: Xk,
+             mutation: Sk
+           } = wk;
+           ek.insertBefore(Xk, Ck), delete kk[Sk.node.id], delete this.legacy_missingNodeRetryMap[Sk.node.id], (Sk.previousId || Sk.nextId) && this.legacy_resolveMissingNode(kk, ek, Xk, Sk)
+         }
+         if (ik) {
+           const {
+             node: Xk,
+             mutation: Sk
+ ... (3 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1165-L1166` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11176-L11185) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1165-L1166)

```diff
-       setLogLevel(ZZ) {
-         this._logLevel = "string" === typeof ZZ ? GZ[ZZ] : ZZ
+       moveAndHover(kk, ek, Ck, Xk, Sk) {
+         const Tk = this.mirror.getNode(Ck);
+         if (!Tk) return this.debugNodeNotFound(Sk, Ck);
+         const wk = AT(Tk, this.iframe),
+           ik = kk * wk.absoluteScale + wk.x,
+           Gk = ek * wk.absoluteScale + wk.y;
+         this.mouse.style.left = `${ik}px`, this.mouse.style.top = `${Gk}px`, Xk || this.drawMouseTail({
+           x: ik,
+           y: Gk
+         }), this.hoverElements(Tk)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1168-L1169` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11187-L11201) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       drawMouseTail(kk) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: ek,
+           lineWidth: Ck,
+           strokeStyle: Xk,
+           duration: Sk
+         } = !0 === this.config.mouseTail ? Gi : Object.assign({}, Gi, this.config.mouseTail), Tk = () => {
+           if (!this.mouseTail) return;
+           const kk = this.mouseTail.getContext("2d");
+           kk && this.tailPositions.length && (kk.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), kk.beginPath(), kk.lineWidth = Ck, kk.lineCap = ek, kk.strokeStyle = Xk, kk.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((ek => k … [truncated]
+         };
+         this.tailPositions.push(kk), Tk(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((ek => ek !== kk)), Tk()
+         }), Sk / this.speedService.state.context.timer.speed)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1171-L1173` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11203-L11209) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1171-L1173)

```diff
-       set logHandler(ZZ) {
-         if ("function" !== typeof ZZ) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = ZZ
+       hoverElements(kk) {
+         var ek;
+         null == (ek = this.lastHoveredRootNode || this.iframe.contentDocument) || ek.querySelectorAll(".\\:hover").forEach((kk => {
+           kk.classList.remove(":hover")
+         })), this.lastHoveredRootNode = kk.getRootNode();
+         let Ck = kk;
+         for (; Ck;) Ck.classList && Ck.classList.add(":hover"), Ck = Ck.parentElement
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1175-L1176` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11211-L11212) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       isUserInteraction(kk) {
+         return kk.type === qT.IncrementalSnapshot && (kk.data.source > bT.Mutation && kk.data.source <= bT.Input)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1178-L1179` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11214-L11219) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1178-L1179)

```diff
-       set userLogHandler(ZZ) {
-         this._userLogHandler = ZZ
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(zT.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1181-L1183` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11221-L11222) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1181-L1183)

```diff
-       debug() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.DEBUG, ...fZ), this._logHandler(this, sZ.DEBUG, ...fZ)
+       warnNodeNotFound(kk, ek) {
+         this.warn(`Node with id '${ek}' not found. `, kk)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1185-L1187` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11224-L11225) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1185-L1187)

```diff
-       log() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.VERBOSE, ...fZ), this._logHandler(this, sZ.VERBOSE, ...fZ)
+       warnCanvasMutationFailed(kk, ek) {
+         this.warn("Has error on canvas update", ek, "canvas mutation:", kk)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1189-L1191` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11227-L11228) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1189-L1191)

```diff
-       info() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.INFO, ...fZ), this._logHandler(this, sZ.INFO, ...fZ)
+       debugNodeNotFound(kk, ek) {
+         this.debug(`Node with id '${ek}' not found. `, kk)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1199` → after: `L11231-L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11231-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11231-L11234) · [Before (L1194-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1194-L1199)

```diff
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.WARN, ...fZ), this._logHandler(this, sZ.WARN, ...fZ)
-       }
-       error() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         this._userLogHandler && this._userLogHandler(this, sZ.ERROR, ...fZ), this._logHandler(this, sZ.ERROR, ...fZ)
+         if (this.config.showWarning) {
+           for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+           this.config.logger.warn(ii, ...ek)
+         }
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1201-L1230` → after: `L11236-L11239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L11236-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/340.js#L11236-L11239) · [Before (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/340.js#L1201-L1230)

```diff
-     }
- 
-     function gZ(ZZ) {
-       aZ.forEach((fZ => {
-         fZ.setLogLevel(ZZ)
-       }))
-     }
- 
-     function IZ(ZZ, fZ) {
-       for (const QZ of aZ) {
-         let aZ = null;
-         fZ && fZ.level && (aZ = GZ[fZ.level]), QZ.userLogHandler = null === ZZ ? null : function(fZ, QZ) {
-           for (var GZ = arguments.length, pZ = new Array(GZ > 2 ? GZ - 2 : 0), yZ = 2; yZ < GZ; yZ++) pZ[yZ - 2] = arguments[yZ];
-           const rZ = pZ.map((ZZ => {
-             if (null == ZZ) return null;
-             if ("string" === typeof ZZ) return ZZ;
- ... (14 more removed lines; see GitHub link above)
+       debug() {
+         if (this.config.showDebug) {
+           for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+           this.config.logger.log(ii, ...ek)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/341.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/341.js#L5)

```diff
-   44434: (ZZ, fZ, QZ) => {
+   44569: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L7-L18` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/341.js#L6) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/341.js#L7-L18)

```diff
-       getAnalytics: () => lf,
-       getGoogleAnalyticsClientId: () => Bf,
-       initializeAnalytics: () => xf,
-       isSupported: () => wf,
-       logEvent: () => sQ,
-       setAnalyticsCollectionEnabled: () => QQ,
-       setConsent: () => GQ,
-       setCurrentScreen: () => jf,
-       setDefaultEventParameters: () => aQ,
-       setUserId: () => ZQ,
-       setUserProperties: () => fQ,
-       settings: () => Rf
+       PRESET_SOURCES: () => Xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L20-L37` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L15) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/341.js#L20-L37)

```diff
-     var aZ = QZ(44409),
-       sZ = QZ(44425),
-       GZ = QZ(44420),
-       pZ = QZ(44412);
-     let yZ, rZ;
-     const NZ = new WeakMap,
-       gZ = new WeakMap,
-       IZ = new WeakMap,
-       CZ = new WeakMap,
-       KZ = new WeakMap;
-     let vZ = {
-       get(ZZ, fZ, QZ) {
-         if (ZZ instanceof IDBTransaction) {
-           if ("done" === fZ) return gZ.get(ZZ);
-           if ("objectStoreNames" === fZ) return ZZ.objectStoreNames || IZ.get(ZZ);
-           if ("store" === fZ) return QZ.objectStoreNames[1] ? void 0 : QZ.objectStore(QZ.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     const Xk = {
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L39-L136` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/341.js#L17-L26) · [Before (L39-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/341.js#L39-L136)

```diff
-       set: (ZZ, fZ, QZ) => (ZZ[fZ] = QZ, !0),
-       has: (ZZ, fZ) => ZZ instanceof IDBTransaction && ("done" === fZ || "store" === fZ) || fZ in ZZ
-     };
- 
-     function uZ(ZZ) {
-       return ZZ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (rZ || (rZ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ZZ) ? function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return ZZ.apply(hZ(this), QZ), zZ(NZ.get(this))
-       } : function() {
-         for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         return zZ(ZZ.apply(hZ(this), QZ))
-       } : function(fZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         const GZ = ZZ.call(hZ(this), fZ, ...aZ);
-         return IZ.set(GZ, fZ.sort ? fZ.sort() : [fZ]), zZ(GZ)
-       }
- ... (82 more removed lines; see GitHub link above)
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L138-L675` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/341.js#L28-L37) · [Before (L138-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/341.js#L138-L675)

```diff
-       XZ = new GZ.h("installations", "Installations", MZ);
- 
-     function dZ(ZZ) {
-       return ZZ instanceof GZ.k && ZZ.code.includes("request-failed")
-     }
- 
-     function EZ(ZZ) {
-       let {
-         projectId: fZ
-       } = ZZ;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${fZ}/installations`
-     }
- 
-     function tZ(ZZ) {
-       return {
-         token: ZZ.token,
- ... (522 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/342.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/342.js#L1)

```diff
- /*! For license information please see vulf6.342.6f56b7d3.chunk.js.LICENSE.txt */
+ /*! For license information please see gzjsf9.342.0cae925d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5-L4026` → after: `L5-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L5-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L31) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L4026)

```diff
-     44439: (ZZ, fZ, QZ) => {
-         QZ.r(fZ), QZ.d(fZ, {
-           ActionCodeOperation: () => CZ,
-           ActionCodeURL: () => Bf,
-           AuthCredential: () => Vf,
-           AuthErrorCodes: () => zZ,
-           EmailAuthCredential: () => mf,
-           EmailAuthProvider: () => fQ,
-           FacebookAuthProvider: () => GQ,
-           FactorId: () => rZ,
-           GithubAuthProvider: () => yQ,
-           GoogleAuthProvider: () => pQ,
-           OAuthCredential: () => xf,
-           OAuthProvider: () => sQ,
-           OperationType: () => IZ,
-           PhoneAuthCredential: () => jf,
- ... (4006 more removed lines; see GitHub link above)
+   44578: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       FirebaseError: () => Xk.d,
+       SDK_VERSION: () => Xk.h,
+       _DEFAULT_ENTRY_NAME: () => Xk.j,
+       _addComponent: () => Xk.n,
+       _addOrOverwriteComponent: () => Xk.r,
+       _apps: () => Xk.v,
+       _clearComponents: () => Xk.z,
+       _components: () => Xk.B,
+       _getProvider: () => Xk.D,
+       _registerComponent: () => Xk.E,
+       _removeServiceInstance: () => Xk.H,
+       deleteApp: () => Xk.I,
+       getApp: () => Xk.M,
+       getApps: () => Xk.L,
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L9` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L5-L30) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L9)

```diff
-   44442: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       VenatusHashedEmailId: () => IZ,
-       hashEmailForVenatus: () => gZ,
-       normaliseEmailForVenatus: () => NZ,
-       startVenatusHashedEmailId: () => CZ
+   44588: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       $: () => yk,
+       C: () => Yk,
+       D: () => uk,
+       E: () => sk,
+       H: () => Qk,
+       J: () => Pk,
+       K: () => nk,
+       M: () => ck,
+       O: () => Ak,
+       P: () => Jk,
+       T: () => xk,
+       V: () => qk,
+       X: () => ak,
+       b: () => Kk,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L11-L16` → after: `L32-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L32-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L32-L274) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L11-L16)

```diff
-     var aZ = QZ(1082),
-       sZ = QZ(1203),
-       GZ = QZ(1743),
-       pZ = QZ(6634),
-       yZ = QZ(23),
-       rZ = QZ(1428);
+     const Xk = function(kk) {
+         const ek = [];
+         let Ck = 0;
+         for (let Xk = 0; Xk < kk.length; Xk++) {
+           let Sk = kk.charCodeAt(Xk);
+           Sk < 128 ? ek[Ck++] = Sk : Sk < 2048 ? (ek[Ck++] = Sk >> 6 | 192, ek[Ck++] = 63 & Sk | 128) : 55296 === (64512 & Sk) && Xk + 1 < kk.length && 56320 === (64512 & kk.charCodeAt(Xk + 1)) ? (Sk = 65536 + ((1023 & Sk) << 10) + (1023 & kk.charCodeAt(++Xk)), ek[Ck++] = Sk >> 1 … [truncated]
+         }
+         return ek
+       },
+       Sk = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (227 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L19-L21` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L277-L279) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L19-L21)

```diff
-       const fZ = ZZ.trim().toLowerCase(),
-         QZ = fZ.lastIndexOf("@");
-       return "gmail.com" !== fZ.slice(QZ + 1) ? fZ : `${fZ.slice(0,QZ).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       for (const ek in kk)
+         if (Object.prototype.hasOwnProperty.call(kk, ek)) return !1;
+       return !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L23-L25` → after: `L281-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L281-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L281-L648) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L23-L25)

```diff
-     async function gZ(ZZ) {
-       const fZ = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(NZ(ZZ)));
-       return (0, pZ.f)(new Uint8Array(fZ))
+ 
+     function fk(kk, ek) {
+       if (kk === ek) return !0;
+       const Ck = Object.keys(kk),
+         Xk = Object.keys(ek);
+       for (const Sk of Ck) {
+         if (!Xk.includes(Sk)) return !1;
+         const Ck = kk[Sk],
+           Tk = ek[Sk];
+         if (Zk(Ck) && Zk(Tk)) {
+           if (!fk(Ck, Tk)) return !1
+         } else if (Ck !== Tk) return !1
+       }
+       for (const Sk of Xk)
+         if (!Ck.includes(Sk)) return !1;
+       return !0
+ ... (352 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L29` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L666) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L29)

```diff
-         this.firebaseSdk = ZZ, this.setHashedEmail = fZ, this.clearHashedEmail = QZ, this.sentHash = null, this.latestUpdate = 0
+         this._isDeleted = !1, this._options = Object.assign({}, kk), this._config = Object.assign({}, ek), this._name = ek.name, this._automaticDataCollectionEnabled = ek.automaticDataCollectionEnabled, this._container = Ck, this.container.ECk(new Xk.g("app", (() => this), "PUBLI … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L31-L35` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L668-L669) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L31-L35)

```diff
-       async onLogin(ZZ) {
-         const fZ = ++this.latestUpdate,
-           QZ = (0, aZ.h)(sZ.q, ZZ) ? await this.emailOf(ZZ) : null,
-           GZ = null === QZ ? null : await gZ(QZ);
-         fZ === this.latestUpdate && GZ !== this.sentHash && (this.sentHash = GZ, null === GZ ? this.clearHashedEmail() : this.setHashedEmail(GZ))
+       get automaticDataCollectionEnabled() {
+         return this.checkDestroyed(), this._automaticDataCollectionEnabled
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L37-L40` → after: `L671-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L671-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L671-L706) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L37-L40)

```diff
-       async emailOf(ZZ) {
-         var fZ, QZ;
-         const aZ = null !== (fZ = await (null === (QZ = await this.firebaseSdk()) || void 0 === QZ ? void 0 : QZ.getCurrentUserEmail(ZZ))) && void 0 !== fZ ? fZ : null;
-         return null === aZ && console.warn(`AD: The ${ZZ} login has no email to hash for Venatus`), aZ
+       set automaticDataCollectionEnabled(kk) {
+         this.checkDestroyed(), this._automaticDataCollectionEnabled = kk
+       }
+       get name() {
+         return this.checkDestroyed(), this._name
+       }
+       get options() {
+         return this.checkDestroyed(), this._options
+       }
+       get config() {
+         return this.checkDestroyed(), this._config
+       }
+       get container() {
+         return this._container
+       }
+       get isDeleted() {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L45-L60` → after: `L731-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L731-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/343.js#L731-L1232) · [Before (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/343.js#L45-L60)

```diff
-       const ZZ = new IZ((() => GZ.bloxdSdkManager.firebase()), (ZZ => {
-           window.__VM.push(((fZ, QZ) => {
-             QZ.Instances.userIdentityManager.setUserHashedUserEmail(ZZ), console.log("AD: Gave Venatus the hashed email ID", ZZ)
-           }))
-         }), (() => {
-           window.__VM.push(((ZZ, fZ) => {
-             fZ.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
-           }))
-         })),
-         fZ = fZ => {
-           ZZ.onLogin(fZ.type).catch((ZZ => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", ZZ)
-           }))
-         },
-         QZ = rZ.userContextManager.peekCurrentUserContext();
-       null !== QZ && fZ(QZ), yZ.l.subscribe("userContextUpdated", fZ)
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fk;
+       const ek = ee.get(kk);
+       if (!ek && kk === Fk && (0, Tk.y)()) return ue();
+       if (!ek) throw Ve.create("no-app", {
+         appName: kk
+       });
+       return ek
+     }
+ 
+     function Qe() {
+       return Array.from(ee.values())
+     }
+     async function Je(kk) {
+       const ek = kk.name;
+       ee.has(ek) && (ee.delete(ek), await Promise.all(kk.container.getProviders().map((kk => kk.delete()))), kk.isDeleted = !0)
+     }
+ ... (486 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L145` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L18) · [Before (L4-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L145)

```diff
-   44456: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       $d: () => BZ,
-       $f: () => VQ,
-       Ae: () => uQ,
-       Af: () => sa,
-       B: () => lf,
-       Bb: () => aQ,
-       Bd: () => rZ,
-       Bg: () => vQ,
-       Cb: () => Kf,
-       Cd: () => gZ,
-       Cg: () => qQ,
-       Dc: () => If,
-       Df: () => pa,
-       Eb: () => yf,
- ... (126 more removed lines; see GitHub link above)
+   44603: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       getAnalytics: () => me,
+       getGoogleAnalyticsClientId: () => Be,
+       initializeAnalytics: () => Oe,
+       isSupported: () => ge,
+       logEvent: () => XC,
+       setAnalyticsCollectionEnabled: () => eC,
+       setConsent: () => SC,
+       setCurrentScreen: () => Ne,
+       setDefaultEventParameters: () => CC,
+       setUserId: () => Fe,
+       setUserProperties: () => kC,
+       settings: () => He
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L147-L805` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L20-L41) · [Before (L147-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L147-L805)

```diff
-     const aZ = -2147483648,
-       sZ = 12,
-       GZ = 12,
-       pZ = 4095,
-       yZ = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       rZ = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (643 more removed lines; see GitHub link above)
+     var Xk = Ck(44582),
+       Sk = Ck(44596),
+       Tk = Ck(44588),
+       wk = Ck(44586);
+     let ik, Gk;
+     const Vk = new WeakMap,
+       Yk = new WeakMap,
+       dk = new WeakMap,
+       uk = new WeakMap,
+       Kk = new WeakMap;
+     let Qk = {
+       get(kk, ek, Ck) {
+         if (kk instanceof IDBTransaction) {
+           if ("done" === ek) return Yk.get(kk);
+           if ("objectStoreNames" === ek) return kk.objectStoreNames || dk.get(kk);
+           if ("store" === ek) return Ck.objectStoreNames[1] ? void 0 : Ck.objectStore(Ck.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L807-L861` → after: `L43-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L43-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L43-L53) · [Before (L807-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L807-L861)

```diff
-     function gQ(ZZ, fZ, QZ, aZ, sZ) {
-       var GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ, SZ, LZ, eZ, MZ;
-       switch (ZZ) {
-         case 32:
-           return 4 === aZ && (null === (GZ = sZ.tickEnd) || void 0 === GZ || GZ.call(sZ, zf.oC(fZ, QZ)), !0);
-         case 33:
-           return 12 === aZ && (null === (pZ = sZ.entitySpawned) || void 0 === pZ || pZ.call(sZ, hf.serverId(fZ, QZ), hf.index(fZ, QZ), hf.kind(fZ, QZ)), !0);
-         case 34:
-           return 12 === aZ && (null === (yZ = sZ.entityDespawned) || void 0 === yZ || yZ.call(sZ, hf.serverId(fZ, QZ), hf.index(fZ, QZ), hf.kind(fZ, QZ)), !0);
-         case 39:
-           return !(aZ < 20) && (null === (rZ = sZ.changeBlockFail) || void 0 === rZ || rZ.call(sZ, of.pos(fZ, QZ, 0), of.pos(fZ, QZ, 1), of.pos(fZ, QZ, 2), of.actual(fZ, QZ), of.dataLen(fZ, QZ), QZ + 20, aZ - 20), !0);
-         case 46:
-           return 0 === aZ && (null === (NZ = sZ.changeBlockFailEnd) || void 0 === NZ || NZ.call(sZ), !0);
-         case 48:
-           return 20 === aZ && (null === (gZ = sZ.inventoryEvent) || void 0 === gZ || gZ.call(sZ, nf.what(fZ, QZ), nf.value(fZ, QZ), nf.pos(fZ, QZ, 0), nf.pos(fZ, QZ, 1), nf.pos(fZ, QZ, 2), nf.block(fZ, QZ)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function Jk(kk) {
+       return kk !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Gk || (Gk = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(kk) ? function() {
+         for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
+         return kk.apply(ck(this), Ck), xk(Vk.get(this))
+       } : function() {
+         for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
+         return xk(kk.apply(ck(this), Ck))
+       } : function(ek) {
+         for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
+         const Tk = kk.call(ck(this), ek, ...Xk);
+         return dk.set(Tk, ek.sort ? ek.sort() : [ek]), xk(Tk)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L923` → after: `L58-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L58-L74) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L923)

```diff
-       return CQ.buffer !== ZZ.buffer && (CQ = new Uint8Array(ZZ.buffer)), CQ
+       return "function" === typeof kk ? Jk(kk) : (kk instanceof IDBTransaction && function(kk) {
+         if (Yk.has(kk)) return;
+         const ek = new Promise(((ek, Ck) => {
+           const Xk = () => {
+               kk.removeEventListener("complete", Sk), kk.removeEventListener("error", Tk), kk.removeEventListener("abort", Tk)
+             },
+             Sk = () => {
+               ek(), Xk()
+             },
+             Tk = () => {
+               Ck(kk.error || new DOMException("AbortError", "AbortError")), Xk()
+             };
+           kk.addEventListener("complete", Sk), kk.addEventListener("error", Tk), kk.addEventListener("abort", Tk)
+         }));
+         Yk.set(kk, ek)
+       }(kk), ek = kk, (ik || (ik = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((kk => ek instanceof kk)) ? new Proxy(kk, Qk) : kk);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L926-L929` → after: `L77-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L77-L97) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L926-L929)

```diff
-     function vQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(66, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function xk(kk) {
+       if (kk instanceof IDBRequest) return function(kk) {
+         const ek = new Promise(((ek, Ck) => {
+           const Xk = () => {
+               kk.removeEventListener("success", Sk), kk.removeEventListener("error", Tk)
+             },
+             Sk = () => {
+               ek(xk(kk.result)), Xk()
+             },
+             Tk = () => {
+               Ck(kk.error), Xk()
+             };
+           kk.addEventListener("success", Sk), kk.addEventListener("error", Tk)
+         }));
+         return ek.then((ek => {
+           ek instanceof IDBCursor && Vk.set(ek, kk)
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L932-L935` → after: `L104-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L104-L117) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L932-L935)

```diff
-     function uQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(67, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Rk(kk, ek) {
+       if (!(kk instanceof IDBDatabase) || ek in kk || "string" !== typeof ek) return;
+       if (Uk.get(ek)) return Uk.get(ek);
+       const Ck = ek.replace(/FromIndex$/, ""),
+         Xk = ek !== Ck,
+         Sk = yk.includes(Ck);
+       if (!(Ck in (Xk ? IDBIndex : IDBObjectStore).prototype) || !Sk && !Ak.includes(Ck)) return;
+       const Tk = async function(kk) {
+         const ek = this.transaction(kk, Sk ? "readwrite" : "readonly");
+         let Tk = ek.store;
+         for (var wk = arguments.length, ik = new Array(wk > 1 ? wk - 1 : 0), Gk = 1; Gk < wk; Gk++) ik[Gk - 1] = arguments[Gk];
+         return Xk && (Tk = Tk.index(ik.shift())), (await Promise.all([Tk[Ck](...ik), Sk && ek.done]))[0]
+       };
+       return Uk.set(ek, Tk), Tk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L938-L941` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L140-L141) · [Before (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L938-L941)

```diff
-     function qQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(68, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function rk(kk) {
+       return kk instanceof Tk.h && kk.code.includes("request-failed")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L944-L948` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L144-L148) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L944-L948)

```diff
-     function zQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(69, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function Mk(kk) {
+       let {
+         projectId: ek
+       } = kk;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${ek}/installations`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L951-L955` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L151-L158) · [Before (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L951-L955)

```diff
-     function hQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(128, fZ, 4 + sZ.length);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint8(GZ + 0, QZ), pZ.setUint16(GZ + 2, aZ, !0), KQ(pZ).set(sZ, pZ.byteOffset + GZ + 4), !0
+     function jk(kk) {
+       return {
+         token: kk.token,
+         requestStatus: 2,
+         expiresIn: (ek = kk.expiresIn, Number(ek.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var ek
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L957-L961` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L160-L167) · [Before (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L957-L961)

```diff
- 
-     function oQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(131, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setInt32(aZ + 0, QZ, !0), !0
+     async function Lk(kk, ek) {
+       const Ck = (await ek.json()).error;
+       return bk.create("request-failed", {
+         requestName: kk,
+         serverCode: Ck.code,
+         serverMessage: Ck.message,
+         serverStatus: Ck.status
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L964-L967` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L170-L178) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L964-L967)

```diff
-     function nQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(132, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function zk(kk) {
+       let {
+         apiKey: ek
+       } = kk;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": ek
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L970-L973` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L181-L188) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L970-L973)

```diff
-     function JQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(133, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function hk(kk, ek) {
+       let {
+         refreshToken: Ck
+       } = ek;
+       const Xk = zk(kk);
+       return Xk.append("Authorization", function(kk) {
+         return `${Zk} ${kk}`
+       }(Ck)), Xk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L975-L979` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L190-L192) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L975-L979)

```diff
- 
-     function cQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(144, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     async function Dk(kk) {
+       const ek = await kk();
+       return ek.status >= 500 && ek.status < 600 ? kk() : ek
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L982-L986` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L195-L198) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L982-L986)

```diff
-     function bQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(145, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setInt32(GZ + 4, aZ, !0), pZ.setInt32(GZ + 8, sZ, !0), !0
+     function Ek(kk) {
+       return new Promise((ek => {
+         setTimeout(ek, kk)
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L989-L993` → after: `L202-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L202-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L202-L214) · [Before (L989-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L989-L993)

```diff
-     function AQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(256, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint16(sZ + 0, QZ, !0), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function Ik() {
+       try {
+         const kk = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(kk), kk[0] = 112 + kk[0] % 16;
+         const ek = function(kk) {
+           const ek = (Ck = kk, btoa(String.fromCharCode(...Ck)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var Ck;
+           return ek.substr(0, 22)
+         }(kk);
+         return sk.test(ek) ? ek : ""
+       } catch (kk) {
+         return ""
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L996-L999` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L217-L218) · [Before (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L996-L999)

```diff
-     function WQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(258, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint8(aZ + 0, QZ), !0
+     function tk(kk) {
+       return `${kk.appName}!${kk.appId}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1002-L1009` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L222-L232) · [Before (L1002-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1002-L1009)

```diff
-     function SQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(320, fZ, 48 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint16(NZ + 4, aZ, !0), gZ.setUint16(NZ + 6, sZ, !0), gZ.setUint32(NZ + 8, GZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 12 + 8 * IZ, pZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 36 + 4 * IZ, yZ[IZ], !0);
-       return KQ(gZ).set(rZ, gZ.byteOffset + NZ + 48), !0
+     function Hk(kk, ek) {
+       const Ck = tk(kk);
+       vk(Ck, ek),
+         function(kk, ek) {
+           const Ck = Ok();
+           Ck && Ck.postMessage({
+             key: kk,
+             fid: ek
+           });
+           gk()
+         }(Ck, ek)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1012-L1019` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L235-L238) · [Before (L1012-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1012-L1019)

```diff
-     function LQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(321, fZ, 48 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setInt32(NZ + 4, aZ, !0), gZ.setUint16(NZ + 8, sZ, !0), gZ.setUint16(NZ + 10, GZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 12 + 8 * IZ, pZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 36 + 4 * IZ, yZ[IZ], !0);
-       return KQ(gZ).set(rZ, gZ.byteOffset + NZ + 48), !0
+     function vk(kk, ek) {
+       const Ck = Wk.get(kk);
+       if (Ck)
+         for (const Xk of Ck) Xk(ek)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1022-L1029` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L242-L245) · [Before (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1022-L1029)

```diff
-     function eQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = ZZ.KC(322, fZ, 44 + pZ.length);
-       if (yZ < 0) return !1;
-       const rZ = ZZ.view;
-       rZ.setUint32(yZ + 0, QZ, !0), rZ.setUint32(yZ + 4, aZ, !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat64(yZ + 8 + 8 * NZ, sZ[NZ], !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat32(yZ + 32 + 4 * NZ, GZ[NZ], !0);
-       return KQ(rZ).set(pZ, rZ.byteOffset + yZ + 44), !0
+     function Ok() {
+       return !mk && "BroadcastChannel" in self && (mk = new BroadcastChannel("[Firebase] FID Change"), mk.onmessage = kk => {
+         vk(kk.data.key, kk.data.fid)
+       }), mk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1032-L1035` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L248-L249) · [Before (L1032-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1032-L1035)

```diff
-     function MQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(323, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function gk() {
+       0 === Wk.size && mk && (mk.close(), mk = null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1038-L1044` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L254-L273) · [Before (L1038-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1038-L1044)

```diff
-     function XQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(324, fZ, 32 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       yZ.setUint32(pZ + 0, QZ, !0), yZ.setUint32(pZ + 4, aZ, !0);
-       for (let rZ = 0; rZ < 3; rZ++) yZ.setFloat64(pZ + 8 + 8 * rZ, sZ[rZ], !0);
-       return KQ(yZ).set(GZ, yZ.byteOffset + pZ + 32), !0
+     function Fk() {
+       return Bk || (Bk = function(kk, ek) {
+         let {
+           blocked: Ck,
+           upgrade: Xk,
+           blocking: Sk,
+           terminated: Tk
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const wk = indexedDB.open(kk, ek),
+           ik = xk(wk);
+         return Xk && wk.addEventListener("upgradeneeded", (kk => {
+           Xk(xk(wk.result), kk.oldVersion, kk.newVersion, xk(wk.transaction))
+         })), Ck && wk.addEventListener("blocked", (() => Ck())), ik.then((kk => {
+           Tk && kk.addEventListener("close", (() => Tk())), Sk && kk.addEventListener("versionchange", (() => Sk()))
+         })).catch((() => {})), ik
+       }("firebase-installations-database", 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1046-L1048` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L275-L280) · [Before (L1046-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1046-L1048)

```diff
- 
-     function dQ(ZZ, fZ) {
-       return !(ZZ.KC(325, fZ, 0) < 0)
+     async function ke(kk, ek) {
+       const Ck = tk(kk),
+         Xk = (await Fk()).transaction(Nk, "readwrite"),
+         Sk = Xk.objectStore(Nk),
+         Tk = await Sk.get(Ck);
+       return await Sk.put(ek, Ck), await Xk.done, Tk && Tk.fid === ek.fid || Hk(kk, ek.fid), ek
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1050-L1055` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L282-L285) · [Before (L1050-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1050-L1055)

```diff
- 
-     function EQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(384, fZ, 16);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setUint32(pZ + 0, QZ, !0), yZ.setUint32(pZ + 4, aZ, !0), yZ.setFloat32(pZ + 8, sZ, !0), yZ.setFloat32(pZ + 12, GZ, !0), !0
+     async function ee(kk) {
+       const ek = tk(kk),
+         Ck = (await Fk()).transaction(Nk, "readwrite");
+       await Ck.objectStore(Nk).delete(ek), await Ck.done
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1057-L1064` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L287-L293) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1057-L1064)

```diff
- 
-     function tQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = ZZ.KC(385, fZ, 36 + pZ.length);
-       if (yZ < 0) return !1;
-       const rZ = ZZ.view;
-       rZ.setUint32(yZ + 0, QZ, !0), rZ.setUint32(yZ + 4, aZ, !0);
-       for (let NZ = 0; NZ < 3; NZ++) rZ.setFloat64(yZ + 8 + 8 * NZ, sZ[NZ], !0);
-       return rZ.setUint32(yZ + 32, GZ, !0), KQ(rZ).set(pZ, rZ.byteOffset + yZ + 36), !0
+     async function Ce(kk, ek) {
+       const Ck = tk(kk),
+         Xk = (await Fk()).transaction(Nk, "readwrite"),
+         Sk = Xk.objectStore(Nk),
+         Tk = await Sk.get(Ck),
+         wk = ek(Tk);
+       return void 0 === wk ? await Sk.delete(Ck) : await Sk.put(wk, Ck), await Xk.done, !wk || Tk && Tk.fid === wk.fid || Hk(kk, wk.fid), wk
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1066-L1074` → after: `L295-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L295-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L295-L386) · [Before (L1066-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1066-L1074)

```diff
- 
-     function iQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(386, fZ, 56 + rZ.length);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint8(NZ + 4, aZ);
-       for (let IZ = 0; IZ < 4; IZ++) gZ.setFloat32(NZ + 8 + 4 * IZ, sZ[IZ], !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 24 + 8 * IZ, GZ[IZ], !0);
-       return gZ.setUint32(NZ + 48, pZ, !0), gZ.setUint32(NZ + 52, yZ, !0), KQ(gZ).set(rZ, gZ.byteOffset + NZ + 56), !0
+     async function Xe(kk) {
+       let ek;
+       const Ck = await Ce(kk.appConfig, (Ck => {
+         const Xk = function(kk) {
+             const ek = kk || {
+               fid: Ik(),
+               registrationStatus: 0
+             };
+             return Te(ek)
+           }(Ck),
+           Sk = function(kk, ek) {
+             if (0 === ek.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: ek,
+                   registrationPromise: Promise.reject(bk.create("app-offline"))
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1076-L1086` → after: `L388-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L388-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L388-L398) · [Before (L1076-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1076-L1086)

```diff
- 
-     function HQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       const NZ = ZZ.KC(387, fZ, 56);
-       if (NZ < 0) return !1;
-       const gZ = ZZ.view;
-       gZ.setUint32(NZ + 0, QZ, !0), gZ.setUint16(NZ + 4, aZ, !0), gZ.setUint8(NZ + 6, sZ);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat64(NZ + 8 + 8 * IZ, GZ[IZ], !0);
-       for (let IZ = 0; IZ < 2; IZ++) gZ.setFloat32(NZ + 32 + 4 * IZ, pZ[IZ], !0);
-       gZ.setFloat32(NZ + 40, yZ, !0);
-       for (let IZ = 0; IZ < 3; IZ++) gZ.setFloat32(NZ + 44 + 4 * IZ, rZ[IZ], !0);
-       return !0
+     async function Se(kk) {
+       let ek = await oe(kk.appConfig);
+       for (; 1 === ek.registrationStatus;) await Ek(100), ek = await oe(kk.appConfig);
+       if (0 === ek.registrationStatus) {
+         const {
+           installationEntry: ek,
+           registrationPromise: Ck
+         } = await Xe(kk);
+         return Ck || ek
+       }
+       return ek
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1089-L1092` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L401-L405) · [Before (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1089-L1092)

```diff
-     function PQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(388, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function oe(kk) {
+       return Ce(kk, (kk => {
+         if (!kk) throw bk.create("installation-not-found");
+         return Te(kk)
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1095-L1099` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L408-L413) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1095-L1099)

```diff
-     function UQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(389, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setInt32(sZ + 0, QZ, !0), GZ.setFloat32(sZ + 4, aZ, !0), !0
+     function Te(kk) {
+       return 1 === (ek = kk).registrationStatus && ek.registrationTime + nk < Date.now() ? {
+         fid: kk.fid,
+         registrationStatus: 0
+       } : kk;
+       var ek
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1101-L1106` → after: `L415-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L415-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L415-L449) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1101-L1106)

```diff
- 
-     function kQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(390, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setInt32(sZ + 0, QZ, !0), GZ.setFloat32(sZ + 4, aZ, !0), !0
+     async function we(kk, ek) {
+       let {
+         appConfig: Ck,
+         heartbeatServiceProvider: Xk
+       } = kk;
+       const Sk = function(kk, ek) {
+           let {
+             fid: Ck
+           } = ek;
+           return `${Mk(kk)}/${Ck}/authTokens:generate`
+         }(Ck, ek),
+         Tk = hk(Ck, ek),
+         wk = Xk.getImmediate({
+           optional: !0
+         });
+       if (wk) {
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1108-L1113` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L451-L500) · [Before (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1108-L1113)

```diff
- 
-     function VQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(391, fZ, 12);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setFloat32(pZ + 0, QZ, !0), yZ.setFloat32(pZ + 4, aZ, !0), yZ.setUint8(pZ + 8, sZ), yZ.setUint8(pZ + 9, GZ), !0
+     async function ie(kk) {
+       let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Xk = await Ce(kk.appConfig, (Xk => {
+         if (!Ve(Xk)) throw bk.create("not-registered");
+         const Sk = Xk.authToken;
+         if (!Ck && function(kk) {
+             return 2 === kk.requestStatus && ! function(kk) {
+               const ek = Date.now();
+               return ek < kk.creationTime || kk.creationTime + kk.expiresIn < ek + ak
+             }(kk)
+           }(Sk)) return Xk;
+         if (1 === Sk.requestStatus) return ek = async function(kk, ek) {
+           let Ck = await Ge(kk.appConfig);
+           for (; 1 === Ck.authToken.requestStatus;) await Ek(100), Ck = await Ge(kk.appConfig);
+           const Xk = Ck.authToken;
+           return 0 === Xk.requestStatus ? ie(kk, ek) : Xk
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1116-L1119` → after: `L503-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L503-L513) · [Before (L1116-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1116-L1119)

```diff
-     function DQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(392, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function Ge(kk) {
+       return Ce(kk, (kk => {
+         if (!Ve(kk)) throw bk.create("not-registered");
+         const ek = kk.authToken;
+         return 1 === (Ck = ek).requestStatus && Ck.requestTime + nk < Date.now() ? Object.assign(Object.assign({}, kk), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : kk;
+         var Ck
+       }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1122-L1126` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L516-L517) · [Before (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1122-L1126)

```diff
-     function YQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(393, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint32(GZ + 0, QZ, !0), pZ.setUint16(GZ + 4, aZ, !0), pZ.setFloat32(GZ + 8, sZ, !0), !0
+     function Ve(kk) {
+       return void 0 !== kk && 2 === kk.registrationStatus
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1128-L1137` → after: `L519-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L519-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L519-L528) · [Before (L1128-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1128-L1137)

```diff
- 
-     function OQ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ) {
-       const KZ = ZZ.KC(394, fZ, 60 + CZ.length);
-       if (KZ < 0) return !1;
-       const vZ = ZZ.view;
-       vZ.setUint32(KZ + 0, QZ, !0), vZ.setUint16(KZ + 4, aZ, !0), vZ.setUint8(KZ + 6, sZ), vZ.setUint8(KZ + 7, GZ);
-       for (let uZ = 0; uZ < 3; uZ++) vZ.setFloat64(KZ + 8 + 8 * uZ, pZ[uZ], !0);
-       vZ.setFloat32(KZ + 32, yZ, !0), vZ.setInt32(KZ + 36, rZ, !0);
-       for (let uZ = 0; uZ < 3; uZ++) vZ.setFloat32(KZ + 40 + 4 * uZ, NZ[uZ], !0);
-       return vZ.setFloat32(KZ + 52, gZ, !0), vZ.setFloat32(KZ + 56, IZ, !0), KQ(vZ).set(CZ, vZ.byteOffset + KZ + 60), !0
+     async function Ye(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Ck = kk;
+       await async function(kk) {
+         const {
+           registrationPromise: ek
+         } = await Xe(kk);
+         ek && await ek
+       }(Ck);
+       return (await ie(Ck, ek)).token
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1140-L1143` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L531-L534) · [Before (L1140-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1140-L1143)

```diff
-     function FQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(398, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setUint32(aZ + 0, QZ, !0), !0
+     function de(kk) {
+       return bk.create("missing-app-config-values", {
+         valueName: kk
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1146-L1150` → after: `L594-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L594-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L594-L601) · [Before (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1146-L1150)

```diff
-     function TQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(399, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint32(GZ + 0, QZ, !0), pZ.setUint32(GZ + 4, aZ, !0), pZ.setFloat32(GZ + 8, sZ, !0), !0
+     function ye(kk) {
+       if (!kk.startsWith(Pe)) {
+         const ek = Ae.create("invalid-gtag-resource", {
+           gtagURL: kk
+         });
+         return xe.warn(ek.message), ""
+       }
+       return kk
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1153-L1158` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L604-L605) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1153-L1158)

```diff
-     function RQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(400, fZ, 128);
-       if (aZ < 0) return !1;
-       const sZ = ZZ.view;
-       for (let GZ = 0; GZ < 32; GZ++) sZ.setFloat32(aZ + 0 + 4 * GZ, QZ[GZ], !0);
-       return !0
+     function Ue(kk) {
+       return Promise.all(kk.map((kk => kk.catch((kk => kk)))))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1161-L1164` → after: `L608-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L608-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L608-L617) · [Before (L1161-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1161-L1164)

```diff
-     function mQ(ZZ, fZ, QZ) {
-       const aZ = ZZ.KC(448, fZ, 4);
-       if (aZ < 0) return !1;
-       return ZZ.view.setFloat32(aZ + 0, QZ, !0), !0
+     function Re(kk, ek) {
+       const Ck = function(kk, ek) {
+           let Ck;
+           return window.trustedTypes && (Ck = window.trustedTypes.createPolicy(kk, ek)), Ck
+         }("firebase-js-sdk-policy", {
+           createScriptURL: ye
+         }),
+         Xk = document.createElement("script"),
+         Sk = `${Pe}?l=${kk}&id=${ek}`;
+       Xk.src = Ck ? null === Ck || void 0 === Ck ? void 0 : Ck.createScriptURL(Sk) : Sk, Xk.async = !0, document.head.appendChild(Xk)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1168-L1172` → after: `L621-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L621-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L621-L676) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1168-L1172)

```diff
-       const sZ = ZZ.KC(450, fZ, 12);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 2; pZ++) GZ.setFloat32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setUint8(sZ + 8, aZ), !0
+       return async function(Sk) {
+         try {
+           for (var Tk = arguments.length, wk = new Array(Tk > 1 ? Tk - 1 : 0), ik = 1; ik < Tk; ik++) wk[ik - 1] = arguments[ik];
+           if ("event" === Sk) {
+             const [Xk, Sk] = wk;
+             await async function(kk, ek, Ck, Xk, Sk) {
+               try {
+                 let Tk = [];
+                 if (Sk && Sk.send_to) {
+                   let kk = Sk.send_to;
+                   Array.isArray(kk) || (kk = [kk]);
+                   const Xk = await Ue(Ck);
+                   for (const Ck of kk) {
+                     const kk = Xk.find((kk => kk.measurementId === Ck)),
+                       Sk = kk && ek[kk.appId];
+                     if (!Sk) {
+ ... (40 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1175-L1179` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L695-L699) · [Before (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1175-L1179)

```diff
-     function xQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(452, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setFloat32(sZ + 0, QZ, !0), GZ.setUint8(sZ + 4, aZ), !0
+     function ne(kk) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": kk
+       })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1181-L1186` → after: `L701-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L701-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L701-L814) · [Before (L1181-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1181-L1186)

```diff
- 
-     function wQ(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(454, fZ, 4);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setUint8(GZ + 0, QZ), pZ.setUint8(GZ + 1, aZ), pZ.setUint8(GZ + 2, sZ), !0
+     async function fe(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe,
+         Ck = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: Xk,
+         apiKey: Sk,
+         measurementId: Tk
+       } = kk.options;
+       if (!Xk) throw Ae.create("no-app-id");
+       if (!Sk) {
+         if (Tk) return {
+           measurementId: Tk,
+           appId: Xk
+         };
+         throw Ae.create("no-api-key")
+       }
+ ... (98 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1189-L1194` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L818-L819) · [Before (L1189-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1189-L1194)

```diff
-     function jQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(455, fZ, 40);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 9; pZ++) GZ.setInt32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setUint32(sZ + 36, aZ, !0), !0
+     function re(kk) {
+       be = kk
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1197-L1201` → after: `L822-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L822-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L822-L859) · [Before (L1197-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1197-L1201)

```diff
-     function BQ(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(456, fZ, 8);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setFloat32(sZ + 0, QZ, !0), GZ.setUint8(sZ + 4, aZ), !0
+     function Me(kk) {
+       qe = kk
+     }
+     async function je(kk, ek, Ck, Xk, Sk, wk, ik) {
+       var Gk;
+       const Vk = fe(kk);
+       Vk.then((ek => {
+         Ck[ek.measurementId] = ek.appId, kk.options.measurementId && ek.measurementId !== kk.options.measurementId && xe.warn(`The measurement ID in the local Firebase config (${kk.options.measurementId}) does not match the measurement ID fetched from the server (${ek.measurement … [truncated]
+       })).catch((kk => xe.error(kk))), ek.push(Vk);
+       const Yk = async function() {
+         if (!(0, Tk.O)()) return xe.warn(Ae.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, Tk.$)()
+         } catch (kk) {
+ ... (22 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1204-L1210` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L868-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L868-L870) · [Before (L1204-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1204-L1210)

```diff
-     function Za(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(457, fZ, 16);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       for (let yZ = 0; yZ < 3; yZ++) pZ.setInt32(GZ + 0 + 4 * yZ, QZ[yZ], !0);
-       for (let yZ = 0; yZ < 3; yZ++) pZ.setInt8(GZ + 12 + 1 * yZ, aZ[yZ]);
-       return pZ.setUint8(GZ + 15, sZ), !0
+     function He(kk) {
+       if (We) throw Ae.create("already-initialized");
+       kk.dataLayerName && (Ie = kk.dataLayerName), kk.gtagName && (te = kk.gtagName)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1213-L1218` → after: `L873-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L873-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L873-L914) · [Before (L1213-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1213-L1218)

```diff
-     function fa(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(458, fZ, 16);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       for (let pZ = 0; pZ < 3; pZ++) GZ.setFloat32(sZ + 0 + 4 * pZ, QZ[pZ], !0);
-       return GZ.setFloat32(sZ + 12, aZ, !0), !0
+     function ve(kk, ek, Ck) {
+       ! function() {
+         const kk = [];
+         if ((0, Tk.J)() && kk.push("This is a browser extension environment."), (0, Tk.i)() || kk.push("Cookies are not available."), kk.length > 0) {
+           const ek = kk.map(((kk, ek) => `(${ek+1}) ${kk}`)).join(" "),
+             Ck = Ae.create("invalid-analytics-context", {
+               errorInfo: ek
+             });
+           xe.warn(Ck.message)
+         }
+       }();
+       const Xk = kk.options.appId;
+       if (!Xk) throw Ae.create("no-app-id");
+       if (!kk.options.apiKey) {
+         if (!kk.options.measurementId) throw Ae.create("no-api-key");
+         xe.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${kk.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+ ... (26 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1221-L1225` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L917-L921) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1221-L1225)

```diff
-     function Qa(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(459, fZ, 12);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setUint32(GZ + 4, aZ, !0), pZ.setUint8(GZ + 8, sZ), !0
+     function me() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.M)();
+       kk = (0, Tk.E)(kk);
+       const ek = (0, Xk.D)(kk, Je);
+       return ek.isInitialized() ? ek.getImmediate() : Oe(kk)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1228-L1232` → after: `L924-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L924-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L924-L944) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1228-L1232)

```diff
-     function aa(ZZ, fZ, QZ, aZ) {
-       const sZ = ZZ.KC(530, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+     function Oe(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Ck = (0, Xk.D)(kk, Je);
+       if (Ck.isInitialized()) {
+         const kk = Ck.getImmediate();
+         if ((0, Tk.s)(ek, Ck.getOptions())) return kk;
+         throw Ae.create("already-initialized")
+       }
+       return Ck.initialize({
+         options: ek
+       })
+     }
+     async function ge() {
+       if ((0, Tk.J)()) return !1;
+       if (!(0, Tk.i)()) return !1;
+       if (!(0, Tk.O)()) return !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1235-L1239` → after: `L947-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L947-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L947-L966) · [Before (L1235-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1235-L1239)

```diff
-     function sa(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(531, fZ, 12 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setFloat32(pZ + 0, QZ, !0), yZ.setFloat32(pZ + 4, aZ, !0), yZ.setUint32(pZ + 8, sZ, !0), KQ(yZ).set(GZ, yZ.byteOffset + pZ + 12), !0
+     function Ne(kk, ek, Ck) {
+       kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk) {
+         if (Xk && Xk.global) return kk("set", {
+           screen_name: Ck
+         }), Promise.resolve();
+         kk("config", await ek, {
+           update: !0,
+           screen_name: Ck
+         })
+       }(se, ze[kk.app.options.appId], ek, Ck).catch((kk => xe.error(kk)))
+     }
+     async function Be(kk) {
+       return kk = (0, Tk.E)(kk), async function(kk, ek) {
+         const Ck = await ek;
+         return new Promise(((ek, Xk) => {
+           kk("get", Ck, "client_id", (kk => {
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1242-L1246` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L969-L978) · [Before (L1242-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1242-L1246)

```diff
-     function Ga(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(532, fZ, 12 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       return yZ.setInt32(pZ + 0, QZ, !0), yZ.setInt32(pZ + 4, aZ, !0), yZ.setUint32(pZ + 8, sZ, !0), KQ(yZ).set(GZ, yZ.byteOffset + pZ + 12), !0
+     function Fe(kk, ek, Ck) {
+       kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk) {
+         if (Xk && Xk.global) return kk("set", {
+           user_id: Ck
+         }), Promise.resolve();
+         kk("config", await ek, {
+           update: !0,
+           user_id: Ck
+         })
+       }(se, ze[kk.app.options.appId], ek, Ck).catch((kk => xe.error(kk)))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1249-L1253` → after: `L981-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L981-L992) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1249-L1253)

```diff
-     function pa(ZZ, fZ, QZ, aZ, sZ) {
-       const GZ = ZZ.KC(533, fZ, 8 + sZ.length);
-       if (GZ < 0) return !1;
-       const pZ = ZZ.view;
-       return pZ.setInt32(GZ + 0, QZ, !0), pZ.setInt32(GZ + 4, aZ, !0), KQ(pZ).set(sZ, pZ.byteOffset + GZ + 8), !0
+     function kC(kk, ek, Ck) {
+       kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk) {
+         if (Xk && Xk.global) {
+           const ek = {};
+           for (const kk of Object.keys(Ck)) ek[`user_properties.${kk}`] = Ck[kk];
+           return kk("set", ek), Promise.resolve()
+         }
+         kk("config", await ek, {
+           update: !0,
+           user_properties: Ck
+         })
+       }(se, ze[kk.app.options.appId], ek, Ck).catch((kk => xe.error(kk)))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1257` → after: `L996-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L996-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L996-L999) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1257)

```diff
-       return !(ZZ.KC(576, fZ, 0) < 0)
+       kk = (0, Tk.E)(kk), async function(kk, ek) {
+         const Ck = await kk;
+         window[`ga-disable-${Ck}`] = !ek
+       }(ze[kk.app.options.appId], ek).catch((kk => xe.error(kk)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1260-L1267` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L1002-L1003) · [Before (L1260-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1260-L1267)

```diff
-     function ra(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = ZZ.KC(577, fZ, 36 + GZ.length);
-       if (pZ < 0) return !1;
-       const yZ = ZZ.view;
-       yZ.setUint8(pZ + 0, QZ);
-       for (let rZ = 0; rZ < 16; rZ++) yZ.setUint8(pZ + 4 + 1 * rZ, aZ[rZ]);
-       for (let rZ = 0; rZ < 16; rZ++) yZ.setUint8(pZ + 20 + 1 * rZ, sZ[rZ]);
-       return KQ(yZ).set(GZ, yZ.byteOffset + pZ + 36), !0
+     function CC(kk) {
+       se ? se("set", kk) : Me(kk)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1271-L1274` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L1007-L1015) · [Before (L1271-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1271-L1274)

```diff
-       const sZ = ZZ.KC(578, fZ, 4 + aZ.length);
-       if (sZ < 0) return !1;
-       const GZ = ZZ.view;
-       return GZ.setUint8(sZ + 0, QZ), KQ(GZ).set(aZ, GZ.byteOffset + sZ + 4), !0
+       kk = (0, Tk.E)(kk), async function(kk, ek, Ck, Xk, Sk) {
+         if (Sk && Sk.global) kk("event", Ck, Xk);
+         else {
+           const Sk = await ek;
+           kk("event", Ck, Object.assign(Object.assign({}, Xk), {
+             send_to: Sk
+           }))
+         }
+       }(se, ze[kk.app.options.appId], ek, Ck, Xk).catch((kk => xe.error(kk)))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1277-L1281` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L1018-L1019) · [Before (L1277-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1277-L1281)

```diff
-     function ga(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
-       const rZ = ZZ.KC(579, fZ, 36);
-       if (rZ < 0) return !1;
-       const NZ = ZZ.view;
-       return NZ.setFloat64(rZ + 0, QZ, !0), NZ.setFloat64(rZ + 8, aZ, !0), NZ.setFloat64(rZ + 16, sZ, !0), NZ.setFloat64(rZ + 24, GZ, !0), NZ.setUint16(rZ + 32, pZ, !0), NZ.setUint8(rZ + 34, yZ), !0
+     function SC(kk) {
+       se ? se("consent", "update", kk) : re(kk)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1283-L1289` → after: `L1021-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1021-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L1021-L1037) · [Before (L1283-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1283-L1289)

```diff
-     class Ia {
-       constructor(ZZ, fZ) {
-         this.core = ZZ, this.afterCall = fZ
-       }
-       canModify(ZZ, fZ, QZ) {
-         const aZ = this.core.Tm(ZZ, fZ, QZ);
-         return this.afterCall(), aZ
+     const oC = "@firebase/analytics",
+       TC = "0.10.0";
+     (0, Xk.E)(new wk.g(Je, ((kk, ek) => {
+       let {
+         options: Ck
+       } = ek;
+       return ve(kk.getProvider("app").getImmediate(), kk.getProvider("installations-internal").getImmediate(), Ck)
+     }), "PUBLIC")), (0, Xk.E)(new wk.g("analytics-internal", (function(kk) {
+       try {
+         const ek = kk.getProvider(Je).getImmediate();
+         return {
+           logEvent: (kk, Ck, Xk) => XC(ek, kk, Ck, Xk)
+         }
+       } catch (ek) {
+         throw Ae.create("interop-component-reg-failed", {
+           reason: ek
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1291-L1431` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/344.js#L1039) · [Before (L1291-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/344.js#L1291-L1431)

```diff
-       terrainBlocked(ZZ, fZ, QZ, aZ, sZ) {
-         const GZ = this.core.B_(ZZ, fZ, QZ, aZ, sZ);
-         return this.afterCall(), GZ
-       }
-       DC(ZZ, fZ, QZ, aZ) {
-         const sZ = this.core.h_(ZZ, fZ, QZ, aZ);
-         return this.afterCall(), sZ
-       }
-       blockData(ZZ, fZ, QZ) {
-         const aZ = this.core.jR(ZZ, fZ, QZ);
-         return this.afterCall(), aZ
-       }
-       cameraSweep(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         const yZ = this.core.Um(ZZ, fZ, QZ, aZ, sZ, GZ, pZ);
-         return this.afterCall(), yZ
-       }
- ... (125 more removed lines; see GitHub link above)
+     }), "PRIVATE")), (0, Xk.S)(oC, TC), (0, Xk.S)(oC, TC, "esm2017")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L211` → after: `L5-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L5-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L98) · [Before (L4-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L211)

```diff
-   44481: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => rZ,
-       g: () => yZ,
-       i: () => pZ
-     });
-     var aZ = QZ(44488),
-       sZ = QZ(8383),
-       GZ = QZ(44497);
- 
-     function pZ(ZZ) {
-       return ZZ.payloadKind === sZ.Rc.Msgpack ? (0, aZ.d)(ZZ.payload) : void 0
-     }
- 
-     function yZ(ZZ, fZ) {
-       if (fZ.payloadKind === sZ.Rc.Bytes || fZ.payloadKind === sZ.Rc.MsgpackBin) return (0, GZ.b)(ZZ, fZ.payload)
- ... (192 more removed lines; see GitHub link above)
+     44612: (kk, ek, Ck) => {
+         Ck.r(ek), Ck.d(ek, {
+           ActionCodeOperation: () => uk,
+           ActionCodeURL: () => Be,
+           AuthCredential: () => De,
+           AuthErrorCodes: () => xk,
+           EmailAuthCredential: () => ve,
+           EmailAuthProvider: () => kC,
+           FacebookAuthProvider: () => SC,
+           FactorId: () => Gk,
+           GithubAuthProvider: () => TC,
+           GoogleAuthProvider: () => oC,
+           OAuthCredential: () => Oe,
+           OAuthProvider: () => XC,
+           OperationType: () => dk,
+           PhoneAuthCredential: () => Ne,
+ ... (78 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L215-L387` → after: `L102-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L102-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L102-L144) · [Before (L215-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L215-L387)

```diff
-         return aZ.decode(QZ.subarray(fZ, fZ + ZZ))
-       }
-       bin(ZZ) {
-         const fZ = this.take(ZZ);
-         return this.bytes.subarray(fZ, fZ + ZZ)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(ZZ) {
-         this.enter();
-         const fZ = [];
-         for (let QZ = 0; QZ < ZZ; QZ++) fZ.push(this.value());
-         return this.depth--, fZ
-       }
-       map(ZZ) {
- ... (157 more removed lines; see GitHub link above)
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var wk = Ck(44596),
+           ik = Ck(44586);
+         const Gk = {
+             PHONE: "phone",
+             TOTP: "totp"
+           },
+           Vk = {
+             FACEBOOK: "facebook.com",
+             GITHUB: "github.com",
+             GOOGLE: "google.com",
+             PASSWORD: "password",
+             PHONE: "phone",
+             TWITTER: "twitter.com"
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L391-L515` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L147) · [Before (L391-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L391-L515)

```diff
-         return sZ.decode(this.buf.subarray(fZ, QZ))
-       }
-       bytes() {
-         return this.fixed(this.size())
-       }
-       fixed(ZZ) {
-         const fZ = this.take(ZZ);
-         return this.buf.slice(fZ, fZ + ZZ)
-       }
-       index(ZZ) {
-         const fZ = this.long();
-         if (!(fZ >= 0 && fZ < ZZ)) throw new RangeError(`avro: index ${fZ} of ${ZZ}`);
-         return fZ
-       }
-       aC(ZZ) {
-         const fZ = [];
- ... (109 more removed lines; see GitHub link above)
+         const Qk = function() {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L517-L519` → after: `L149-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L149-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L149-L253) · [Before (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L517-L519)

```diff
-               mQ: lZ(ZZ),
-               lQ: ZZ.float(),
-               xQ: ZZ.long()
+               "admin-restricted-operation": "This operation is restricted to administrators only.",
+               "argument-error": "",
+               "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
+               "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
+               "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
+               "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
+               "cordova-not-ready": "Cordova framework is not ready.",
+               "cors-unsupported": "This browser is not supported.",
+               "credential-already-in-use": "This credential is already associated with a different user account.",
+               "custom-token-mismatch": "The custom token corresponds to a different audience.",
+               "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
+               "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
+               "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
+               "email-change-needs-verification": "Multi-factor users must always have a verified email.",
+               "email-already-in-use": "The email address is already in use by another account.",
+               "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L521-L526` → after: `L255-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L255-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L255-L557) · [Before (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L521-L526)

```diff
-           }(fZ);
-         case sZ:
-           return function(ZZ) {
-             return {
-               HG: tZ(ZZ),
-               PG: tZ(ZZ)
+           },
+           Jk = Kk,
+           Pk = new Xk.e("auth", "Firebase", {
+             "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
+           }),
+           xk = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+ ... (287 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L528-L533` → after: `L559-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L559-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L559-L673) · [Before (L528-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L528-L533)

```diff
-           }(fZ);
-         case GZ:
-           return function(ZZ) {
-             return {
-               yf: ZZ.bool(),
-               rf: tZ(ZZ)
+           } catch (Tk) {
+             if (Tk instanceof Xk.h) throw Tk;
+             yk(kk, "network-request-failed", {
+               message: String(Tk)
+             })
+           }
+         }
+         async function sk(kk, ek, Ck, Xk) {
+           let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+           const Tk = await Dk(kk, ek, Ck, Xk, Sk);
+           return "mfaPendingCredential" in Tk && yk(kk, "multi-factor-auth-required", {
+             _serverResponse: Tk
+           }), Tk
+         }
+ 
+         function Ik(kk, ek, Ck, Xk) {
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L535-L542` → after: `L675-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L675-L688) · [Before (L535-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L535-L542)

```diff
-           }(fZ);
-         case pZ:
-           return fZ.str();
-         case yZ:
-           return function(ZZ) {
-             return {
-               id: ZZ.long(),
-               qQ: pf(ZZ)
+           }
+           schedule() {
+             let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             if (!this.isRunning) return;
+             const ek = this.getInterval(kk);
+             this.timerId = setTimeout((async () => {
+               await this.iteration()
+             }), ek)
+           }
+           async iteration() {
+             try {
+               await this.user.getIdToken(!0)
+             } catch (kk) {
+               return void("auth/network-request-failed" === (null === kk || void 0 === kk ? void 0 : kk.code) && this.schedule(!0))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L544-L546` → after: `L690-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L690-L703) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L544-L546)

```diff
-           }(fZ);
-         case rZ:
-           return function(ZZ) {
+             this.schedule()
+           }
+         }
+         class Fk {
+           constructor(kk, ek) {
+             this.createdAt = kk, this.lastLoginAt = ek, this._initializeTime()
+           }
+           _initializeTime() {
+             this.lastSignInTime = Hk(this.lastLoginAt), this.creationTime = Hk(this.createdAt)
+           }
+           _copy(kk) {
+             this.createdAt = kk.createdAt, this.lastLoginAt = kk.lastLoginAt, this._initializeTime()
+           }
+           toJSON() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L548-L549` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L705-L706) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L548-L549)

```diff
-               Ia: tZ(ZZ),
-               Ca: rf(ZZ)
+               createdAt: this.createdAt,
+               lastLoginAt: this.lastLoginAt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L551-L558` → after: `L708-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L708-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L708-L725) · [Before (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L551-L558)

```diff
-           }(fZ);
-         case NZ:
-           return fZ.str();
-         case gZ:
-         case IZ:
-           return fZ.long();
-         case CZ:
-           return function(ZZ) {
+           }
+         }
+         async function ke(kk) {
+           var ek;
+           const Ck = kk.auth,
+             Xk = await kk.getIdToken(),
+             Sk = await Nk(kk, async function(kk, ek) {
+               return Dk(kk, "POST", "/v1/accounts:lookup", ek)
+             }(Ck, {
+               idToken: Xk
+             }));
+           nk(null === Sk || void 0 === Sk ? void 0 : Sk.users.length, Ck, "internal-error");
+           const wk = Sk.users[0];
+           kk._notifyReloadListener(wk);
+           const ik = (null === (ek = wk.providerUserInfo) || void 0 === ek ? void 0 : ek.length) ? wk.providerUserInfo.map((kk => {
+             var {
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L560-L562` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L727-L732) · [Before (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L560-L562)

```diff
-               Qa: ZZ.long(),
-               aa: ZZ.bool(),
-               sa: ZZ.float()
+               providerId: ek,
+               uid: Ck.rawId || "",
+               displayName: Ck.displayName || null,
+               email: Ck.email || null,
+               phoneNumber: Ck.phoneNumber || null,
+               photoURL: Ck.photoUrl || null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L564-L568` → after: `L734-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L734-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L734-L828) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L564-L568)

```diff
-           }(fZ);
-         case KZ:
-           return fZ.long();
-         case vZ:
-           return function(ZZ) {
+           })) : [];
+           const Gk = (Vk = kk.providerData, Yk = ik, [...Vk.filter((kk => !Yk.some((ek => ek.providerId === kk.providerId)))), ...Yk]);
+           var Vk, Yk;
+           const dk = kk.isAnonymous,
+             uk = !(kk.email && wk.passwordHash) && !(null === Gk || void 0 === Gk ? void 0 : Gk.length),
+             Kk = !!dk && uk,
+             Qk = {
+               uid: wk.localId,
+               displayName: wk.displayName || null,
+               photoURL: wk.photoUrl || null,
+               email: wk.email || null,
+               emailVerified: wk.emailVerified || !1,
+               phoneNumber: wk.phoneNumber || null,
+               tenantId: wk.tenantId || null,
+               providerData: Gk,
+               metadata: new Fk(wk.createdAt, wk.lastLoginAt),
+ ... (79 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L570-L571` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L830-L832) · [Before (L570-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L570-L571)

```diff
-               qa: ZZ.bool(),
-               za: If(ZZ)
+               refreshToken: this.refreshToken,
+               accessToken: this.accessToken,
+               expirationTime: this.expirationTime
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L573-L581` → after: `L834-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L834-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L834-L1198) · [Before (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L573-L581)

```diff
-           }(fZ);
-         case uZ:
-           return function(ZZ) {
-             return {
-               id: ZZ.str(),
-               position: gf(ZZ),
-               vf: Cf(ZZ),
-               style: VZ(ZZ),
-               hf: ZZ.bool()
+           }
+           _assign(kk) {
+             this.accessToken = kk.accessToken, this.refreshToken = kk.refreshToken, this.expirationTime = kk.expirationTime
+           }
+           _clone() {
+             return Object.assign(new Ce, this.toJSON())
+           }
+           _performRefresh() {
+             return fk("not implemented")
+           }
+         }
+ 
+         function Xe(kk, ek) {
+           nk("string" === typeof kk || "undefined" === typeof kk, "internal-error", {
+             appName: ek
+           })
+ ... (349 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L583-L587` → after: `L1200-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1200-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1200-L1271) · [Before (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L583-L587)

```diff
-           }(fZ);
-         case qZ:
-           return function(ZZ) {
-             return {
-               id: tZ(ZZ)
+             return new Promise(((kk, Xk) => {
+               (async function(kk) {
+                 if (!ek) {
+                   if (null == kk.tenantId && null != kk._agentRecaptchaConfig) return kk._agentRecaptchaConfig.siteKey;
+                   if (null != kk.tenantId && void 0 !== kk._tenantRecaptchaConfigs[kk.tenantId]) return kk._tenantRecaptchaConfigs[kk.tenantId].siteKey
+                 }
+                 return new Promise((async (ek, Ck) => {
+                   Ue(kk, {
+                     clientType: "CLIENT_TYPE_WEB",
+                     version: "RECAPTCHA_ENTERPRISE"
+                   }).then((Xk => {
+                     if (void 0 !== Xk.recaptchaKey) {
+                       const Ck = new pe(Xk);
+                       return null == kk.tenantId ? kk._agentRecaptchaConfig = Ck : kk._tenantRecaptchaConfigs[kk.tenantId] = Ck, ek(Ck.siteKey)
+                     }
+                     Ck(new Error("recaptcha Enterprise site key undefined"))
+ ... (56 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L589-L606` → after: `L1273-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1273-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1273-L1286) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L589-L606)

```diff
-           }(fZ);
-         case zZ:
-           return function(ZZ) {
-             return {
-               kf: ZZ.long(),
-               Vf: ZZ.str(),
-               Df: sf(ZZ),
-               Yf: sf(ZZ),
-               Of: tZ(ZZ),
-               Ff: tZ(ZZ),
-               Tf: tZ(ZZ),
-               Rf: tZ(ZZ),
-               mf: tZ(ZZ),
-               lf: sf(ZZ),
-               wf: sf(ZZ),
-               jf: tZ(ZZ),
- ... (2 more removed lines; see GitHub link above)
+           }
+           async runMiddleware(kk) {
+             if (this.auth.currentUser === kk) return;
+             const ek = [];
+             try {
+               for (const Ck of this.queue) await Ck(kk), Ck.onAbort && ek.push(Ck.onAbort)
+             } catch (Ck) {
+               ek.reverse();
+               for (const kk of ek) try {
+                 kk()
+               } catch (Xk) {}
+               throw this.auth._errorFactory.create("login-blocked", {
+                 originalMessage: null === Ck || void 0 === Ck ? void 0 : Ck.message
+               })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L608-L618` → after: `L1288-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1288-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1288-L1322) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L608-L618)

```diff
-           }(fZ);
-         case hZ:
-           return fZ.str();
-         case oZ:
-           return fZ.long();
-         case nZ:
-           return function(ZZ) {
-             return {
-               pQ: ZZ.long(),
-               yQ: ZZ.str(),
-               rQ: ZZ.float()
+           }
+         }
+         class be {
+           constructor(kk, ek, Ck, Xk) {
+             this.app = kk, this.heartbeatServiceProvider = ek, this.appCheckServiceProvider = Ck, this.config = Xk, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Me(this), this.idTokenSubscription = new  … [truncated]
+               appVerificationDisabledForTesting: !1
+             }, this.frameworks = [], this.name = kk.name, this.clientVersion = Xk.sdkClientVersion
+           }
+           _initializeWithPersistence(kk, ek) {
+             return ek && (this._popupRedirectResolver = Te(ek)), this._initializationPromise = this.queue((async () => {
+               var Ck, Xk;
+               if (!this._deleted && (this.persistenceManager = await Ve.create(this, kk), !this._deleted)) {
+                 if (null === (Ck = this._popupRedirectResolver) || void 0 === Ck ? void 0 : Ck._shouldInitProactively) try {
+                   await this._popupRedirectResolver._initialize(this)
+                 } catch (Sk) {}
+                 await this.initializeCurrentUser(ek), this.lastNotifiedUid = (null === (Xk = this.currentUser) || void 0 === Xk ? void 0 : Xk.uid) || null, this._deleted || (this._isInitialized = !0)
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L620-L631` → after: `L1324-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1324-L1331) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L620-L631)

```diff
-           }(fZ);
-         case JZ:
-           return function(ZZ) {
-             return {
-               Us: ZZ.bool(),
-               ks: tZ(ZZ),
-               Vs: ZZ.str(),
-               Ds: vf(ZZ),
-               Ys: vf(ZZ),
-               Os: ZZ.bool(),
-               Fs: ZZ.long(),
-               Ts: uf(ZZ)
+             if (!Xk) return this.directlySetCurrentUser(null);
+             if (!Xk._redirectEventId) {
+               if (Sk) try {
+                 await this.beforeStateQueue.runMiddleware(Xk)
+               } catch (Tk) {
+                 Xk = Ck, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Tk)))
+               }
+               return Xk ? this.reloadAndSetCurrentUserOrClear(Xk) : this.directlySetCurrentUser(null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L633-L637` → after: `L1333-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1333-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1333-L1340) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L633-L637)

```diff
-           }(fZ);
-         case cZ:
-           return function(ZZ) {
-             return {
-               Ep: tZ(ZZ)
+             return nk(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Xk._redirectEventId ? this.directlySetCurrentUser(Xk) : this.reloadAndSetCurrentUserOrClear(Xk … [truncated]
+           }
+           async tryRedirectSignIn(kk) {
+             let ek = null;
+             try {
+               ek = await this._popupRedirectResolver._completeRedirectFn(this, kk, !0)
+             } catch (Ck) {
+               await this._setRedirectUser(null)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L639-L648` → after: `L1342-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1342-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1342-L1348) · [Before (L639-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L639-L648)

```diff
-           }(fZ);
-         case bZ:
-           return function(ZZ) {
-             return {
-               vZ: ZZ.str(),
-               uZ: ZZ.str(),
-               qZ: qf(ZZ),
-               zZ: ZZ.str(),
-               hZ: jZ(ZZ),
-               oZ: ZZ.float()
+             return ek
+           }
+           async reloadAndSetCurrentUserOrClear(kk) {
+             try {
+               await ke(kk)
+             } catch (ek) {
+               if ("auth/network-request-failed" !== (null === ek || void 0 === ek ? void 0 : ek.code)) return this.directlySetCurrentUser(null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L650-L656` → after: `L1350-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1350-L1387) · [Before (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L650-L656)

```diff
-           }(fZ);
-         case AZ:
-           return function(ZZ) {
-             return {
-               vZ: ZZ.str(),
-               uZ: ZZ.str(),
-               qZ: qf(ZZ)
+             return this.directlySetCurrentUser(kk)
+           }
+           useDeviceLanguage() {
+             this.languageCode = function() {
+               if ("undefined" === typeof navigator) return null;
+               const kk = navigator;
+               return kk.languages && kk.languages[0] || kk.language || null
+             }()
+           }
+           async _delete() {
+             this._deleted = !0
+           }
+           async updateCurrentUser(kk) {
+             const ek = kk ? (0, Xk.E)(kk) : null;
+             return ek && nk(ek.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(ek && ek._clone(this))
+           }
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L658-L664` → after: `L1389-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1389-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1389-L1409) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L658-L664)

```diff
-           }(fZ);
-         case WZ:
-           return function(ZZ) {
-             return ZZ.aC(zf)
-           }(fZ);
-         case SZ:
-           return function(ZZ) {
+           }
+           _getRecaptchaConfig() {
+             return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
+           }
+           _getPersistence() {
+             return this.assertedPersistence.persistence.type
+           }
+           _updateErrorMap(kk) {
+             this._errorFactory = new Xk.e("auth", "Firebase", kk())
+           }
+           onAuthStateChanged(kk, ek, Ck) {
+             return this.registerStateListener(this.authStateSubscription, kk, ek, Ck)
+           }
+           beforeAuthStateChanged(kk, ek) {
+             return this.beforeStateQueue.pushCallback(kk, ek)
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L666-L667` → after: `L1411-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1411-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1411-L1414) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L666-L667)

```diff
-               Ms: of(ZZ),
-               Ps: OZ(ZZ)
+               apiKey: this.config.apiKey,
+               authDomain: this.config.authDomain,
+               appName: this.name,
+               currentUser: null === (kk = this._currentUser) || void 0 === kk ? void 0 : kk.toJSON()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L669-L677` → after: `L1416-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1416-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1416-L1424) · [Before (L669-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L669-L677)

```diff
-           }(fZ);
-         case LZ:
-           return function(ZZ) {
-             return {
-               Ea: ZZ.bool(),
-               ta: tZ(ZZ),
-               ia: Jf(ZZ),
-               Pa: kf(ZZ),
-               es: ZZ.bool()
+           }
+           async _setRedirectUser(kk, ek) {
+             const Ck = await this.getOrInitRedirectPersistenceManager(ek);
+             return null === kk ? Ck.removeCurrentUser() : Ck.setCurrentUser(kk)
+           }
+           async getOrInitRedirectPersistenceManager(kk) {
+             if (!this.redirectPersistenceManager) {
+               const ek = kk && Te(kk) || this._popupRedirectResolver;
+               nk(ek, this, "argument-error"), this.redirectPersistenceManager = await Ve.create(this, [Te(ek._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L679-L1127` → after: `L1426-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1426-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/345.js#L1426-L4026) · [Before (L679-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/345.js#L679-L1127)

```diff
-           }(fZ);
-         default:
-           throw new Error(`no reader for to-client message ${ZZ}`)
-       }
-     }
- 
-     function MZ(ZZ) {
-       return {
-         entityName: ZZ.str()
-       }
-     }
- 
-     function XZ(ZZ) {
-       const fZ = ZZ.index(4);
-       return 0 === fZ ? ZZ.str() : 1 === fZ ? ZZ.long() : 2 === fZ ? ZZ.bool() : MZ(ZZ)
-     }
- ... (433 more removed lines; see GitHub link above)
+             return this.redirectPersistenceManager
+           }
+           async _redirectUserForId(kk) {
+             var ek, Ck;
+             return this._isInitialized && await this.queue((async () => {})), (null === (ek = this._currentUser) || void 0 === ek ? void 0 : ek._redirectEventId) === kk ? this._currentUser : (null === (Ck = this.redirectUser) || void 0 === Ck ? void 0 : Ck._redirectEventId) === k … [truncated]
+           }
+           async _persistUserIfCurrent(kk) {
+             if (kk === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(kk)))
+           }
+           _notifyListenersIfCurrent(kk) {
+             kk === this.currentUser && this.notifyAuthListeners()
+           }
+           _key() {
+             return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
+           }
+           _startProactiveRefresh() {
+ ... (2585 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L11` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L9) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L4-L11)

```diff
-   44760: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       e: () => hZ,
-       f: () => zZ,
-       j: () => qZ,
-       m: () => uZ,
-       n: () => KZ
+   44616: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       VenatusHashedEmailId: () => dk,
+       hashEmailForVenatus: () => Yk,
+       normaliseEmailForVenatus: () => Vk,
+       startVenatusHashedEmailId: () => uk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L13-L22` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L11-L16) · [Before (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L13-L22)

```diff
-     const aZ = 4,
-       sZ = 1e4;
-     let GZ = 0,
-       pZ = 0,
-       yZ = 0,
-       rZ = 0,
-       NZ = 0,
-       gZ = 0,
-       IZ = !1;
-     const CZ = [];
+     var Xk = Ck(1092),
+       Sk = Ck(1205),
+       Tk = Ck(1797),
+       wk = Ck(6832),
+       ik = Ck(26),
+       Gk = Ck(1420);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L25-L188` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L19-L21) · [Before (L25-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L25-L188)

```diff
-       CZ.push(ZZ), vZ()
-     }
- 
-     function vZ() {
-       if (!IZ) {
-         IZ = !0;
-         try {
-           for (; gZ < aZ && CZ.length > 0;) {
-             const ZZ = CZ.shift();
-             gZ++;
-             let fZ = !1;
-             const QZ = () => {
-                 fZ || (fZ = !0, clearTimeout(aZ), gZ--, vZ())
-               },
-               aZ = setTimeout(QZ, sZ);
-             ZZ(QZ)
- ... (148 more removed lines; see GitHub link above)
+       const ek = kk.trim().toLowerCase(),
+         Ck = ek.lastIndexOf("@");
+       return "gmail.com" !== ek.slice(Ck + 1) ? ek : `${ek.slice(0,Ck).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L191-L193` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L24-L25) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L191-L193)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aZ.v,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return WZ(await cZ(ZZ, fZ), "string" === typeof ZZ ? ZZ : null, QZ)
+       const ek = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Vk(kk)));
+       return (0, wk.h)(new Uint8Array(ek))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L195-L202` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L27-L29) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L195-L202)

```diff
-     async function cZ(ZZ, fZ) {
-       if ("string" !== typeof ZZ) return ZZ;
-       try {
-         return await fZ(ZZ)
-       } catch (QZ) {
-         throw new nZ("fetch", ZZ, {
-           cause: QZ
-         })
+     class dk {
+       constructor(kk, ek, Ck) {
+         this.firebaseSdk = kk, this.setHashedEmail = ek, this.clearHashedEmail = Ck, this.sentHash = null, this.latestUpdate = 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L204-L227` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L31-L35) · [Before (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L204-L227)

```diff
-     }
-     let bZ = null;
- 
-     function AZ(ZZ) {
-       bZ = ZZ
-     }
-     async function WZ(ZZ, fZ, QZ) {
-       const aZ = bZ,
-         sZ = null === aZ ? 0 : performance.now();
-       let GZ, pZ = 0;
-       try {
-         const fZ = new Blob([ZZ.slice()], {
-             type: "image/png"
-           }),
-           sZ = createImageBitmap(fZ, {
-             premultiplyAlpha: "none",
- ... (8 more removed lines; see GitHub link above)
+       async onLogin(kk) {
+         const ek = ++this.latestUpdate,
+           Ck = (0, Xk.i)(Sk.i, kk) ? await this.emailOf(kk) : null,
+           Tk = null === Ck ? null : await Yk(Ck);
+         ek === this.latestUpdate && Tk !== this.sentHash && (this.sentHash = Tk, null === Tk ? this.clearHashedEmail() : this.setHashedEmail(Tk))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L229-L275` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L37-L40) · [Before (L229-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L229-L275)

```diff
-       if (null !== aZ) try {
-         aZ({
-           url: fZ,
-           bytes: ZZ.byteLength,
-           width: GZ.width,
-           height: GZ.height,
-           startMs: sZ,
-           returnedMs: pZ,
-           resolvedMs: performance.now()
-         })
-       } catch (rZ) {
-         console.warn("an image decode listener threw", rZ)
-       }
-       return GZ
-     }
-     async function SZ(ZZ, fZ, QZ) {
- ... (31 more removed lines; see GitHub link above)
+       async emailOf(kk) {
+         var ek, Ck;
+         const Xk = null !== (ek = await (null === (Ck = await this.firebaseSdk()) || void 0 === Ck ? void 0 : Ck.getCurrentUserEmail(kk))) && void 0 !== ek ? ek : null;
+         return null === Xk && console.warn(`AD: The ${kk} login has no email to hash for Venatus`), Xk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L280-L378` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L45-L47) · [Before (L280-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L280-L378)

```diff
-       var ZZ;
-       if (void 0 === (null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.SZZ) || (0, NZ.q)()) return !1;
-       const fZ = dZ("labImageLevels");
-       return "on" === fZ || "off" === fZ ? "on" === fZ : (0, IZ.c)()
-     }
-     let tZ = !1;
-     async function iZ(ZZ, fZ, QZ) {
-       if (!EZ()) return null;
-       const aZ = await (0, GZ.j)(ZZ, "flipY" === fZ, QZ.bleed).catch((ZZ => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", ZZ), "not_sent")));
-       return "string" === typeof aZ ? (rZ = aZ, tZ || (tZ = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${rZ} (said once a page)`), (0, sZ.logClientLineFromEveryPage)("image_levels_missing", {
-         ...(0, pZ.d)(),
-         why: rZ,
-         site: yZ.siteUsed
-       })), null) : PZ(aZ);
-       var rZ
-     }
- ... (83 more removed lines; see GitHub link above)
+       const kk = new dk((() => Tk.bloxdSdkManager.firebase()), (kk => {
+           window.__VM.push(((ek, Ck) => {
+             Ck.Instances.userIdentityManager.setUserHashedUserEmail(kk), console.log("AD: Gave Venatus the hashed email ID", kk)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L380-L510` → after: `L49-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L49-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/346.js#L49-L60) · [Before (L380-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/346.js#L380-L510)

```diff
-         }(ZZ, fZ, QZ, aZ) : (fZ.trying = !1, aZ())
-       }))) : fZ.blocked = !0
-     }
- 
-     function RZ() {
-       var ZZ;
-       return "function" === typeof(null === (ZZ = LZ) || void 0 === ZZ ? void 0 : ZZ.LZZ)
-     }
- 
-     function mZ(ZZ, fZ, QZ) {
-       const aZ = LZ;
-       if (void 0 === (null === aZ || void 0 === aZ ? void 0 : aZ.LZZ)) return null;
-       const sZ = MZ++;
-       return aZ.LZZ(sZ, fZ, QZ, ZZ), sZ
-     }
- 
- ... (115 more removed lines; see GitHub link above)
+         }), (() => {
+           window.__VM.push(((kk, ek) => {
+             ek.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         ek = ek => {
+           kk.onLogin(ek.type).catch((kk => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", kk)
+           }))
+         },
+         Ck = Gk.userContextManager.peekCurrentUserContext();
+       null !== Ck && ek(Ck), ik.k.subscribe("userContextUpdated", ek)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L4)

```diff
-   44857: (ZZ, fZ, QZ) => {
+   44626: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L6-L8` → after: `L6-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L6-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L6-L145) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L6-L8)

```diff
-       b: () => CZ,
-       f: () => rZ,
-       g: () => gZ
+       $: () => kC,
+       $c: () => Xk,
+       $d: () => se,
+       $f: () => PC,
+       Ac: () => Oe,
+       Ag: () => OC,
+       Bc: () => Se,
+       Bd: () => zk,
+       Cb: () => CC,
+       Ce: () => KC,
+       Cf: () => fC,
+       Cg: () => cC,
+       D: () => me,
+       Df: () => eX,
+       Ed: () => Lk,
+       Ee: () => gC,
+ ... (124 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L10-L69` → after: `L147-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L147-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L147-L861) · [Before (L10-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L10-L69)

```diff
-     var aZ = QZ(2645),
-       sZ = QZ(1610),
-       GZ = QZ(44476),
-       pZ = QZ(44481),
-       yZ = QZ(44501);
-     const rZ = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ZZ) {
-         const fZ = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const aZ of ZZ.Ms) {
- ... (44 more removed lines; see GitHub link above)
+     const Xk = -2147483648,
+       Sk = 12,
+       Tk = 12,
+       wk = 4095,
+       ik = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Gk = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (699 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L72` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L920) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L72)

```diff
-     let NZ = {};
+     let YC = new Uint8Array(0);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L75` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L923) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L75)

```diff
-       return NZ[ZZ]
+       return YC.buffer !== kk.buffer && (YC = new Uint8Array(kk.buffer)), YC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L79-L80` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L926-L929) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L79-L80)

```diff
-     function CZ(ZZ) {
-       return IZ.add(ZZ)
+     function uC(kk, ek, Ck) {
+       const Xk = kk.xd(66, ek, 4);
+       if (Xk < 0) return !1;
+       return kk.view.setUint8(Xk + 0, Ck), !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L83-L156` → after: `L932-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L932-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L932-L936) · [Before (L83-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L83-L156)

```diff
-     function KZ(ZZ) {
-       IZ.callEach(ZZ, "a roster listener")
-     }(0, yZ.n)(GZ.Z, (ZZ => {
-       const fZ = (0, pZ.g)(GZ.Z, ZZ);
-       if (void 0 === fZ) return;
-       const QZ = fZ.Ms.some((ZZ => {
-           let {
-             Xs: fZ,
-             ds: QZ
-           } = ZZ;
-           return null !== QZ && rZ.has(fZ) && rZ.getName(fZ) !== QZ
-         })),
-         {
-           added: sZ,
-           removed: yZ,
-           settingChanges: NZ
- ... (58 more removed lines; see GitHub link above)
+     function KC(kk, ek, Ck) {
+       const Xk = kk.xd(67, ek, 4);
+       if (Xk < 0) return !1;
+       return kk.view.setUint32(Xk + 0, Ck, !0), !0
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L158-L201` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L938-L942) · [Before (L158-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L158-L201)

```diff
-     function gZ(ZZ) {
-       const fZ = ZZ.host(),
-         QZ = [],
-         aZ = [NaN, NaN, NaN];
-       let GZ = Number.MAX_SAFE_INTEGER,
-         pZ = !1;
-       if (null !== fZ && void 0 !== fZ && fZ.isCoreRunning)
-         if (fZ.api.readPosition(fZ.api.localId, aZ)) {
-           pZ = fZ.chunks.isLoaded(aZ[0], aZ[1], aZ[2]);
-           const ZZ = fZ.api.apiView;
-           GZ = Math.max(Math.abs(sZ.t.localVel(ZZ, 0, 0)), Math.abs(sZ.t.localVel(ZZ, 0, 1)), Math.abs(sZ.t.localVel(ZZ, 0, 2))), pZ || QZ.push("the player's chunk isn't stored")
-         } else QZ.push("the local player hasn't spawned");
-       else QZ.push("no game session");
-       const yZ = ZZ.header();
-       let gZ = !0;
-       if (ZZ.rendererBound()) {
- ... (28 more removed lines; see GitHub link above)
+     function QC(kk, ek, Ck) {
+       const Xk = kk.xd(68, ek, 4);
+       if (Xk < 0) return !1;
+       return kk.view.setUint8(Xk + 0, Ck), !0
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L203-L273` → after: `L944-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L944-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/347.js#L944-L1429) · [Before (L203-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/347.js#L203-L273)

```diff
-     function CZ(ZZ) {
-       const fZ = () => {
-           const ZZ = (0, yZ.h)();
-           return null !== ZZ && void 0 !== ZZ && ZZ.isCoreRunning ? ZZ : null
-         },
-         QZ = [0, 0, 0];
-       return {
-         loadState: () => {
-           const QZ = gZ({
-               host: yZ.h,
-               ...ZZ
-             }),
-             aZ = fZ(),
-             [GZ, pZ, rZ] = QZ.playerPosition;
-           let NZ = 0;
-           if (aZ && Number.isFinite(GZ) && Number.isFinite(pZ) && Number.isFinite(rZ))
- ... (55 more removed lines; see GitHub link above)
+     function JC(kk, ek, Ck, Xk) {
+       const Sk = kk.xd(69, ek, 4 + Xk.length);
+       if (Sk < 0) return !1;
+       const Tk = kk.view;
+       return Tk.setUint8(Sk + 0, Ck), dC(Tk).set(Xk, Tk.byteOffset + Sk + 4), !0
+     }
+ 
+     function PC(kk, ek, Ck, Xk, Sk) {
+       const Tk = kk.xd(128, ek, 4 + Sk.length);
+       if (Tk < 0) return !1;
+       const wk = kk.view;
+       return wk.setUint8(Tk + 0, Ck), wk.setUint16(Tk + 2, Xk, !0), dC(wk).set(Sk, wk.byteOffset + Tk + 4), !0
+     }
+ 
+     function xC(kk, ek, Ck) {
+       const Xk = kk.xd(131, ek, 4);
+ ... (470 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L8) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L9)

```diff
-   44908: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       iconPackKib: () => CZ,
-       loadIconPack: () => rZ,
-       packedBlockTexture: () => gZ,
-       packedItemSprite: () => IZ
+   44664: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Gk,
+       g: () => ik,
+       j: () => wk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L11-L13` → after: `L10-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L10-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/348.js#L10-L35) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/348.js#L11-L13)

```diff
-     let aZ = null,
-       sZ = null,
-       GZ = null;
+     var Xk = Ck(44672),
+       Sk = Ck(8610),
+       Tk = Ck(44680);
+ 
+     function wk(kk) {
+       return kk.payloadKind === Sk.Qc.Msgpack ? (0, Xk.c)(kk.payload) : void 0
+     }
+ 
+     function ik(kk, ek) {
+       if (ek.payloadKind === Sk.Qc.Bytes || ek.payloadKind === Sk.Qc.MsgpackBin) return (0, Tk.e)(kk, ek.payload)
+     }
+ 
+     function Gk(kk) {
+       return null !== kk && "object" === typeof kk
+     }
+   },
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L18-L55` → after: `L50-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L50-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/348.js#L50-L448) · [Before (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/348.js#L18-L55)

```diff
-       const ZZ = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return GZ ??= (async () => {
-         const fZ = await fetch(`${QZ.p}${ZZ}`, {
-           priority: "low"
-         });
-         if (!fZ.ok) throw new Error(`HTTP ${fZ.status}`);
-         const GZ = await fZ.blob(),
-           pZ = new DataView(await GZ.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           yZ = JSON.parse(await GZ.slice(4, 4 + pZ).text());
-         let rZ = 4 + pZ;
-         const NZ = ZZ => {
-             const fZ = new Map;
-             for (const [QZ, aZ] of ZZ) fZ.set(QZ, {
-               start: rZ,
-               end: rZ + aZ
-             }), rZ += aZ;
- ... (22 more removed lines; see GitHub link above)
+       return 0 !== Gk
+     }
+ 
+     function uk(kk) {
+       return wk.add(kk), () => {
+         wk.delete(kk)
+       }
+     }
+ 
+     function Kk(kk) {
+       return ik.add(kk), () => {
+         ik.delete(kk)
+       }
+     }
+     const Qk = "A raw message listener threw";
+ 
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L59-L60` → after: `L452-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L452-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/348.js#L452-L510) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/348.js#L59-L60)

```diff
-       return NZ("blocks", ZZ, fZ)
-     }
+       const Ck = new Tk(ek),
+         Sk = (0, Xk.pb)(kk, Ck);
+       return Ck.end(), Sk
+     }
+   },
+   44657: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       $: () => fk,
+       C: () => wk,
+       G: () => Zk,
+       I: () => Sk,
+       M: () => ik,
+       Q: () => Kk,
+       S: () => nk,
+       T: () => pk,
+       V: () => Rk,
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L63-L67` → after: `L513-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L513-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/348.js#L513-L1136) · [Before (L63-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/348.js#L63-L67)

```diff
-       return NZ("items", ZZ, fZ)
-     }
- 
-     function CZ() {
-       return null === aZ ? 0 : Math.round(aZ.size / 1024)
+       switch (kk) {
+         case Xk:
+           return function(kk) {
+             return {
+               XX: gk(kk),
+               TX: kk.float(),
+               wX: kk.long()
+             }
+           }(ek);
+         case Sk:
+           return function(kk) {
+             return {
+               YS: jk(kk),
+               dS: jk(kk)
+             }
+           }(ek);
+ ... (608 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L4)

```diff
-   45062: (ZZ, fZ, QZ) => {
+   44980: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L6-L11) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L6)

```diff
-       c: () => Df
+       c: () => Sk,
+       e: () => ck,
+       g: () => xk,
+       h: () => Pk,
+       j: () => Jk,
+       m: () => Kk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L36` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L13-L22) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L8-L36)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1360),
-       pZ = QZ.n(GZ),
-       yZ = QZ(4775),
-       rZ = QZ(42606),
-       NZ = QZ(1509),
-       gZ = QZ(39628),
-       IZ = QZ(2269),
-       CZ = QZ(45070),
-       KZ = QZ(45008),
-       vZ = QZ(1909),
-       uZ = QZ(1794),
-       qZ = QZ(1829),
-       zZ = QZ(45078),
-       hZ = QZ(44994),
- ... (13 more removed lines; see GitHub link above)
+     const Xk = 4,
+       Sk = 1e4;
+     let Tk = 0,
+       wk = 0,
+       ik = 0,
+       Gk = 0,
+       Vk = 0,
+       Yk = 0,
+       dk = !1;
+     const uk = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L39-L113` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L25) · [Before (L39-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L39-L113)

```diff
-       let {
-         friends: fZ,
-         achievementKey: QZ,
-         companion: sZ
-       } = ZZ;
-       const {
-         t: GZ,
-         selectedLanguage: yZ
-       } = (0, NZ.J)(), {
-         userContext: rZ
-       } = (0, WZ.d)(), [gZ, IZ] = (0, aZ.useState)(null), [CZ, KZ] = (0, aZ.useState)(null), vZ = (0, aZ.useRef)(!0);
-       (0, aZ.useEffect)((() => (vZ.current = !0, () => {
-         vZ.current = !1
-       })), []);
-       const uZ = function(ZZ, fZ, QZ) {
-         const aZ = (0, nZ.e)(ZZ.achHeld, fZ);
- ... (59 more removed lines; see GitHub link above)
+       uk.push(kk), Qk()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L116-L158` → after: `L28-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L28-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L28-L43) · [Before (L116-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L116-L158)

```diff
-     function XZ(ZZ, fZ, QZ, aZ) {
-       return aZ ? QZ ? ZZ("achievements:otherFriendsHaveOne") : ZZ("achievements:otherFriendsHaveMany", {
-         count: fZ
-       }) : QZ ? ZZ("achievements:friendsHaveOne") : ZZ("achievements:friendsHaveMany", {
-         count: fZ
-       })
-     }
- 
-     function dZ(ZZ) {
-       let {
-         friend: fZ
-       } = ZZ;
-       const QZ = (0, aZ.useRef)(null);
-       return (0, aZ.useEffect)((() => () => {
-         AZ.e.release(QZ)
-       }), []), (0, eZ.jsx)("button", {
- ... (27 more removed lines; see GitHub link above)
+     function Qk() {
+       if (!dk) {
+         dk = !0;
+         try {
+           for (; Yk < Xk && uk.length > 0;) {
+             const kk = uk.shift();
+             Yk++;
+             let ek = !1;
+             const Ck = () => {
+                 ek || (ek = !0, clearTimeout(Xk), Yk--, Qk())
+               },
+               Xk = setTimeout(Ck, Sk);
+             kk(Ck)
+           }
+         } finally {
+           dk = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L309-L358` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L48-L50) · [Before (L309-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L309-L358)

```diff
-     function OZ(ZZ) {
-       let {
-         view: fZ,
-         next: QZ,
-         onPick: aZ
-       } = ZZ;
-       const {
-         t: sZ,
-         selectedLanguage: GZ
-       } = (0, NZ.J)(), yZ = null === fZ.unlockedAt, rZ = yZ ? (0, kZ.P)(sZ, GZ.code, fZ.xp) : fZ.undated ? sZ("achievements:earned") : (0, kZ.c)(GZ.code, fZ.unlockedAt);
-       return (0, eZ.jsxs)("button", {
-         type: "button",
-         className: pZ()("AchievementCabinetTier", (0, hZ.f)(fZ.difficulty), {
-           Locked: yZ,
-           Next: QZ
-         }),
- ... (34 more removed lines; see GitHub link above)
+     function Jk(kk, ek) {
+       let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       Tk += Ck, wk += Ck * kk, ik += Ck * ek
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L361-L381` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L53-L54) · [Before (L361-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L361-L381)

```diff
-     function FZ(ZZ) {
-       let {
-         text: fZ
-       } = ZZ;
-       return (0, eZ.jsx)(uZ.h, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, eZ.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: fZ
-         }),
-         children: (0, eZ.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": fZ,
- ... (5 more removed lines; see GitHub link above)
+     function Pk() {
+       Gk++
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L384-L417` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L57-L58) · [Before (L384-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L384-L417)

```diff
-     function TZ(ZZ) {
-       let {
-         badge: fZ,
-         snapshot: QZ,
-         save: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, NZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), gZ = (0, HZ.f)(), [IZ, CZ] = (0, aZ.useState)(null), zZ = ZZ => (0, KZ.d)(fZ, ZZ), hZ = QZ.showcase.some(zZ), oZ = !hZ && QZ.showcase.length >= rZ.c;
-       return (0, eZ.jsxs)(eZ.Fragment, {
-         children: [(0, eZ.jsx)(uZ.h, {
-           tooltipInner: GZ("achievements:showcaseFull"),
-           hideTooltip: !oZ,
-           children: (0, eZ.jsxs)(vZ.U, {
-             className: "AchievementCabinetDetailAction",
-             active: hZ,
- ... (18 more removed lines; see GitHub link above)
+     function xk() {
+       Vk++
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L479-L487` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L61-L68) · [Before (L479-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L479-L487)

```diff
-     function lZ(ZZ, fZ) {
-       let {
-         endsIn: QZ = null,
-         ...aZ
-       } = ZZ, {
-         endsIn: sZ = null,
-         ...GZ
-       } = fZ;
-       return (0, RZ.fd)(aZ, GZ) && (0, RZ.fd)(QZ, sZ)
+     function ck() {
+       return {
+         keptImages: Tk,
+         keptImageKiB: Math.round(wk / 1024),
+         keptDecodedKiB: Math.round(ik / 1024),
+         imageRedecodes: Gk,
+         imageRedecodeFailures: Vk
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L489` → after: `L70-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L70-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L70-L88) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L489)

```diff
-     var xZ = QZ(45015);
+   },
+   44865: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       b: () => Rk,
+       e: () => uk,
+       g: () => Ak,
+       i: () => Uk,
+       k: () => yk,
+       l: () => lk
+     });
+     var Xk = Ck(879),
+       Sk = Ck(21),
+       Tk = Ck(26),
+       wk = Ck(6623),
+       ik = Ck(1635),
+       Gk = Ck(40011),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L491-L558` → after: `L90-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L90-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L90-L100) · [Before (L491-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L491-L558)

```diff
-     function wZ(ZZ) {
-       let {
-         snapshot: fZ,
-         set: QZ,
-         badges: aZ,
-         summary: sZ,
-         retiresAtMs: GZ,
-         nowMs: yZ,
-         rarities: rZ,
-         picked: gZ,
-         onPick: IZ,
-         dragProps: CZ,
-         sectionRef: KZ
-       } = ZZ;
-       const {
-         t: vZ,
- ... (52 more removed lines; see GitHub link above)
+     function uk() {
+       var kk;
+       const ek = (0, wk.M)(),
+         Ck = function(kk, ek) {
+           return {
+             sampleCount: kk.antiAliasing ? 4 : 1,
+             n: (0, wk.E)(kk.pixelScale, ek),
+             pixelated: (0, wk.C)(kk.pixelSmoothing)
+           }
+         }(Sk.b.get("clientEscMenuOptions"), ek);
+       return Ck.sampleCount > 1 && (0, Gk.c)() && (Ck.sampleCount = 1), Ck.n = null !== (kk = (0, Gk.u)()) && void 0 !== kk ? kk : Ck.n, Xk.e.includes((0, Yk.getSoftwareRenderer)()) && (Ck.sampleCount = 1, Ck.n = Math.max(Ck.n, (0, wk.E)(dk.u.pixelScale, ek))), Ck
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L561-L609` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L107-L108) · [Before (L561-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L561-L609)

```diff
-     function jZ(ZZ) {
-       let {
-         groups: fZ,
-         rarities: QZ,
-         picked: aZ,
-         onPick: sZ,
-         dragProps: GZ
-       } = ZZ;
-       const {
-         t: pZ,
-         selectedLanguage: yZ
-       } = (0, NZ.J)();
-       return (0, eZ.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, eZ.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
- ... (33 more removed lines; see GitHub link above)
+     function xk() {
+       for (const kk of Jk) kk()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L614-L663` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L111-L116) · [Before (L614-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L614-L663)

```diff
-     function ff(ZZ) {
-       let {
-         tabs: fZ,
-         onPick: QZ
-       } = ZZ;
-       const sZ = (0, aZ.useRef)(null),
-         GZ = fZ.map((ZZ => ZZ.value)).join(),
-         {
-           before: yZ,
-           after: rZ
-         } = (0, IZ.k)(sZ, "x", GZ),
-         NZ = (ZZ, fZ) => {
-           const QZ = sZ.current,
-             aZ = ZZ * QZ.clientWidth * .75,
-             GZ = (0, IZ.i)(QZ, "x", QZ.scrollLeft + aZ),
-             pZ = ZZ < 0 ? QZ.firstElementChild : QZ.lastElementChild;
- ... (34 more removed lines; see GitHub link above)
+     function ck() {
+       if (null === Kk) {
+         const kk = document.createElement("div");
+         kk.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", kk.setAttribute("aria-hidden", "true"), document.body.append(kk), Qk = kk, Kk = new wk.e(kk, xk)
+       }
+       return Kk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L667-L685` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L120-L122) · [Before (L667-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L667-L685)

```diff
-       let {
-         direction: fZ,
-         onClick: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, NZ.J)();
-       return (0, eZ.jsx)("button", {
-         type: "button",
-         className: pZ()("AchievementSetPickerArrow", fZ < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": aZ(fZ < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: ZZ => {
-           QZ(fZ, ZZ.currentTarget)
-         },
-         children: (0, eZ.jsx)(qZ.d, {
- ... (3 more removed lines; see GitHub link above)
+       const ek = (0, wk.o)(),
+         [Ck, Xk] = ck().size(ek);
+       return (0, wk.l)(Ck, Xk, ek, kk.n)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L691` → after: `L126-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L126-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L126-L131) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L691)

```diff
-       return ZZ.classList.contains(sf)
+       var ek, Ck, Xk, Sk;
+       const Tk = (0, wk.o)(),
+         [Gk, Vk] = ck().size(Tk);
+       if (Gk <= 0 || Vk <= 0) return null;
+       const Yk = (0, wk.l)(Gk, Vk, Tk, uk().n);
+       return (0, wk.h)(kk, Yk), kk.style.left = `${null!==(ek=null===(Ck=Pk)||void 0===Ck?void 0:Ck.rect.left)&&void 0!==ek?ek:0}px`, kk.style.top = `${null!==(Xk=null===(Sk=Pk)||void 0===Sk?void 0:Sk.rect.top)&&void 0!==Xk?Xk:0}px`, (0, ik.Db)(kk.style, Pk), Yk
```
