# Changed — Bundle Modifications Report (Part 040 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `40 / 104` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (576 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 106. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1847-L1886` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L790-L792) · [Before (L1847-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1847-L1886)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((mm => mm.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let mm = this.mapOpts.annotation;
-           return ("undefined" === typeof mm || !0 === mm) && (!this.previous().length || this.previous().some((mm => mm.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((mm => mm.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (24 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let UU = 0; UU < this._rigCameras.length; UU++) this._rigCameras[UU].minZ = this.minZ, this._rigCameras[UU].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[UU].fov = this.fov, this._rigCameras[UU].upVector.qUU(this.upVector);
+           this.cameraRigMode === UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1888-L1903` → after: `L794-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L794-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L794-L797) · [Before (L1888-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1888-L1903)

```diff
-         setSourcesContent() {
-           let mm = {};
-           if (this.root) this.root.walk((xm => {
-             if (xm.source) {
-               let Qm = xm.source.input.from;
-               if (Qm && !mm[Qm]) {
-                 mm[Qm] = !0;
-                 let am = this.usesFileUrls ? this.toFileUrl(Qm) : this.toUrl(this.path(Qm));
-                 this.map.setSourceContent(am, xm.source.input.css)
-               }
-             }
-           }));
-           else if (this.css) {
-             let mm = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(mm, this.css)
-           }
+         _setupInputs() {}
+         serialize() {
+           const UU = MU.c.Serialize(this);
+           return UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), this.parent && this.parent._serializeAsParent(UU), this.inputs && this.inputs.serialize(UU), MU.c.AppendSerializedAnimations(this, UU), UU.LA = this.serializeAnimationRanges(), UU.isEnabled = this.isEnab … [truncated]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1905-L1906` → after: `L799-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L799-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L799-L802) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1905-L1906)

```diff
-         sourcePath(mm) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(mm.source.input.from) : this.toUrl(this.path(mm.source.input.from))
+         clone(pU) {
+           let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const EU = MU.c.Clone(UU.GetConstructorFromName(this.getClassName(), pU, this.CpU(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return EU.name = pU, EU.parent = aU, this.onClonedObservable.notifyObservers(EU), EU
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1908-L1909` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L804-L806) · [Before (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1908-L1909)

```diff
-         toBase64(mm) {
-           return Buffer ? Buffer.from(mm).toString("base64") : window.btoa(unescape(encodeURIComponent(mm)))
+         getDirection(UU) {
+           const pU = HU.t.Zero();
+           return this.getDirectionToRef(UU, pU), pU
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1911-L1918` → after: `L808-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L808-L809) · [Before (L1911-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1911-L1918)

```diff
-         toFileUrl(mm) {
-           let xm = this.memoizedFileURLs.get(mm);
-           if (xm) return xm;
-           if (nm) {
-             let xm = nm(mm).toString();
-             return this.memoizedFileURLs.set(mm, xm), xm
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1920-L1936` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L811-L812) · [Before (L1920-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1920-L1936)

```diff
-         toUrl(mm) {
-           let xm = this.memoizedURLs.get(mm);
-           if (xm) return xm;
-           "\\" === Om && (mm = mm.replace(/\\/g, "/"));
-           let Qm = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(mm, Qm), Qm
-         }
-       }
-     }
- 
-     function hQ() {
-       if (px) return Bx;
-       px = 1;
-       let mm = TQ();
-       class xm extends mm {
-         constructor(mm) {
- ... (1 more removed lines; see GitHub link above)
+         getDirectionToRef(UU, pU) {
+           HU.t.TransformNormalToRef(UU, this.getWorldMatrix(), pU)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1941-L1954` → after: `L1119-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1119-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1119-L1121) · [Before (L1941-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1941-L1954)

```diff
- 
-     function UQ() {
-       if (Mx) return lx;
-       Mx = 1;
-       let mm, xm, Qm, am, {
-           isClean: Xm,
-           my: Om
-         } = kQ(),
-         nm = rQ(),
-         gm = hQ(),
-         Ym = TQ();
- 
-       function cm(mm) {
-         return mm.map((mm => (mm.nodes && (mm.nodes = cm(mm.nodes)), delete mm.source, mm)))
+     class DU {
+       constructor(UU, pU) {
+         this.inputMap = [], this.handlers = UU, this._createDefaultEntries = pU, this.resetInputMap()
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1956-L1959` → after: `L1123-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1123-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1123-L1126) · [Before (L1956-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1956-L1959)

```diff
- 
-       function Km(mm) {
-         if (mm[Xm] = !1, mm.proxyOf.nodes)
-           for (let xm of mm.proxyOf.nodes) Km(xm)
+       resolveInteraction(UU, pU) {
+         for (const aU of this.inputMap)
+           if (aU.source === UU && this._entryMatches(aU, pU)) return aU;
+         return null
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1961-L2056` → after: `L1128-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1128-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1128-L1135) · [Before (L1961-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L1961-L2056)

```diff
-       class ym extends Ym {
-         append() {
-           for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-           for (let am of xm) {
-             let mm = this.normalize(am, this.last);
-             for (let xm of mm) this.proxyOf.nodes.push(xm)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(mm) {
-           if (super.cleanRaws(mm), this.nodes)
-             for (let xm of this.nodes) xm.cleanRaws(mm)
-         }
-         each(mm) {
-           if (!this.proxyOf.nodes) return;
-           let xm, Qm, am = this.getIterator();
- ... (80 more removed lines; see GitHub link above)
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(UU, pU, aU) {
+         const EU = this.inputMap;
+         for (let cU = 0; cU < EU.length; cU++) {
+           const XU = EU[cU];
+           if (XU.source === UU && XU.interaction === pU && this._entryConditionsMatch(XU, aU)) return XU
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2058-L2062` → after: `L1137-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1137-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1137-L1143) · [Before (L2058-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2058-L2062)

```diff
-         removeChild(mm) {
-           let xm;
-           mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
-           for (let Qm in this.indexes) xm = this.indexes[Qm], xm >= mm && (this.indexes[Qm] = xm - 1);
-           return this.markDirty(), this
+       }
+       getEntries(UU, pU, aU) {
+         const EU = [],
+           cU = this.inputMap;
+         for (let XU = 0; XU < cU.length; XU++) {
+           const dU = cU[XU];
+           dU.source === UU && dU.interaction === pU && this._entryConditionsMatch(dU, aU) && EU.push(dU)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2064-L2067` → after: `L1145-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1145-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1145-L1174) · [Before (L2064-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2064-L2067)

```diff
-         replaceValues(mm, xm, Qm) {
-           return Qm || (Qm = xm, xm = {}), this.walkDecls((am => {
-             xm.props && !xm.props.includes(am.prop) || xm.fast && !am.value.includes(xm.fast) || (am.value = am.value.replace(mm, Qm))
-           })), this.markDirty(), this
+         return EU
+       }
+       addEntry(UU) {
+         const pU = this._entrySpecificity(UU);
+         let aU = this.inputMap.length;
+         for (let EU = 0; EU < this.inputMap.length; EU++)
+           if (this._entrySpecificity(this.inputMap[EU]) < pU) {
+             aU = EU;
+             break
+           } this.inputMap.splice(aU, 0, UU)
+       }
+       setInteraction(UU, pU, aU) {
+         const EU = this.resolveInteraction(UU, pU);
+         return EU && this._entryCoversAllConditionsOf(EU, pU) ? (EU.interaction = aU, !0) : (this.addEntry({
+           source: UU,
+           ...pU ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2069-L2070` → after: `L1176-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1176-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1176-L1183) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2069-L2070)

```diff
-         some(mm) {
-           return this.nodes.some(mm)
+         return !0
+       }
+       setInteractions(UU, pU, aU) {
+         let EU = 0;
+         const cU = this.inputMap;
+         for (let XU = 0; XU < cU.length; XU++) {
+           const dU = cU[XU];
+           dU.source === UU && this._entryMatches(dU, pU) && (dU.interaction = aU, EU++)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2072-L2078` → after: `L1185-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1185-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1185-L1211) · [Before (L2072-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2072-L2078)

```diff
-         walk(mm) {
-           return this.each(((xm, Qm) => {
-             let am;
-             try {
-               am = mm(xm, Qm)
-             } catch (Xm) {
-               throw xm.addToError(Xm)
+         return EU
+       }
+       _entryMatches(UU, pU) {
+         switch (UU.source) {
+           case "pointer":
+             return (void 0 === UU.button || UU.button === pU?.button) && this._matchModifiers(UU.modifiers, pU?.modifiers);
+           case "wheel":
+             return this._matchModifiers(UU.modifiers, pU?.modifiers);
+           case "touch":
+             return void 0 === UU.touchCount || UU.touchCount === pU?.touchCount;
+           case "keyboard":
+             return (void 0 === UU.key || (Array.isArray(UU.key) ? -1 !== UU.key.indexOf(pU?.key ?? -1) : UU.key === pU?.key)) && this._matchModifiers(UU.modifiers, pU?.modifiers)
+         }
+       }
+       _entryConditionsMatch(UU, pU) {
+         if (!pU) return !0;
+ ... (11 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2080-L2119` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1213) · [Before (L2080-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2080-L2119)

```diff
-             return !1 !== am && xm.walk && (am = xm.walk(mm)), am
-           }))
-         }
-         walkAtRules(mm, xm) {
-           return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
-             if ("atrule" === Qm.type && mm.test(Qm.name)) return xm(Qm, am)
-           })) : this.walk(((Qm, am) => {
-             if ("atrule" === Qm.type && Qm.name === mm) return xm(Qm, am)
-           })) : (xm = mm, this.walk(((mm, Qm) => {
-             if ("atrule" === mm.type) return xm(mm, Qm)
-           })))
-         }
-         walkComments(mm) {
-           return this.walk(((xm, Qm) => {
-             if ("comment" === xm.type) return mm(xm, Qm)
-           }))
- ... (24 more removed lines; see GitHub link above)
+             return !("modifiers" in pU) || this._entryModifiersMatch(UU.modifiers, pU.modifiers)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2122-L2151` → after: `L1216-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1216-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1216-L1218) · [Before (L2122-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2122-L2151)

```diff
-       return ym.registerParse = xm => {
-         mm = xm
-       }, ym.registerRule = mm => {
-         xm = mm
-       }, ym.registerAtRule = mm => {
-         Qm = mm
-       }, ym.registerRoot = mm => {
-         am = mm
-       }, lx = ym, ym.default = ym, ym.rebuild = mm => {
-         "atrule" === mm.type ? Object.setPrototypeOf(mm, Qm.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, xm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, nm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, gm.prototype) : "root" === mm.t … [truncated]
-           ym.rebuild(mm)
-         }))
-       }, lx
-     }
- 
-     function NQ() {
- ... (14 more removed lines; see GitHub link above)
+       _entrySpecificity(UU) {
+         let pU = 0;
+         return "button" in UU && void 0 !== UU.button && pU++, "key" in UU && void 0 !== UU.key && pU++, "touchCount" in UU && void 0 !== UU.touchCount && pU++, "modifiers" in UU && UU.modifiers && pU++, pU
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2153-L2165` → after: `L1220-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1220-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1220-L1225) · [Before (L2153-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2153-L2165)

```diff
-       return am.registerLazyResult = xm => {
-         mm = xm
-       }, am.registerProcessor = mm => {
-         xm = mm
-       }, ix = am, am.default = am, ix
-     }
- 
-     function wQ() {
-       if (qx) return jx;
-       qx = 1;
-       let mm = {};
-       return jx = function(xm) {
-         mm[xm] || (mm[xm] = !0, "undefined" !== typeof console && console.warn && console.warn(xm))
+       _matchModifiers(UU, pU) {
+         return !UU || (void 0 === UU.ctrl || UU.ctrl === (pU?.ctrl ?? !1)) && ((void 0 === UU.shift || UU.shift === (pU?.shift ?? !1)) && (void 0 === UU.alt || UU.alt === (pU?.alt ?? !1)))
+       }
+       _entryModifiersMatch(UU, pU) {
+         if (!pU) return !UU;
+         return void 0 !== pU.ctrl || void 0 !== pU.shift || void 0 !== pU.alt ? (void 0 === pU.ctrl || UU?.ctrl === pU.ctrl) && ((void 0 === pU.shift || UU?.shift === pU.shift) && (void 0 === pU.alt || UU?.alt === pU.alt)) : !UU || void 0 === UU.ctrl && void 0 === UU.shift && voi … [truncated]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2168-L2177` → after: `L1228-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1228-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1228-L1235) · [Before (L2168-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2168-L2177)

```diff
- 
-     function IQ() {
-       if (Lx) return zx;
-       Lx = 1;
-       class mm {
-         constructor(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = mm, xm.node && xm.node.source) {
-             let mm = xm.node.rangeBy(xm);
-             this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
+     class vU extends hU {
+       constructor(UU, pU, aU) {
+         super(UU, pU, aU), this.input = new DU({
+           translate: (UU, pU, aU) => {
+             this.panAccumulatedPixels.x += UU, this.panAccumulatedPixels.y += pU, this.panAccumulatedPixels.z += aU
+           },
+           rotate: (UU, pU) => {
+             this.rotationAccumulatedPixels.x += UU, this.rotationAccumulatedPixels.y += pU
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2179-L2187` → after: `L1237-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1237-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1237-L1255) · [Before (L2179-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2179-L2187)

```diff
-           for (let Qm in xm) this[Qm] = xm[Qm]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
-           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
-         }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "rotate"
+         }, {
+ ... (3 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2191-L2198` → after: `L1258-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1258-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1258-L1273) · [Before (L2191-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2191-L2198)

```diff
- 
-     function EQ() {
-       if (Rx) return Cx;
-       Rx = 1;
-       let mm = IQ();
-       class xm {
-         constructor(mm, xm, Qm) {
-           this.processor = mm, this.messages = [], this.root = xm, this.opts = Qm, this.css = void 0, this.map = void 0
+     const AU = XU.e.Zero(),
+       nU = XU.h.Identity();
+     let MU = (() => {
+       var UU;
+       let pU, aU, hU, DU, MU = dU.d,
+         KU = [],
+         VU = [],
+         bU = [],
+         CU = [],
+         rU = [],
+         TU = [],
+         fU = [],
+         WU = [];
+       return UU = class extends MU {
+         get inertia() {
+           return this._targetInertia
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2200-L2201` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1275-L1276) · [Before (L2200-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         set inertia(UU) {
+           this._targetInertia = UU, this.movement && (this.movement.panInertia = UU, this.movement.rotationInertia = UU)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2203-L2207` → after: `L1278-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1278-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1278-L1357) · [Before (L2203-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2203-L2207)

```diff
-         warn(xm) {
-           let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Qm.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Qm.plugin = this.lastPlugin.postcssPlugin);
-           let am = new mm(xm, Qm);
-           return this.messages.push(am), am
+         constructor(UU, pU, aU) {
+           super(UU, pU, aU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new XU.t(0, 0, 0), this.cameraRotation = new XU.q(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, EU.j)(this, KU, !1), this.rotation = (( … [truncated]
+         }
+         getFrontPosition(UU) {
+           this.getWorldMatrix();
+           const pU = XU.m.dF[0],
+             aU = XU.m.dF[1];
+           return aU.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(aU, pU), pU.scaleInPlace(UU), this.globalPosition.add(pU)
+         }
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const UU = this.lockedTarget;
+             UU.computeWorldMatrix().getTranslationToRef(UU.absolutePosition)
+           }
+           return this.lockedTarget.absolutePosition || this.lockedTarget
+ ... (64 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2209-L2210` → after: `L1359-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1359-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1359-L1360) · [Before (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((mm => "warning" === mm.type))
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : XU.e.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2212-L2213` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1362-L1363) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return XU.t.TransformNormalToRef(XU.t.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2215-L2225` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1365-L1366) · [Before (L2215-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2215-L2225)

```diff
-       }
-       return Cx = xm, xm.default = xm, Cx
-     }
- 
-     function BQ() {
-       if (QQ) return xQ;
-       QQ = 1;
-       let mm = UQ();
-       class xm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "atrule"
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2227-L2228` → after: `L1368-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1368-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1368-L1372) · [Before (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2227-L2228)

```diff
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         _computeViewMatrix(UU, pU, aU) {
+           if (this.CpU().useRightHandedSystem ? XU.e.LookAtRHToRef(UU, pU, aU, this._viewMatrix) : XU.e.LookAtLHToRef(UU, pU, aU, this._viewMatrix), this.parent) {
+             const UU = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(UU, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2230-L2231` → after: `L1374-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1374-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1374-L1379) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2230-L2231)

```diff
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         createRigCamera(pU, aU) {
+           if (this.cameraRigMode !== dU.d.RIG_MODE_NONE) {
+             const aU = new UU(pU, this.position.clone(), this.CpU());
+             return aU.isRigCamera = !0, aU.rigParent = this, this.cameraRigMode === dU.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new XU.h), aU._cameraRigParams = {}, aU.rotationQuaternion = new XU.h), aU.mode = this.mode, aU.orthoLeft = this.orthoLef … [truncated]
+           }
+           return null
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2234-L2255` → after: `L1477-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1477-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1477-L1484) · [Before (L2234-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2234-L2255)

```diff
-       return xQ = xm, xm.default = xm, mm.registerAtRule(xm), xQ
-     }
- 
-     function pQ() {
-       if (XQ) return aQ;
-       XQ = 1;
-       let mm, xm, Qm = UQ();
-       class am extends Qm {
-         constructor(mm) {
-           super(mm), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(mm, xm, Qm) {
-           let am = super.normalize(mm);
-           if (xm)
-             if ("prepend" === Qm) this.nodes.length > 1 ? xm.raws.before = this.nodes[1].raws.before : delete xm.raws.before;
-             else if (this.first !== xm)
- ... (6 more removed lines; see GitHub link above)
+       add(UU) {
+         const pU = UU.getSimpleName();
+         this.attached[pU] ? KU.b.Warn("camera input of type " + pU + " already exists on camera") : (this.attached[pU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
+       }
+       remove(UU) {
+         for (const pU in this.attached) {
+           const aU = this.attached[pU];
+           if (aU === UU) return aU.detachControl(), aU.camera = null, delete this.attached[pU], void this.rebuildInputCheck()
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2257-L2259` → after: `L1486-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1486-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1486-L1490) · [Before (L2257-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2257-L2259)

```diff
-         toResult() {
-           let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new mm(new xm, this, Qm).stringify()
+       }
+       removeByType(UU) {
+         for (const pU in this.attached) {
+           const aU = this.attached[pU];
+           aU.getClassName() === UU && (aU.detachControl(), aU.camera = null, delete this.attached[pU], this.rebuildInputCheck())
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2262-L2284` → after: `L1493-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1493-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1493-L1496) · [Before (L2262-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2262-L2284)

```diff
-       return am.registerLazyResult = xm => {
-         mm = xm
-       }, am.registerProcessor = mm => {
-         xm = mm
-       }, aQ = am, am.default = am, Qm.registerRoot(am), aQ
-     }
- 
-     function lQ() {
-       if (nQ) return OQ;
-       nQ = 1;
-       let mm = {
-         comma: xm => mm.split(xm, [","], !0),
-         space: xm => mm.split(xm, [" ", "\n", "\t"]),
-         split(mm, xm, Qm) {
-           let am = [],
-             Xm = "",
- ... (7 more removed lines; see GitHub link above)
+       _addCheckInputs(UU) {
+         const pU = this.checkInputs;
+         return () => {
+           pU(), UU()
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2286-L2297` → after: `L1498-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1498-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1498-L1506) · [Before (L2286-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2286-L2297)

```diff
-       };
-       return OQ = mm, mm.default = mm, OQ
-     }
- 
-     function MQ() {
-       if (YQ) return gQ;
-       YQ = 1;
-       let mm = UQ(),
-         xm = lQ();
-       class Qm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "rule", this.nodes || (this.nodes = [])
+       }
+       attachInput(UU) {
+         this.attachedToElement && UU.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           UU = !dU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
+           for (const pU in this.attached) this.attached[pU].attachControl(UU)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2299-L2300` → after: `L1508-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1508-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1508-L1518) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2299-L2300)

```diff
-         get selectors() {
-           return xm.comma(this.selector)
+       }
+       detachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const pU in this.attached) this.attached[pU].detachControl(), UU && (this.attached[pU].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const UU in this.attached) {
+           const pU = this.attached[UU];
+           pU.checkInputs && (this.checkInputs = this._addCheckInputs(pU.checkInputs.bind(pU)))
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2302-L2305` → after: `L1520-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1520-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1520-L1529) · [Before (L2302-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2302-L2305)

```diff
-         set selectors(mm) {
-           let xm = this.selector ? this.selector.match(/,\s*/) : null,
-             Qm = xm ? xm[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = mm.join(Qm)
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(UU) {
+         const pU = {};
+         for (const aU in this.attached) {
+           const UU = this.attached[aU],
+             EU = VU.c.Serialize(UU);
+           pU[UU.getClassName()] = EU
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2308-L2436` → after: `L1533-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1533-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1533-L1542) · [Before (L2308-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2308-L2436)

```diff
-       return gQ = Qm, Qm.default = Qm, mm.registerRule(Qm), gQ
-     }
- 
-     function iQ() {
-       if (cQ) return vQ;
-       cQ = 1;
-       let mm = rQ(),
-         xm = function() {
-           if (mQ) return Hx;
-           mQ = 1;
-           const mm = "'".charCodeAt(0),
-             xm = '"'.charCodeAt(0),
-             Qm = "\\".charCodeAt(0),
-             am = "/".charCodeAt(0),
-             Xm = "\n".charCodeAt(0),
-             Om = " ".charCodeAt(0),
- ... (113 more removed lines; see GitHub link above)
+       parse(UU) {
+         const pU = UU.inputsmgr;
+         if (pU) {
+           this.clear();
+           for (const UU in pU) {
+             const aU = bU[UU];
+             if (aU) {
+               const EU = pU[UU],
+                 cU = VU.c.Parse((() => new aU), EU, null);
+               this.add(cU)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2438-L2455` → after: `L1544-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1544-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1544-L1550) · [Before (L2438-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2438-L2455)

```diff
-           }, Hx
-         }(),
-         Qm = hQ(),
-         am = BQ(),
-         Xm = pQ(),
-         Om = MQ();
-       const nm = {
-         empty: !0,
-         space: !0
-       };
-       return vQ = class {
-         constructor(mm) {
-           this.input = mm, this.root = new Xm, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
-             input: mm,
-             start: {
-               column: 1,
- ... (2 more removed lines; see GitHub link above)
+           }
+         } else
+           for (const aU in this.attached) {
+             const pU = bU[this.attached[aU].getClassName()];
+             if (pU) {
+               const EU = VU.c.Parse((() => new pU), UU, null);
+               this.remove(this.attached[aU]), this.add(EU)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2458-L2479` → after: `L1553-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1553-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1553-L1593) · [Before (L2458-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2458-L2479)

```diff
-         }
-         atrule(mm) {
-           let xm, Qm, Xm, Om = new am;
-           Om.name = mm[1].slice(1), "" === Om.name && this.unnamedAtrule(Om, mm), this.init(Om, mm[2]);
-           let nm = !1,
-             gm = !1,
-             Ym = [],
-             cm = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (xm = (mm = this.tokenizer.nextToken())[0], "(" === xm || "[" === xm ? cm.push("(" === xm ? ")" : "]") : "{" === xm && cm.length > 0 ? cm.push("}") : xm === cm[cm.length - 1] && cm.pop(), 0 === cm.length) {
-               if (";" === xm) {
-                 Om.source.end = this.gJ(mm[2]), Om.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === xm) {
-                 gm = !0;
- ... (6 more removed lines; see GitHub link above)
+       }
+     }
+     var rU = aU(44642),
+       TU = aU(44573);
+     let fU = (() => {
+       var UU;
+       let pU, aU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU = [],
+         VU = [],
+         bU = [],
+         CU = [],
+         fU = [],
+         WU = [],
+         qU = [],
+         lU = [],
+         RU = [],
+         FU = [],
+ ... (25 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2481-L2488` → after: `L1595-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1595-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1595-L1597) · [Before (L2481-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2481-L2488)

```diff
-                 this.end(mm);
-                 break
-               }
-               Ym.push(mm)
-             } else Ym.push(mm);
-             if (this.tokenizer.endOfFile()) {
-               nm = !0;
-               break
+               } else if (-1 !== this.keysUp.indexOf(aU.keyCode) || -1 !== this.keysDown.indexOf(aU.keyCode) || -1 !== this.keysLeft.indexOf(aU.keyCode) || -1 !== this.keysRight.indexOf(aU.keyCode) || -1 !== this.keysUpward.indexOf(aU.keyCode) || -1 !== this.keysDownward.indexOf(a … [truncated]
+               const pU = this._keys.indexOf(aU.keyCode);
+               pU >= 0 && this._keys.splice(pU, 1), UU || aU.preventDefault()
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2490-L2498` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1599) · [Before (L2490-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2490-L2498)

```diff
-           }
-           Om.raws.between = this.spacesAndCommentsFromEnd(Ym), Ym.length ? (Om.raws.afterName = this.spacesAndCommentsFromStart(Ym), this.raw(Om, "params", Ym), nm && (mm = Ym[Ym.length - 1], Om.source.end = this.gJ(mm[3] || mm[2]), Om.source.end.offset++, this.spaces = Om.raws.b … [truncated]
-         }
-         checkMissedSemicolon(mm) {
-           let xm = this.colon(mm);
-           if (!1 === xm) return;
-           let Qm, am = 0;
-           for (let Xm = xm - 1; Xm >= 0 && (Qm = mm[Xm], "space" === Qm[0] || (am += 1, 2 !== am)); Xm--);
-           throw this.input.error("Missed semicolon", "word" === Qm[0] ? Qm[3] + 1 : Qm[2])
+           })))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2500-L2508` → after: `L1601-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1601-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1601-L1617) · [Before (L2500-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2500-L2508)

```diff
-         colon(mm) {
-           let xm, Qm, am, Xm = 0;
-           for (let [Om, nm] of mm.entries()) {
-             if (xm = nm, Qm = xm[0], "(" === Qm && (Xm += 1), ")" === Qm && (Xm -= 1), 0 === Xm && ":" === Qm) {
-               if (am) {
-                 if ("word" === am[0] && "progid" === am[1]) continue;
-                 return Om
-               }
-               this.doubleColon(xm)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const UU = this.camera,
+               pU = UU.movement.input,
+               aU = pU.getEntry("keyboard", "translate"),
+               EU = pU.getEntry("keyboard", "rotate"),
+               cU = EU?.sensitivity ?? 1,
+               dU = UU._localDirection.copyFromFloats(0, 0, 0);
+             for (let XU = 0; XU < this._keys.length; XU++) {
+               const pU = this._keys[XU]; - 1 !== this.keysLeft.indexOf(pU) ? dU.x -= 1 : -1 !== this.keysUp.indexOf(pU) ? dU.z += 1 : -1 !== this.keysRight.indexOf(pU) ? dU.x += 1 : -1 !== this.keysDown.indexOf(pU) ? dU.z -= 1 : -1 !== this.keysUpward.indexOf(pU) ? dU.y += 1 : -1 … [truncated]
+             }
+             if (aU && (0 !== dU.x || 0 !== dU.y || 0 !== dU.z)) {
+               const pU = UU._computeLocalCameraSpeed() * (aU.sensitivity ?? 1);
+ ... (1 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2514-L2547` → after: `L1621-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1621-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1621-L1645) · [Before (L2514-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2514-L2547)

```diff
-         comment(mm) {
-           let xm = new Qm;
-           this.init(xm, mm[2]), xm.source.end = this.gJ(mm[3] || mm[2]), xm.source.end.offset++;
-           let am = mm[1].slice(2, -2);
-           if (/^\s*$/.test(am)) xm.text = "", xm.raws.left = am, xm.raws.right = "";
-           else {
-             let mm = am.match(/^(\s*)([^]*\S)(\s*)$/);
-             xm.text = mm[2], xm.raws.left = mm[1], xm.raws.right = mm[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = xm(this.input)
-         }
-         decl(xm, Qm) {
-           let am = new mm;
-           this.init(am, xm[0][2]);
- ... (18 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const UU = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * UU
+         }
+       }, (() => {
+         const XU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         pU = [(0, cU.H)()], aU = [(0, cU.H)()], dU = [(0, cU.H)()], HU = [(0, cU.H)()], sU = [(0, cU.H)()], hU = [(0, cU.H)()], DU = [(0, cU.H)()], vU = [(0, cU.H)()], AU = [(0, cU.H)()], nU = [(0, cU.H)()], MU = [(0, cU.H)()], (0, EU.h)(null, null, pU, {
+ ... (9 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2549-L2560` → after: `L1647-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1647-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1647-L1658) · [Before (L2549-L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2549-L2560)

```diff
-             "word" === Xm[0] && /\w/.test(Xm[1]) && this.unknownWord([Xm]), am.raws.between += Xm[1]
-           }
-           "_" !== am.prop[0] && "*" !== am.prop[0] || (am.raws.before += am.prop[0], am.prop = am.prop.slice(1));
-           let nm, gm = [];
-           for (; xm.length && (nm = xm[0][0], "space" === nm || "comment" === nm);) gm.push(xm.shift());
-           this.precheckMissedSemicolon(xm);
-           for (let mm = xm.length - 1; mm >= 0; mm--) {
-             if (Xm = xm[mm], "!important" === Xm[1].toLowerCase()) {
-               am.important = !0;
-               let Qm = this.stringFrom(xm, mm);
-               Qm = this.spacesFromEnd(xm) + Qm, " !important" !== Qm && (am.raws.important = Qm);
-               break
+           },
+           metadata: XU
+         }, KU, VU), (0, EU.h)(null, null, aU, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysUpward" in UU,
+             get: UU => UU.keysUpward,
+             set: (UU, pU) => {
+               UU.keysUpward = pU
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2562-L2570` → after: `L1660-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1660-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1660-L1671) · [Before (L2562-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2562-L2570)

```diff
-             if ("important" === Xm[1].toLowerCase()) {
-               let Qm = xm.slice(0),
-                 Xm = "";
-               for (let xm = mm; xm > 0; xm--) {
-                 let mm = Qm[xm][0];
-                 if (0 === Xm.trim().indexOf("!") && "space" !== mm) break;
-                 Xm = Qm.pop()[1] + Xm
-               }
-               0 === Xm.trim().indexOf("!") && (am.important = !0, am.raws.important = Xm, xm = Qm)
+           },
+           metadata: XU
+         }, bU, CU), (0, EU.h)(null, null, dU, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysDown" in UU,
+             get: UU => UU.keysDown,
+             set: (UU, pU) => {
+               UU.keysDown = pU
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2572-L2597` → after: `L1673-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1673-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1673-L1803) · [Before (L2572-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2572-L2597)

```diff
-             if ("space" !== Xm[0] && "comment" !== Xm[0]) break
-           }
-           xm.some((mm => "space" !== mm[0] && "comment" !== mm[0])) && (am.raws.between += gm.map((mm => mm[1])).join(""), gm = []), this.raw(am, "value", gm.concat(xm), Qm), am.value.includes(":") && !Qm && this.checkMissedSemicolon(xm)
-         }
-         doubleColon(mm) {
-           throw this.input.error("Double colon", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + mm[1].length
-           })
-         }
-         emptyRule(mm) {
-           let xm = new Om;
-           this.init(xm, mm[2]), xm.selector = "", xm.raws.between = "", this.current = xm
-         }
-         end(mm) {
- ... (10 more removed lines; see GitHub link above)
+           },
+           metadata: XU
+         }, fU, WU), (0, EU.h)(null, null, HU, {
+           kind: "field",
+           name: "keysDownward",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "keysDownward" in UU,
+             get: UU => UU.keysDownward,
+             set: (UU, pU) => {
+               UU.keysDownward = pU
+             }
+           },
+           metadata: XU
+         }, qU, lU), (0, EU.h)(null, null, sU, {
+ ... (115 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2599-L2604` → after: `L1805-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1805-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L1805-L1863) · [Before (L2599-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2599-L2604)

```diff
-         gJ(mm) {
-           let xm = this.input.fromOffset(mm);
-           return {
-             column: xm.col,
-             line: xm.line,
-             offset: mm
+         constructor() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = UU, this.buttons = (0, EU.j)(this, XU, [0, 1, 2]), this.angularSensibility = ((0, EU.j)(this, dU), (0, EU.j)(this, HU, 2e3)), this._pointerInput = (0, EU.j)(this, sU), this._previousPosition = null, this.onPointerMovedObservable = new WU.d, this._all … [truncated]
+         }
+         attachControl(UU) {
+           UU = TU.g.BackCompatCameraNoPreventDefault(arguments);
+           const pU = this.camera.KV(),
+             aU = pU.getInputElement();
+           this._pointerInput || (this._pointerInput = EU => {
+             const cU = EU.event,
+               XU = "touch" === cU.pointerType;
+             if (!this.touchEnabled && XU) return;
+             if (EU.type !== qU.e.POINTERMOVE && -1 === this.buttons.indexOf(cU.button)) return;
+             const dU = cU.target;
+             if (EU.type === qU.e.POINTERDOWN) {
+               if (XU && -1 !== this._activePointerId || !XU && -1 !== this._currentActiveButton) return;
+ ... (43 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2607-L2643` → after: `L2008-L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2008-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2008-L2009) · [Before (L2607-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2607-L2643)

```diff
-         init(mm, xm) {
-           this.current.push(mm), mm.source = {
-             input: this.input,
-             start: this.gJ(xm)
-           }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
-         }
-         other(mm) {
-           let xm = !1,
-             Qm = null,
-             am = !1,
-             Xm = null,
-             Om = [],
-             nm = mm[1].startsWith("--"),
-             gm = [],
-             Ym = mm;
-           for (; Ym;) {
- ... (21 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2645-L2669` → after: `L2011-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2011-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2011-L2012) · [Before (L2645-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2645-L2669)

```diff
-         parse() {
-           let mm;
-           for (; !this.tokenizer.endOfFile();) switch (mm = this.tokenizer.nextToken(), mm[0]) {
-             case "space":
-               this.spaces += mm[1];
-               break;
-             case ";":
-               this.freeSemicolon(mm);
-               break;
-             case "}":
-               this.end(mm);
-               break;
-             case "comment":
-               this.comment(mm);
-               break;
-             case "at-word":
- ... (9 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(UU) {
+           null === UU && this._wheelXAction !== PU.MoveRelative || (this._wheelXAction = PU.MoveRelative, this._wheelXActionCoordinate = UU)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2671-L2684` → after: `L2014-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2014-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2014-L2015) · [Before (L2671-L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2671-L2684)

```diff
-         precheckMissedSemicolon() {}
-         raw(mm, xm, Qm, am) {
-           let Xm, Om, gm, Ym, cm = Qm.length,
-             Km = "",
-             ym = !0;
-           for (let em = 0; em < cm; em += 1) Xm = Qm[em], Om = Xm[0], "space" !== Om || em !== cm - 1 || am ? "comment" === Om ? (Ym = Qm[em - 1] ? Qm[em - 1][0] : "empty", gm = Qm[em + 1] ? Qm[em + 1][0] : "empty", nm[Ym] || nm[gm] || "," === Km.slice(-1) ? ym = !1 : Km += Xm[1] … [truncated]
-           if (!ym) {
-             let am = Qm.reduce(((mm, xm) => mm + xm[1]), "");
-             mm.raws[xm] = {
-               raw: am,
-               value: Km
-             }
-           }
-           mm[xm] = Km
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== PU.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2686-L2689` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2017-L2018) · [Before (L2686-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2686-L2689)

```diff
-         rule(mm) {
-           mm.pop();
-           let xm = new Om;
-           this.init(xm, mm[0][2]), xm.raws.between = this.spacesAndCommentsFromEnd(mm), this.raw(xm, "selector", mm), this.current = xm
+         set wheelYMoveRelative(UU) {
+           null === UU && this._wheelYAction !== PU.MoveRelative || (this._wheelYAction = PU.MoveRelative, this._wheelYActionCoordinate = UU)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2691-L2694` → after: `L2020-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2020-L2021) · [Before (L2691-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm || "comment" === xm);) Qm = mm.pop()[1] + Qm;
-           return Qm
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== PU.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2696-L2699` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2023-L2024) · [Before (L2696-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2696-L2699)

```diff
-         spacesAndCommentsFromStart(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[0][0], "space" === xm || "comment" === xm);) Qm += mm.shift()[1];
-           return Qm
+         set wheelZMoveRelative(UU) {
+           null === UU && this._wheelZAction !== PU.MoveRelative || (this._wheelZAction = PU.MoveRelative, this._wheelZActionCoordinate = UU)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2701-L2704` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2026-L2027) · [Before (L2701-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2701-L2704)

```diff
-         spacesFromEnd(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm);) Qm = mm.pop()[1] + Qm;
-           return Qm
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== PU.MoveRelative ? null : this._wheelZActionCoordinate
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2706-L2720` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2029-L2030) · [Before (L2706-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2706-L2720)

```diff
-         stringFrom(mm, xm) {
-           let Qm = "";
-           for (let am = xm; am < mm.length; am++) Qm += mm[am][1];
-           return mm.splice(xm, mm.length - xm), Qm
-         }
-         unclosedBlock() {
-           let mm = this.current.source.start;
-           throw this.input.error("Unclosed block", mm.line, mm.column)
-         }
-         unclosedBracket(mm) {
-           throw this.input.error("Unclosed bracket", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + 1
-           })
+         set wheelXRotateRelative(UU) {
+           null === UU && this._wheelXAction !== PU.RotateRelative || (this._wheelXAction = PU.RotateRelative, this._wheelXActionCoordinate = UU)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2722-L2727` → after: `L2032-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2032-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2032-L2033) · [Before (L2722-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2722-L2727)

```diff
-         unexpectedClose(mm) {
-           throw this.input.error("Unexpected }", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + 1
-           })
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== PU.RotateRelative ? null : this._wheelXActionCoordinate
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2729-L2734` → after: `L2035-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2035-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2035-L2036) · [Before (L2729-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2729-L2734)

```diff
-         unknownWord(mm) {
-           throw this.input.error("Unknown word", {
-             offset: mm[0][2]
-           }, {
-             offset: mm[0][2] + mm[0][1].length
-           })
+         set wheelYRotateRelative(UU) {
+           null === UU && this._wheelYAction !== PU.RotateRelative || (this._wheelYAction = PU.RotateRelative, this._wheelYActionCoordinate = UU)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2736-L2741` → after: `L2038-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2038-L2039) · [Before (L2736-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2736-L2741)

```diff
-         unnamedAtrule(mm, xm) {
-           throw this.input.error("At-rule without name", {
-             offset: xm[2]
-           }, {
-             offset: xm[2] + xm[1].length
-           })
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== PU.RotateRelative ? null : this._wheelYActionCoordinate
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2743-L2759` → after: `L2041-L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2041-L2042) · [Before (L2743-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2743-L2759)

```diff
-       }
-     }
- 
-     function WQ() {
-       if (yQ) return KQ;
-       yQ = 1;
-       let mm = UQ(),
-         xm = iQ(),
-         Qm = GQ();
- 
-       function am(mm, am) {
-         let Xm = new Qm(mm, am),
-           Om = new xm(Xm);
-         try {
-           Om.parse()
-         } catch (nm) {
- ... (1 more removed lines; see GitHub link above)
+         set wheelZRotateRelative(UU) {
+           null === UU && this._wheelZAction !== PU.RotateRelative || (this._wheelZAction = PU.RotateRelative, this._wheelZActionCoordinate = UU)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2761-L2823` → after: `L2044-L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2044-L2045) · [Before (L2761-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2761-L2823)

```diff
-         return Om.root
-       }
-       return KQ = am, am.default = am, mm.registerParse(am), KQ
-     }
- 
-     function jQ() {
-       if (FQ) return eQ;
-       FQ = 1;
-       let {
-         isClean: mm,
-         my: xm
-       } = kQ(), Qm = fQ(), am = SQ(), Xm = UQ(), Om = NQ(), nm = (wQ(), EQ()), gm = WQ(), Ym = pQ();
-       const cm = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (47 more removed lines; see GitHub link above)
+         get wheelZRotateRelative() {
+           return this._wheelZAction !== PU.RotateRelative ? null : this._wheelZActionCoordinate
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2825-L2861` → after: `L2047-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2047-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2047-L2048) · [Before (L2825-L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2825-L2861)

```diff
-       }
- 
-       function Vm(xm) {
-         return xm[mm] = !1, xm.nodes && xm.nodes.forEach((mm => Vm(mm))), xm
-       }
-       let Dm = {};
-       class um {
-         constructor(mm, Qm, am) {
-           let Om;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Qm || null === Qm || "root" !== Qm.type && "document" !== Qm.type)
-             if (Qm instanceof um || Qm instanceof nm) Om = Vm(Qm.root), Qm.map && ("undefined" === typeof am.map && (am.map = {}), am.map.inline || (am.map.inline = !1), am.map.prev = Qm.map);
-             else {
-               let mm = gm;
-               am.syntax && (mm = am.syntax.parse), am.parser && (mm = am.parser), mm.parse && (mm = mm.parse);
-               try {
-                 Om = mm(Qm, am)
- ... (21 more removed lines; see GitHub link above)
+         set wheelXMoveScene(UU) {
+           null === UU && this._wheelXAction !== PU.MoveScene || (this._wheelXAction = PU.MoveScene, this._wheelXActionCoordinate = UU)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2863-L2864` → after: `L2050-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2050-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2050-L2051) · [Before (L2863-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2863-L2864)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
+         get wheelXMoveScene() {
+           return this._wheelXAction !== PU.MoveScene ? null : this._wheelXActionCoordinate
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2866-L2873` → after: `L2053-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2053-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2053-L2054) · [Before (L2866-L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2866-L2873)

```diff
-         handleError(mm, xm) {
-           let Qm = this.result.lastPlugin;
-           try {
-             xm && xm.addToError(mm), this.error = mm, "CssSyntaxError" !== mm.name || mm.plugin ? Qm.postcssVersion : (mm.plugin = Qm.postcssPlugin, mm.setMessage())
-           } catch (am) {
-             console && console.error && console.error(am)
-           }
-           return mm
+         set wheelYMoveScene(UU) {
+           null === UU && this._wheelYAction !== PU.MoveScene || (this._wheelYAction = PU.MoveScene, this._wheelYActionCoordinate = UU)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2875-L2930` → after: `L2056-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2056-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2056-L2057) · [Before (L2875-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2875-L2930)

```diff
-         prepareVisitors() {
-           this.listeners = {};
-           let mm = (mm, xm, Qm) => {
-             this.listeners[xm] || (this.listeners[xm] = []), this.listeners[xm].push([mm, Qm])
-           };
-           for (let xm of this.plugins)
-             if ("object" === typeof xm)
-               for (let Qm in xm) {
-                 if (!Km[Qm] && /^[A-Z]/.test(Qm)) throw new Error(`Unknown event ${Qm} in ${xm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!ym[Qm])
-                   if ("object" === typeof xm[Qm])
-                     for (let am in xm[Qm]) mm(xm, "*" === am ? Qm : Qm + "-" + am.toLowerCase(), xm[Qm][am]);
-                   else "function" === typeof xm[Qm] && mm(xm, Qm, xm[Qm])
-               }
-           this.hasListener = Object.keys(this.listeners).length > 0
-         }
- ... (40 more removed lines; see GitHub link above)
+         get wheelYMoveScene() {
+           return this._wheelYAction !== PU.MoveScene ? null : this._wheelYActionCoordinate
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2932-L2945` → after: `L2059-L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2059-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2059-L2060) · [Before (L2932-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2932-L2945)

```diff
-         runOnRoot(mm) {
-           this.result.lastPlugin = mm;
-           try {
-             if ("object" === typeof mm && mm.Once) {
-               if ("document" === this.result.root.type) {
-                 let xm = this.result.root.nodes.map((xm => mm.Once(xm, this.helpers)));
-                 return em(xm[0]) ? Promise.all(xm) : xm
-               }
-               return mm.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof mm) return mm(this.result.root, this.result)
-           } catch (xm) {
-             throw this.handleError(xm)
-           }
+         set wheelZMoveScene(UU) {
+           null === UU && this._wheelZAction !== PU.MoveScene || (this._wheelZAction = PU.MoveScene, this._wheelZActionCoordinate = UU)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2947-L2975` → after: `L2062-L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2062-L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2062-L2063) · [Before (L2947-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2947-L2975)

```diff
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let mm = this.result.opts,
-             xm = am;
-           mm.syntax && (xm = mm.syntax.stringify), mm.stringifier && (xm = mm.stringifier), xm.stringify && (xm = xm.stringify);
-           let Xm = new Qm(xm, this.result.root, this.result.opts).generate();
-           return this.result.css = Xm[0], this.result.map = Xm[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let mm of this.plugins) {
-             if (em(this.runOnRoot(mm))) throw this.getAsyncError()
- ... (13 more removed lines; see GitHub link above)
+         get wheelZMoveScene() {
+           return this._wheelZAction !== PU.MoveScene ? null : this._wheelZActionCoordinate
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2977-L2978` → after: `L2065-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2065-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2065-L2071) · [Before (L2977-L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2977-L2978)

```diff
-         toString() {
-           return this.css
+         checkInputs() {
+           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
+           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.CpU().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const UU = XU.e.Zero();
+           this.camera.getViewMatrix().invertToRef(UU);
+           const pU = XU.t.Zero();
+           XU.t.TransformNormalToRef(this._moveRelative, UU, pU), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(pU), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2980-L2991` → after: `L2073-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2073-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2073-L2074) · [Before (L2980-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2980-L2991)

```diff
-         visitSync(mm, xm) {
-           for (let [am, Xm] of mm) {
-             let mm;
-             this.result.lastPlugin = am;
-             try {
-               mm = Xm(xm, this.helpers)
-             } catch (Qm) {
-               throw this.handleError(Qm, xm.proxyOf)
-             }
-             if ("root" !== xm.type && "document" !== xm.type && !xm.parent) return !0;
-             if (em(mm)) throw this.getAsyncError()
-           }
+         _updateCamera() {
+           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2993-L3013` → after: `L2076-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2076-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2076-L2088) · [Before (L2993-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L2993-L3013)

```diff
-         visitTick(xm) {
-           let Qm = xm[xm.length - 1],
-             {
-               node: am,
-               visitors: Xm
-             } = Qm;
-           if ("root" !== am.type && "document" !== am.type && !am.parent) return void xm.pop();
-           if (Xm.length > 0 && Qm.visitorIndex < Xm.length) {
-             let [mm, xm] = Xm[Qm.visitorIndex];
-             Qm.visitorIndex += 1, Qm.visitorIndex === Xm.length && (Qm.visitors = [], Qm.visitorIndex = 0), this.result.lastPlugin = mm;
-             try {
-               return xm(am.toProxy(), this.helpers)
-             } catch (nm) {
-               throw this.handleError(nm, am)
-             }
-           }
- ... (5 more removed lines; see GitHub link above)
+         _updateCameraProperty(UU, pU, aU) {
+           if (0 === UU) return;
+           if (null === pU || null === aU) return;
+           let EU = null;
+           switch (pU) {
+             case PU.MoveRelative:
+               EU = this._moveRelative;
+               break;
+             case PU.RotateRelative:
+               EU = this._rotateRelative;
+               break;
+             case PU.MoveScene:
+               EU = this._moveScene
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3015-L3019` → after: `L2090-L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2090-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2090-L2098) · [Before (L3015-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3015-L3019)

```diff
-           let Om = Qm.events;
-           for (; Qm.eventIndex < Om.length;) {
-             let xm = Om[Qm.eventIndex];
-             if (Qm.eventIndex += 1, 0 === xm) return void(am.nodes && am.nodes.length && (am[mm] = !0, Qm.iterator = am.getIterator()));
-             if (this.listeners[xm]) return void(Qm.visitors = this.listeners[xm])
+           switch (aU) {
+             case 0:
+               EU.set(UU, 0, 0);
+               break;
+             case 1:
+               EU.set(0, UU, 0);
+               break;
+             case 2:
+               EU.set(0, 0, UU)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3035-L3106` → after: `L2101-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2101-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2101-L2111) · [Before (L3035-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3035-L3106)

```diff
-         warnings() {
-           return this.sync().warnings()
-         }
-         get content() {
-           return this.stringify().content
-         }
-         get css() {
-           return this.stringify().css
-         }
-         get map() {
-           return this.stringify().map
-         }
-         get messages() {
-           return this.sync().messages
-         }
-         get opts() {
- ... (56 more removed lines; see GitHub link above)
+       }, (() => {
+         const XU = "function" === typeof Symbol && Symbol.metadata ? Object.create(nU[Symbol.metadata] ?? null) : void 0;
+         pU = [(0, cU.H)()], aU = [(0, cU.H)()], dU = [(0, cU.H)()], HU = [(0, cU.H)()], sU = [(0, cU.H)()], hU = [(0, cU.H)()], DU = [(0, cU.H)()], vU = [(0, cU.H)()], AU = [(0, cU.H)()], (0, EU.h)(UU, null, pU, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXMoveRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelXMoveRelative = pU
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3108-L3109` → after: `L2113-L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2113-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2113-L2123) · [Before (L3108-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3108-L3109)

```diff
-             toString() {
-               return this._css
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, aU, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYMoveRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelYMoveRelative = pU
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3111-L3112` → after: `L2125-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2125-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2125-L2135) · [Before (L3111-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3111-L3112)

```diff
-             warnings() {
-               return []
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, dU, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZMoveRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelZMoveRelative = pU
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3114-L3115` → after: `L2137-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2137-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2137-L2147) · [Before (L3114-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3114-L3115)

```diff
-             get content() {
-               return this.result.css
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, HU, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXRotateRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelXRotateRelative = pU
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3117-L3118` → after: `L2149-L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2149-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2149-L2159) · [Before (L3117-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3117-L3118)

```diff
-             get css() {
-               return this.result.css
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, sU, {
+           kind: "setter",
+           name: "wheelYRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYRotateRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelYRotateRelative = pU
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3120-L3121` → after: `L2161-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2161-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2161-L2171) · [Before (L3120-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3120-L3121)

```diff
-             get map() {
-               return this.result.map
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, hU, {
+           kind: "setter",
+           name: "wheelZRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZRotateRelative" in UU,
+             set: (UU, pU) => {
+               UU.wheelZRotateRelative = pU
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3123-L3124` → after: `L2173-L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2173-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2173-L2183) · [Before (L3123-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3123-L3124)

```diff
-             get messages() {
-               return []
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, DU, {
+           kind: "setter",
+           name: "wheelXMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelXMoveScene" in UU,
+             set: (UU, pU) => {
+               UU.wheelXMoveScene = pU
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3126-L3127` → after: `L2185-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2185-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2185-L2195) · [Before (L3126-L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3126-L3127)

```diff
-             get opts() {
-               return this.result.opts
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, vU, {
+           kind: "setter",
+           name: "wheelYMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelYMoveScene" in UU,
+             set: (UU, pU) => {
+               UU.wheelYMoveScene = pU
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3129-L3130` → after: `L2197-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2197-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2197-L2207) · [Before (L3129-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3129-L3130)

```diff
-             get processor() {
-               return this.result.processor
+           },
+           metadata: XU
+         }, null, MU), (0, EU.h)(UU, null, AU, {
+           kind: "setter",
+           name: "wheelZMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "wheelZMoveScene" in UU,
+             set: (UU, pU) => {
+               UU.wheelZMoveScene = pU
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3132-L3138` → after: `L2209-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2209-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2209-L2255) · [Before (L3132-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3132-L3138)

```diff
-             get root() {
-               if (this._root) return this._root;
-               let mm, xm = Qm;
-               try {
-                 mm = xm(this._css, this._opts)
-               } catch (am) {
-                 this.error = am
+           },
+           metadata: XU
+         }, null, MU), XU && Object.defineProperty(UU, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: XU
+         })
+       })(), UU
+     })();
+     bU.FreeCameraMouseWheelInput = IU;
+     let ZU = (() => {
+       var UU;
+       let pU, aU, dU = [],
+         HU = [],
+         sU = [],
+ ... (31 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3140-L3144` → after: `L2257-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2257-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2257-L2266) · [Before (L3140-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3140-L3144)

```diff
-               if (this.error) throw this.error;
-               return this._root = mm, mm
-             }
-             get[Symbol.toStringTag]() {
-               return "NoWorkResult"
+             }), this._observer = this.camera.CpU()._inputManager._addCameraPointerObserver(this._pointerInput, qU.e.POINTERDOWN | qU.e.POINTERUP | qU.e.POINTERMOVE), this._onLostFocus) {
+             const UU = this.camera.KV().getInputElement();
+             UU && UU.addEventListener("blur", this._onLostFocus)
+           }
+         }
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.CpU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const UU = this.camera.KV().getInputElement();
+               UU && UU.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3147-L3164` → after: `L2270-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2270-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2270-L2288) · [Before (L3147-L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3147-L3164)

```diff
-           return bQ = Xm, Xm.default = Xm, bQ
-         }(),
-         xm = jQ(),
-         Qm = NQ(),
-         am = pQ();
-       class Xm {
-         constructor() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           this.version = "8.4.38", this.plugins = this.normalize(mm)
-         }
-         normalize(mm) {
-           let xm = [];
-           for (let Qm of mm)
-             if (!0 === Qm.postcss ? Qm = Qm() : Qm.postcss && (Qm = Qm.postcss), "object" === typeof Qm && Array.isArray(Qm.plugins)) xm = xm.concat(Qm.plugins);
-             else if ("object" === typeof Qm && Qm.postcssPlugin) xm.push(Qm);
-           else if ("function" === typeof Qm) xm.push(Qm);
- ... (2 more removed lines; see GitHub link above)
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const UU = this.camera,
+             pU = UU.movement.input,
+             aU = pU.getEntry("touch", "rotate"),
+             EU = pU.getEntry("touch", "translate"),
+             cU = UU._calculateHandednessMultiplier(),
+             dU = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (aU) {
+             const pU = aU.sensitivity ?? 1 / this.touchAngularSensibility;
+             UU.cameraRotation.y = this._offsetX * cU * pU, dU && (UU.cameraRotation.x = -this._offsetY * cU * pU)
+           }
+           if (!dU && EU) {
+             const pU = UU._computeLocalCameraSpeed(),
+ ... (3 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3176-L3247` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2339-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2339-L2340) · [Before (L3176-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3176-L3247)

```diff
-       return DQ = Xm, Xm.default = Xm, am.registerProcessor(Xm), Qm.registerProcessor(Xm), DQ
-     }
-     const zQ = ex(function() {
-       if (AQ) return JQ;
-       AQ = 1;
-       let mm = Jx(),
-         xm = rQ(),
-         Qm = jQ(),
-         am = UQ(),
-         Xm = qQ(),
-         Om = SQ(),
-         nm = function() {
-           if (tQ) return PQ;
-           tQ = 1;
-           let mm = rQ(),
-             xm = sQ(),
- ... (56 more removed lines; see GitHub link above)
+       addKeyboard() {
+         return this.add(new fU), this
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3249-L3328` → after: `L2342-L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2342-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2342-L2344) · [Before (L3249-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3249-L3328)

```diff
-       return Pm.plugin = function(mm, xm) {
-         let Qm, am = !1;
- 
-         function Om() {
-           console && console.warn && !am && (am = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.LANG && {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
- ... (64 more removed lines; see GitHub link above)
+       addMouse() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new lU(UU), this.add(this._mouseInput)), this
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3330-L3335` → after: `L2346-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2346-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2346-L2347) · [Before (L3330-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3330-L3335)

```diff
-       return null == xm || xm.stylesWithHoverClass.set(mm, am), am
-     }
- 
-     function RQ() {
-       return {
-         stylesWithHoverClass: new Map
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3337-L3381` → after: `L2349-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2349-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2349-L2536) · [Before (L3337-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3337-L3381)

```diff
-     }
-     const HQ = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       ma = new WeakSet;
- 
-     function xa(mm) {
-       if (mm.UNSAFE_allowUnprotectedRebuild) return;
-       const xm = mm.doc.defaultView;
-       if (xm && (!ma.has(mm.doc) || ! function(mm) {
-           if (!mm || "IFRAME" !== mm.tagName) return !1;
-           if (!("sandbox" in mm)) return !1;
-           const xm = Array.from(mm.sandbox);
-           return 1 === xm.length && "allow-same-origin" === xm[0]
-         }(xm.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function Qa(mm, xm, Qm, am) {
- ... (29 more removed lines; see GitHub link above)
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new IU, this.add(this._mouseWheelInput)), this
+       }
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       }
+       addTouch() {
+         return this.add(new ZU), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(xU = YU.prototype).addDeviceOrientation ?? (xU.addDeviceOrientation = (0, uU.f)("FreeCameraInputsManager", "addDeviceOrientation")), (zU = YU.prototype).addVirtualJoystick ?? (zU.addVirtualJoystick = (0, uU.f)("FreeCameraInputsManager", "addVirtualJoystick")), (BU = YU.prot … [truncated]
+     var NU = aU(44367),
+       LU = aU(44486);
+     let GU = (() => {
+ ... (172 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3384-L3385` → after: `L2619-L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2619-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2619-L2625) · [Before (L3384-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3384-L3385)

```diff
-             Xm || (mm += xm.length), xm = nm.substring(gm, mm), gm = mm
-           } else Qm && (xm = nm.substring(gm)); - 1 !== cm && (xm = xm.substring(cm)), am && (-1 !== cm || xm.endsWith("0p") && am.startsWith("x")) && (cm = am.indexOf("}"), -1 !== cm && (cm += 1, xm += am.substring(0, cm))), mm.textContent = xm
+           }
+           let aU = UU.getWorldMatrix();
+           UU.nonUniformScaling && (EU.m.Matrix[0].qUU(aU), aU = EU.m.Matrix[0], aU.setTranslationFromFloats(0, 0, 0), aU.invert(), aU.transposeToRef(EU.m.Matrix[1]), aU = EU.m.Matrix[1]), EU.t.TransformNormalToRef(pU, aU, pU)
+         };
+         if (UU && hU(this.pickedMesh, aU), this.ray) {
+           const pU = EU.m.dF[0].qUU(aU);
+           UU || hU(this.pickedMesh, pU), EU.t.Dot(pU, this.ray.direction) > 0 && aU.negateInPlace()
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3387` → after: `L2627-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2627-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2627-L2640) · [Before (L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3387)

```diff
-       }(mm, Qm, Om, nm) : (Om && (Qm = CQ(Qm, nm)), xm.appendChild(Xm.createTextNode(Qm)))
+         return aU.normalize(), aU
+       }
+       getTextureCoordinates() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU.k.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(UU)) return null;
+         const pU = this.pickedMesh.BpU();
+         if (!pU) return null;
+         const aU = this.pickedMesh.getVerticesData(UU);
+         if (!aU) return null;
+         let XU = EU.q.FromArray(aU, 2 * pU[3 * this.faceId]),
+           dU = EU.q.FromArray(aU, 2 * pU[3 * this.faceId + 1]),
+           HU = EU.q.FromArray(aU, 2 * pU[3 * this.faceId + 2]);
+         return XU = XU.scale(this.bu), dU = dU.scale(this.bv), HU = HU.scale(1 - this.bu - this.bv), new EU.q(XU.x + dU.x + HU.x, XU.y + dU.y + HU.y)
+       }
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3389-L3440` → after: `L2642-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2642-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2642-L2696) · [Before (L3389-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3389-L3440)

```diff
- 
-     function aa(mm, xm) {
-       var Qm;
-       const {
-         doc: am,
-         hackCss: Xm,
-         cache: Om
-       } = xm;
-       switch (mm.type) {
-         case Ym.Document:
-           return am.implementation.createDocument(null, "", null);
-         case Ym.DocumentType:
-           return am.implementation.createDocumentType(mm.name || "html", mm.publicId, mm.systemId);
-         case Ym.Element: {
-           const Xm = function(mm) {
-             let xm = LQ[mm.tagName] ? LQ[mm.tagName] : mm.tagName;
- ... (36 more removed lines; see GitHub link above)
+   },
+   44797: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU
+     });
+     let EU = !1
+   },
+   44714: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => AU
+     });
+     var EU = aU(44468),
+       cU = aU(44459),
+       XU = aU(44461);
+     class dU {
+       constructor(UU, pU, aU) {
+ ... (39 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3442-L3478` → after: `L2698-L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2698-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2698-L2762) · [Before (L3442-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3442-L3478)

```diff
-             if ("canvas" === Xm && "rr_dataURL" === xm) {
-               const mm = am.createElement("img");
-               mm.onload = () => {
-                 const xm = Om.getContext("2d");
-                 xm && xm.drawImage(mm, 0, 0, mm.width, mm.height)
-               }, mm.src = Qm.toString(), Om.RRNodeType && (Om.rr_dataURL = Qm.toString())
-             } else if ("img" === Xm && "rr_dataURL" === xm) {
-               const xm = Om;
-               xm.currentSrc.startsWith("data:") || (xm.setAttribute("rrweb-original-src", mm.attributes.src), xm.src = Qm.toString())
-             }
-             if ("rr_width" === xm) Om.style.setProperty("width", Qm.toString());
-             else if ("rr_height" === xm) Om.style.setProperty("height", Qm.toString());
-             else if ("rr_mediaCurrentTime" === xm && "number" === typeof Qm) Om.currentTime = Qm;
-             else if ("rr_mediaState" === xm) switch (Qm) {
-               case "played":
-                 Om.play().catch((mm => console.warn("media playback error", mm)));
- ... (21 more removed lines; see GitHub link above)
+             cU.t.TransformCoordinatesToRef(dU[EU], UU, HU), pU.minimizeInPlace(HU), aU.maximizeInPlace(HU)
+           }
+           aU.subtractToRef(pU, this.extendSizeWorld).scaleInPlace(.5), aU.addToRef(pU, this.centerWorld).scaleInPlace(.5)
+         }
+         cU.t.FromArrayToRef(UU.m, 0, EU[0]), cU.t.FromArrayToRef(UU.m, 4, EU[1]), cU.t.FromArrayToRef(UU.m, 8, EU[2]), this._worldMatrix = UU
+       }
+       isInFrustum(UU) {
+         return dU.IsInFrustum(this.vectorsWorld, UU)
+       }
+       isCompletelyInFrustum(UU) {
+         return dU.IsCompletelyInFrustum(this.vectorsWorld, UU)
+       }
+       intersectsPoint(UU) {
+         const pU = this.minimumWorld,
+           aU = this.maximumWorld,
+           EU = pU.x,
+ ... (49 more added lines; see GitHub link above)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3480-L3523` → after: `L2764-L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2764-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2764-L2772) · [Before (L3480-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3480-L3523)

```diff
-     }
- 
-     function Xa(mm, xm) {
-       const {
-         doc: Qm,
-         mirror: am,
-         skipChild: Xm = !1,
-         hackCss: Om = !0,
-         afterAppend: nm,
-         cache: gm
-       } = xm;
-       if (am.has(mm.id)) {
-         const xm = am.getNode(mm.id),
-           Qm = am.getMeta(xm);
-         if (Km = mm, (cm = Qm) && Km && cm.type === Km.type && (cm.type === Ym.Document ? cm.compatMode === Km.compatMode : cm.type === Ym.DocumentType ? cm.name === Km.name && cm.publicId === Km.publicId && cm.systemId === Km.systemId : cm.type === Ym.Comment || cm.type === Ym.T … [truncated]
-       }
- ... (28 more removed lines; see GitHub link above)
+       static IsInFrustum(UU, pU) {
+         for (let aU = 0; aU < 6; ++aU) {
+           let EU = !0;
+           const cU = pU[aU];
+           for (let pU = 0; pU < 8; ++pU)
+             if (cU.dotCoordinate(UU[pU]) >= 0) {
+               EU = !1;
+               break
+             } if (EU) return !1
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3525` → after: `L2774-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2774-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2774-L2775) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3525)

```diff
-       return ym
+         return !0
+       }
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3527-L3560` → after: `L2777-L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2777-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2777-L2835) · [Before (L3527-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3527-L3560)

```diff
- 
-     function Oa(mm, xm) {
-       xa(xm);
-       const {
-         doc: Qm,
-         onVisit: am,
-         hackCss: Xm = !0,
-         afterAppend: Om,
-         cache: nm,
-         mirror: gm = new Sm
-       } = xm, cm = Xa(mm, {
-         doc: Qm,
-         mirror: gm,
-         skipChild: !1,
-         hackCss: Xm,
-         afterAppend: Om,
- ... (18 more removed lines; see GitHub link above)
+     dU._TmpVector3 = (0, EU.c)(3, cU.t.Zero);
+     class HU {
+       constructor(UU, pU, aU) {
+         this.center = cU.t.Zero(), this.centerWorld = cU.t.Zero(), this.minimum = cU.t.Zero(), this.maximum = cU.t.Zero(), this.reConstruct(UU, pU, aU)
+       }
+       reConstruct(UU, pU, aU) {
+         this.minimum.qUU(UU), this.maximum.qUU(pU);
+         const EU = cU.t.Distance(UU, pU);
+         pU.addToRef(UU, this.center).scaleInPlace(.5), this.radius = .5 * EU, this._update(aU || cU.e.IdentityReadOnly)
+       }
+       scale(UU) {
+         const pU = HU._TmpVector3,
+           aU = this.maximum.subtractToRef(this.minimum, pU[0]),
+           EU = aU.length();
+         aU.normalizeFromLength(EU);
+         const cU = EU * UU,
+ ... (43 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3562-L3579` → after: `L2837-L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2837-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2837-L2854) · [Before (L3562-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3562-L3579)

```diff
-     var na = Object.defineProperty,
-       ga = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? na(mm, xm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qm
-       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
-       Ya = Object.defineProperty,
-       va = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? Ya(mm, xm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Qm
-       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm);
-     Date.now().toString();
-     let ca = class {
- ... (2 more removed lines; see GitHub link above)
+     HU._TmpVector3 = (0, EU.c)(3, cU.t.Zero);
+     const sU = {
+         min: 0,
+         max: 0
+       },
+       hU = {
+         min: 0,
+         max: 0
+       },
+       DU = (UU, pU, aU) => {
+         const EU = cU.t.Dot(pU.centerWorld, UU),
+           XU = Math.abs(cU.t.Dot(pU.directions[0], UU)) * pU.extendSize.x + Math.abs(cU.t.Dot(pU.directions[1], UU)) * pU.extendSize.y + Math.abs(cU.t.Dot(pU.directions[2], UU)) * pU.extendSize.z;
+         aU.min = EU - XU, aU.max = EU + XU
+       },
+       vU = (UU, pU, aU) => (DU(UU, pU, sU), DU(UU, aU, hU), !(sU.min > hU.max || hU.min > sU.max));
+     class AU {
+ ... (2 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3581-L3584` → after: `L2856-L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2856-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2856-L2857) · [Before (L3581-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3581-L3584)

```diff
-       getId(mm) {
-         var xm;
-         if (!mm) return -1;
-         return (null == (xm = this.getMeta(mm)) ? void 0 : xm.id) ?? -1
+       reConstruct(UU, pU, aU) {
+         this.boundingBox.reConstruct(UU, pU, aU), this.boundingSphere.reConstruct(UU, pU, aU)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3586-L3587` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2859-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2859-L2860) · [Before (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3586-L3587)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       get minimum() {
+         return this.boundingBox.minimum
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3589-L3590` → after: `L2862-L2863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2862-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2862-L2863) · [Before (L3589-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3589-L3590)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get maximum() {
+         return this.boundingBox.maximum
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3592-L3593` → after: `L2865-L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2865-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2865-L2866) · [Before (L3592-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3592-L3593)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       get isLocked() {
+         return this._isLocked
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3595-L3597` → after: `L2868-L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2868-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2868-L2869) · [Before (L3595-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3595-L3597)

```diff
-       removeNodeFromMap(mm) {
-         const xm = this.getId(mm);
-         this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       set isLocked(UU) {
+         this._isLocked = UU
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3599-L3600` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2871-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2871-L2872) · [Before (L3599-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3599-L3600)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       update(UU) {
+         this._isLocked || (this.boundingBox._update(UU), this.boundingSphere._update(UU))
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3602-L3603` → after: `L2874-L2877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2874-L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2874-L2877) · [Before (L3602-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3602-L3603)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       centerOn(UU, pU) {
+         const aU = AU._TmpVector3[0].qUU(UU).subtractInPlace(pU),
+           EU = AU._TmpVector3[1].qUU(UU).addInPlace(pU);
+         return this.boundingBox.reConstruct(aU, EU, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(aU, EU, this.boundingBox.getWorldMatrix()), this
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3605-L3607` → after: `L2879-L2882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2879-L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2879-L2882) · [Before (L3605-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3605-L3607)

```diff
-       add(mm, xm) {
-         const Qm = xm.id;
-         this.idNodeMap.set(Qm, mm), this.nodeMetaMap.set(mm, xm)
+       encapsulate(UU) {
+         const pU = cU.t.Minimize(this.minimum, UU),
+           aU = cU.t.Maximize(this.maximum, UU);
+         return this.reConstruct(pU, aU, this.boundingBox.getWorldMatrix()), this
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3609-L3615` → after: `L2884-L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2884-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2884-L2888) · [Before (L3609-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3609-L3615)

```diff
-       replace(mm, xm) {
-         const Qm = this.getNode(mm);
-         if (Qm) {
-           const mm = this.nodeMetaMap.get(Qm);
-           mm && this.nodeMetaMap.set(xm, mm)
-         }
-         this.idNodeMap.set(mm, xm)
+       encapsulateBoundingInfo(UU) {
+         const pU = cU.m.Matrix[0];
+         this.boundingBox.getWorldMatrix().invertToRef(pU);
+         const aU = cU.m.dF[0];
+         return cU.t.TransformCoordinatesToRef(UU.boundingBox.minimumWorld, pU, aU), this.encapsulate(aU), cU.t.TransformCoordinatesToRef(UU.boundingBox.maximumWorld, pU, aU), this.encapsulate(aU), this
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3617-L3618` → after: `L2890-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2890-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2890-L2918) · [Before (L3617-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3617-L3618)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       scale(UU) {
+         return this.boundingBox.scale(UU), this.boundingSphere.scale(UU), this
+       }
+       isInFrustum(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if ((2 === pU || 3 === pU) && this.boundingSphere.isCenterInFrustum(UU)) return !0;
+         if (!this.boundingSphere.isInFrustum(UU)) return !1;
+         return !(1 !== pU && 3 !== pU) || this.boundingBox.isInFrustum(UU)
+       }
+       get diagonalLength() {
+         const UU = this.boundingBox;
+         return UU.maximumWorld.subtractToRef(UU.minimumWorld, AU._TmpVector3[0]).length()
+       }
+       isCompletelyInFrustum(UU) {
+         return this.boundingBox.isCompletelyInFrustum(UU)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3647-L3649` → after: `L2921-L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2921-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2921-L2928) · [Before (L3647-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3647-L3649)

```diff
-     var ea, Fa = {
-       exports: {}
-     };
+     AU._TmpVector3 = (0, EU.c)(2, cU.t.Zero)
+   },
+   44436: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => XU
+     });
+     var EU = aU(44367);
+     let cU = !1;
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3652-L3682` → after: `L2931-L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2931-L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2931-L2947) · [Before (L3652-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3652-L3682)

```diff
-       if (ea) return Fa.exports;
-       ea = 1;
-       var mm = String,
-         xm = function() {
-           return {
-             isColorSupported: !1,
-             reset: mm,
-             bold: mm,
-             dim: mm,
-             italic: mm,
-             underline: mm,
-             inverse: mm,
-             hidden: mm,
-             strikethrough: mm,
-             black: mm,
-             red: mm,
- ... (15 more removed lines; see GitHub link above)
+       cU || (cU = !0, EU.b.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, EU.b.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, EU.b.prototype.createRenderPassId = function(UU) {
+         const pU = ++EU.b._RenderPassIdCounter;
+         return this._renderPassNames[pU] = UU ?? "NONAME", pU
+       }, EU.b.prototype.releaseRenderPassId = function(UU) {
+         this._renderPassNames[UU] = void 0;
+         for (let pU = 0; pU < this.scenes.length; ++pU) {
+           const aU = this.scenes[pU];
+           for (let pU = 0; pU < aU.meshes.length; ++pU) {
+             const EU = aU.meshes[pU];
+             if (EU._releaseRenderPassId(UU), EU.TpU)
+               for (let pU = 0; pU < EU.TpU.length; ++pU) {
+                 EU.TpU[pU]._removeDrawWrapper(UU)
+ ... (1 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3684-L3685` → after: `L2949-L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2949-L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2949-L2951) · [Before (L3684-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3684-L3685)

```diff
-         };
-       return Fa.exports = xm(), Fa.exports.createColors = xm, Fa.exports
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(UU)
+       })
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3687-L3693` → after: `L2953-L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2953-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2953-L2959) · [Before (L3687-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3687-L3693)

```diff
-     const Va = ya(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var Da, ua;
+   },
+   44444: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => XU
+     });
+     var EU = aU(44309);
+     let cU = !1;
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3696-L3714` → after: `L2962-L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2962-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2962-L2991) · [Before (L3696-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3696-L3714)

```diff
-       if (ua) return Da;
-       ua = 1;
-       let mm = ba(),
-         xm = Va;
-       class Qm extends Error {
-         constructor(mm, xm, am, Xm, Om, nm) {
-           super(mm), this.name = "CssSyntaxError", this.reason = mm, Om && (this.file = Om), Xm && (this.source = Xm), nm && (this.plugin = nm), "undefined" !== typeof xm && "undefined" !== typeof am && ("number" === typeof xm ? (this.line = xm, this.column = am) : (this.line = x … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Qm) {
-           if (!this.source) return "";
-           let am = this.source;
-           null == Qm && (Qm = mm.isColorSupported), xm && Qm && (am = xm(am));
-           let Xm, Om, nm = am.split(/\r?\n/),
- ... (3 more removed lines; see GitHub link above)
+       cU || (cU = !0, EU.ThinEngine.prototype.updateDynamicIndexBuffer = function(UU, pU) {
+         let aU;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(UU), aU = UU.is32Bits ? pU instanceof Uint32Array ? pU : new Uint32Array(pU) : pU instanceof Uint16Array ? pU : new Uint16Array(pU), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, aU, … [truncated]
+       }, EU.ThinEngine.prototype.updateDynamicVertexBuffer = function(UU, pU, aU, EU) {
+         this.bindArrayBuffer(UU), void 0 === aU && (aU = 0);
+         const cU = pU.byteLength || pU.length;
+         void 0 === EU || EU >= cU && 0 === aU ? pU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, aU, new Float32Array(pU)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, aU, pU) : pU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, aU, new Floa … [truncated]
+       })
+     }
+   },
+   44358: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => lU,
+       h: () => WU,
+       o: () => qU,
+       l: () => YU,
+ ... (14 more added lines; see GitHub link above)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3716-L3735` → after: `L2993-L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L2993-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L2993-L3006) · [Before (L3716-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3716-L3735)

```diff
-             let {
-               bold: xm,
-               gray: Qm,
-               red: am
-             } = mm.createColors(!0);
-             Xm = mm => xm(am(mm)), Om = mm => Qm(mm)
-           } else Xm = Om = mm => mm;
-           return nm.slice(gm, Ym).map(((mm, xm) => {
-             let Qm = gm + 1 + xm,
-               am = " " + (" " + Qm).slice(-cm) + " | ";
-             if (Qm === this.line) {
-               let xm = Om(am.replace(/\d/g, " ")) + mm.slice(0, this.column - 1).replace(/[^\t]/g, " ");
-               return Xm(">") + Om(am) + mm + "\n " + xm + Xm("^")
-             }
-             return " " + Om(am) + mm
-           })).join("\n")
- ... (4 more removed lines; see GitHub link above)
+             cU.lineProcessor && (aU = cU.lineProcessor(aU, pU.isFragment, pU.processingContext));
+             const EU = pU.processor?.attributeKeywordName ?? "attribute",
+               XU = pU.isFragment && pU.processor?.varyingFragmentKeywordName ? pU.processor?.varyingFragmentKeywordName : !pU.isFragment && pU.processor?.varyingVertexKeywordName ? pU.processor?.varyingVertexKeywordName : "varying";
+             if (!pU.isFragment && cU.attributeProcessor && this.line.startsWith(EU)) aU = cU.attributeProcessor(this.line, UU, pU.processingContext);
+             else if (cU.varyingProcessor && (cU.varyingCheck?.(this.line, pU.isFragment) || !cU.varyingCheck && this.line.startsWith(XU))) aU = cU.varyingProcessor(this.line, pU.isFragment, UU, pU.processingContext);
+             else if (cU.uniformProcessor && cU.uniformRegexp && cU.uniformRegexp.test(this.line)) pU.lookForClosingBracketForUniformBuffer || (aU = cU.uniformProcessor(this.line, pU.isFragment, UU, pU.processingContext));
+             else if (cU.uniformBufferProcessor && cU.uniformBufferRegexp && cU.uniformBufferRegexp.test(this.line)) pU.lookForClosingBracketForUniformBuffer || (aU = cU.uniformBufferProcessor(this.line, pU.isFragment, pU.processingContext), pU.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (cU.textureProcessor && cU.textureRegexp && cU.textureRegexp.test(this.line)) aU = cU.textureProcessor(this.line, pU.isFragment, UU, pU.processingContext);
+             else if ((cU.uniformProcessor || cU.uniformBufferProcessor) && this.line.startsWith("uniform") && !pU.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? cU.uniformProcessor && (aU = cU.uniformProcessor(this.line, pU.isFragment, UU, pU.processingContext)) : cU.uniformBufferProcessor && (aU = cU.uniformBufferProcessor(this.line, pU.isFragment,  … [truncated]
+             }
+             pU.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (pU.lookForClosingBracketForUniformBuffer = !1, cU.endOfUniformBufferProcessor && (aU = cU.endOfUniformBufferProcessor(this.line, pU.isFragment, pU.processingContext)))
+           }
+           EU += aU + "\n"
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3740-L3800` → after: `L3012-L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3012-L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3012-L3028) · [Before (L3740-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3740-L3800)

```diff
-     var ta, Ja, Aa, Za, ka, oa, Sa, Ta, ra, da, sa, Ga, fa, ha, Ua, Na, wa, Ia, Ea, Ba, pa, la, Ma, ia, Wa, ja, qa, za, La, Ca, Ra, Ha, mX, xX, QX, aX, XX, OX, nX, gX, YX, vX, cX, KX, yX, eX, FX, bX, VX, DX, uX, PX, tX, JX = {};
- 
-     function AX() {
-       return ta || (ta = 1, JX.isClean = Symbol("isClean"), JX.my = Symbol("my")), JX
-     }
- 
-     function ZX() {
-       if (Aa) return Ja;
-       Aa = 1;
-       const mm = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
- ... (45 more removed lines; see GitHub link above)
+     class cU {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(UU) {
+         this._lines.length = 0;
+         for (const pU of UU) {
+           if (!pU || "\r" === pU) continue;
+           if ("#" === pU[0]) {
+             this._lines.push(pU);
+ ... (1 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3802-L3832` → after: `L3030-L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3030-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3030-L3034) · [Before (L3802-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3802-L3832)

```diff
-         }
-         comment(mm) {
-           let xm = this.raw(mm, "left", "commentLeft"),
-             Qm = this.raw(mm, "right", "commentRight");
-           this.builder("/*" + xm + mm.text + Qm + "*/", mm)
-         }
-         decl(mm, xm) {
-           let Qm = this.raw(mm, "between", "colon"),
-             am = mm.prop + Qm + this.rawValue(mm, "value");
-           mm.important && (am += mm.raws.important || " !important"), xm && (am += ";"), this.builder(am, mm)
-         }
-         document(mm) {
-           this.body(mm)
-         }
-         raw(xm, Qm, am) {
-           let Xm;
- ... (15 more removed lines; see GitHub link above)
+           const UU = pU.trim();
+           if (!UU) continue;
+           if (UU.startsWith("//")) {
+             this._lines.push(pU);
+             continue
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3834-L3886` → after: `L3036-L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3036-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3036-L3043) · [Before (L3834-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3834-L3886)

```diff
-           var gm;
-           return "undefined" === typeof Xm && (Xm = mm[am]), nm.rawCache[am] = Xm, Xm
-         }
-         rawBeforeClose(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return xm = mm.raws.after, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
-           })), xm && (xm = xm.replace(/\S/g, "")), xm
-         }
-         rawBeforeComment(mm, xm) {
-           let Qm;
-           return mm.walkComments((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeDecl") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
-         }
-         rawBeforeDecl(mm, xm) {
- ... (37 more removed lines; see GitHub link above)
+           const aU = UU.indexOf(";");
+           if (-1 === aU) this._lines.push(UU);
+           else if (aU === UU.length - 1) UU.length > 1 && this._lines.push(UU);
+           else {
+             const UU = pU.split(";");
+             for (let pU = 0; pU < UU.length; pU++) {
+               let aU = UU[pU];
+               aU && (aU = aU.trim(), aU && this._lines.push(aU + (pU !== UU.length - 1 ? ";" : "")))
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3888-L3905` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3045) · [Before (L3888-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3888-L3905)

```diff
-           })), xm
-         }
-         rawSemicolon(mm) {
-           let xm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (xm = mm.raws.semicolon, "undefined" !== typeof xm)) return !1
-           })), xm
-         }
-         rawValue(mm, xm) {
-           let Qm = mm[xm],
-             am = mm.raws[xm];
-           return am && am.value === Qm ? am.raw : Qm
-         }
-         root(mm) {
-           this.body(mm), mm.raws.after && this.builder(mm.raws.after)
-         }
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3907-L3909` → after: `L3047-L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3047-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3047-L3053) · [Before (L3907-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3907-L3909)

```diff
-         stringify(mm, xm) {
-           if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
-           this[mm.type](mm, xm)
+       }
+     }
+     class XU extends EU {
+       process(UU, pU, aU) {
+         for (let EU = 0; EU < this.children.length; EU++) {
+           const cU = this.children[EU];
+           if (cU.isValid(UU)) return cU.process(UU, pU, aU)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3914-L3921` → after: `L3058-L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3058-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3058-L3060) · [Before (L3914-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3914-L3921)

```diff
- 
-     function kX() {
-       if (ka) return Za;
-       ka = 1;
-       let mm = ZX();
- 
-       function xm(xm, Qm) {
-         new mm(Qm).stringify(xm)
+     class dU extends EU {
+       isValid(UU) {
+         return this.testExpression.isTrue(UU)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3925-L3943` → after: `L3063-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3063-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3063-L3065) · [Before (L3925-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3925-L3943)

```diff
- 
-     function oX() {
-       if (Sa) return oa;
-       Sa = 1;
-       let {
-         isClean: mm,
-         my: xm
-       } = AX(), Qm = Pa(), am = ZX(), Xm = kX();
- 
-       function Om(mm, xm) {
-         let Qm = new mm.constructor;
-         for (let am in mm) {
-           if (!Object.prototype.hasOwnProperty.call(mm, am)) continue;
-           if ("proxyCache" === am) continue;
-           let Xm = mm[am],
-             nm = typeof Xm;
- ... (3 more removed lines; see GitHub link above)
+     class HU {
+       isTrue(UU) {
+         return !0
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L3945-L4142` → after: `L3067-L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3067-L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3067-L3172) · [Before (L3945-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L3945-L4142)

```diff
-       class nm {
-         constructor() {
-           let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[mm] = !1, this[xm] = !0;
-           for (let mm in Qm)
-             if ("nodes" === mm) {
-               this.nodes = [];
-               for (let xm of Qm[mm]) "function" === typeof xm.clone ? this.append(xm.clone()) : this.append(xm)
-             } else this[mm] = Qm[mm]
-         }
-         addToError(mm) {
-           if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
-             let xm = this.source;
-             mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${xm.input.from}:${xm.start.line}:${xm.start.column}$&`)
-           }
-           return mm
- ... (182 more removed lines; see GitHub link above)
+       static postfixToInfix(UU) {
+         const pU = [];
+         for (const aU of UU)
+           if (void 0 === HU._OperatorPriority[aU]) pU.push(aU);
+           else {
+             const UU = pU[pU.length - 1],
+               EU = pU[pU.length - 2];
+             pU.length -= 2, pU.push(`(${EU}${aU}${UU})`)
+           } return pU[pU.length - 1]
+       }
+       static infixToPostfix(UU) {
+         const pU = HU._InfixToPostfixCache.get(UU);
+         if (pU) return pU.accessTime = Date.now(), pU.result;
+         if (!UU.includes("&&") && !UU.includes("||") && !UU.includes(")") && !UU.includes("(")) return [UU];
+         const aU = [];
+         let EU = -1;
+ ... (90 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4148-L4161` → after: `L3188-L3203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3188-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3188-L3203) · [Before (L4148-L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4148-L4161)

```diff
-     function SX() {
-       if (ra) return Ta;
-       ra = 1;
-       let mm = oX();
-       class xm extends mm {
-         constructor(mm) {
-           mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
-             ...mm,
-             value: String(mm.value)
-           }), super(mm), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+     function WU(UU) {
+       UU.processor && UU.processor.initializeShaders && UU.processor.initializeShaders(UU.processingContext)
+     }
+ 
+     function qU(UU, pU, aU, EU) {
+       pU.processor?.preProcessShaderCode && (UU = pU.processor.preProcessShaderCode(UU, pU.isFragment)), YU(UU, pU, (UU => {
+         pU.processCodeAfterIncludes && (UU = pU.processCodeAfterIncludes(pU.isFragment ? "fragment" : "vertex", UU, pU.defines));
+         const cU = uU(UU, pU, EU);
+         aU(cU, UU)
+       }))
+     }
+ 
+     function lU(UU, pU, aU) {
+       return aU.processor && aU.processor.finalizeShaders ? aU.processor.finalizeShaders(UU, pU, aU.processingContext) : {
+         vertexCode: UU,
+         fragmentCode: pU
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4166-L4185` → after: `L3207-L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3207-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3207-L3210) · [Before (L4166-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4166-L4185)

```diff
-     function TX() {
-       if (sa) return da;
-       sa = 1;
-       return da = {
-         nanoid: function() {
-           let mm = "",
-             xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; xm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return mm
-         },
-         customAlphabet: function(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let Qm = "",
-               am = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm;
-             for (; am--;) Qm += mm[Math.random() * mm.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function RU(UU, pU) {
+       if (pU.processor?.noPrecision) return UU;
+       const aU = pU.shouldUseHighPrecisionShader;
+       return -1 === UU.indexOf("precision highp float") ? UU = aU ? "precision highp float;\n" + UU : "precision mediump float;\n" + UU : aU || (UU = UU.replace("precision highp float", "precision mediump float")), UU
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4188-L4230` → after: `L3213-L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3213-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3213-L3258) · [Before (L4188-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4188-L4230)

```diff
-     function rX() {
-       if (fa) return Ga;
-       fa = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = Va, {
-         existsSync: Qm,
-         readFileSync: am
-       } = Va, {
-         dirname: Xm,
-         join: Om
-       } = Va;
-       class nm {
-         constructor(mm, xm) {
-           if (!1 === xm.map) return;
- ... (27 more removed lines; see GitHub link above)
+     function FU(UU) {
+       const pU = /defined\((.+)\)/.exec(UU);
+       if (pU && pU.length) return new sU(pU[1].trim(), "!" === UU[0]);
+       const aU = ["==", "!=", ">=", "<=", "<", ">"];
+       let EU = "",
+         cU = 0;
+       for (EU of aU)
+         if (cU = UU.indexOf(EU), cU > -1) break;
+       if (-1 === cU) return new sU(UU);
+       const XU = UU.substring(0, cU).trim(),
+         dU = UU.substring(cU + EU.length).trim();
+       return new vU(XU, EU, dU)
+     }
+ 
+     function PU(UU) {
+       UU = UU.replace(MU, "defined[$1]");
+ ... (30 more added lines; see GitHub link above)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4232-L4233` → after: `L3260-L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3260-L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3260-L3262) · [Before (L4232-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4232-L4233)

```diff
-         loadFile(mm) {
-           if (this.root = Xm(mm), Qm(mm)) return this.mapFile = mm, am(mm, "utf-8").toString().trim()
+         if ("#elif" === dU) {
+           const UU = IU(XU, 5);
+           pU.children.push(UU), aU = UU
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4235-L4249` → after: `L3264-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3264-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3264-L3298) · [Before (L4235-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4235-L4249)

```diff
-         loadMap(Qm, am) {
-           if (!1 === am) return !1;
-           if (am) {
-             if ("string" === typeof am) return am;
-             if ("function" !== typeof am) {
-               if (am instanceof mm) return xm.fromSourceMap(am).toString();
-               if (am instanceof xm) return am.toString();
-               if (this.isMap(am)) return JSON.stringify(am);
-               throw new Error("Unsupported previous source map format: " + am.toString())
-             } {
-               let mm = am(Qm);
-               if (mm) {
-                 let xm = this.loadFile(mm);
-                 if (!xm) throw new Error("Unable to load previous source map: " + mm.toString());
-                 return xm
+       }
+     }
+ 
+     function xU(UU, pU, aU) {
+       for (; UU.canRead;) {
+         UU.lineIndex++;
+         const cU = UU.currentLine;
+         if (cU.indexOf("#") >= 0) {
+           const EU = fU.exec(cU);
+           if (EU && EU.length) {
+             switch (EU[0]) {
+               case "#ifdef": {
+                 const EU = new XU;
+                 pU.children.push(EU);
+                 const dU = IU(cU, 6);
+                 EU.children.push(dU), ZU(UU, EU, dU, aU);
+ ... (19 more added lines; see GitHub link above)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4252-L4257` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3301) · [Before (L4252-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4252-L4257)

```diff
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
-             if (this.annotation) {
-               let mm = this.annotation;
-               return Qm && (mm = Om(Xm(Qm), mm)), this.loadFile(mm)
-             }
+             continue
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4260-L4264` → after: `L3304-L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3304-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3304-L3307) · [Before (L4260-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4260-L4264)

```diff
-         startWith(mm, xm) {
-           return !!mm && mm.substr(0, xm.length) === xm
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         const dU = new EU;
+         if (dU.line = cU, pU.children.push(dU), "#" === cU[0] && "d" === cU[1]) {
+           const UU = cU.replace(";", "").split(" ");
+           dU.additionalDefineKey = UU[1], 3 === UU.length && (dU.additionalDefineValue = UU[2])
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4267` → after: `L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3310) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4267)

```diff
-       return Ga = nm, nm.default = nm, Ga
+       return !1
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4270-L4294` → after: `L3313-L3361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3313-L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3313-L3361) · [Before (L4270-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4270-L4294)

```diff
-     function dX() {
-       if (Ua) return ha;
-       Ua = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = Va, {
-         fileURLToPath: Qm,
-         pathToFileURL: am
-       } = Va, {
-         isAbsolute: Xm,
-         resolve: Om
-       } = Va, {
-         nanoid: nm
-       } = TX(), gm = Va, Ym = Pa(), cm = rX(), Km = Symbol("fromOffsetCache"), ym = Boolean(mm && xm), em = Boolean(Om && Xm);
-       class Fm {
- ... (9 more removed lines; see GitHub link above)
+     function zU(UU, pU, aU, XU) {
+       const dU = new EU,
+         HU = new cU;
+       return HU.lineIndex = -1, HU.lines = UU.split("\n"), xU(HU, dU, XU), dU.process(pU, aU, XU)
+     }
+ 
+     function BU(UU, pU) {
+       const aU = UU.defines,
+         EU = {};
+       for (const cU of aU) {
+         const UU = cU.replace("#define", "").replace(";", "").trim().split(" ");
+         EU[UU[0]] = UU.length > 1 ? UU[1] : ""
+       }
+       return 0 === UU.processor?.shaderLanguage && (EU.GL_ES = "true"), EU.__VERSION__ = UU.version, EU[UU.platformName] = "true", (0, nU.j)(EU, pU?.isNDCHalfZRange, pU?.useReverseDepthBuffer, pU?.useExactSrgbConversions), EU
+     }
+ 
+ ... (33 more added lines; see GitHub link above)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4297-L4360` → after: `L3364-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3364-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3364-L3373) · [Before (L4297-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4297-L4360)

```diff
-           this.file || (this.id = "<input css " + nm(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(mm, xm, Qm) {
-           let Xm, Om, nm, gm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (xm && "object" === typeof xm) {
-             let mm = xm,
-               am = Qm;
-             if ("number" === typeof mm.offset) {
-               let am = this.fromOffset(mm.offset);
-               xm = am.line, Qm = am.col
-             } else xm = mm.line, Qm = mm.column;
-             if ("number" === typeof am.offset) {
-               let mm = this.fromOffset(am.offset);
-               Om = mm.line, nm = mm.col
-             } else Om = am.line, nm = am.column
-           } else if (!Qm) {
- ... (48 more removed lines; see GitHub link above)
+           if (HU[4]) {
+             const UU = HU[5];
+             if (-1 !== UU.indexOf("..")) {
+               const EU = UU.split(".."),
+                 cU = parseInt(EU[0]);
+               let XU = parseInt(EU[1]),
+                 dU = aU.slice(0);
+               aU = "", isNaN(XU) && (XU = pU.indexParameters[EU[1]]);
+               for (let UU = cU; UU < XU; UU++) pU.supportsUniformBuffers || (dU = dU.replace(CU, ((UU, pU) => pU + "{X}"))), aU += dU.replace(rU, UU.toString()) + "\n"
+             } else pU.supportsUniformBuffers || (aU = aU.replace(CU, ((UU, pU) => pU + "{X}"))), aU = aU.replace(rU, UU)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4362-L4391` → after: `L3375-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3375-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3375-L3379) · [Before (L4362-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4362-L4391)

```diff
-           return {
-             col: mm - Qm[am] + 1,
-             line: am + 1
-           }
-         }
-         mapResolve(mm) {
-           return /^\w+:\/\//.test(mm) ? mm : Om(this.map.consumer().sourceRoot || this.map.root || ".", mm)
-         }
-         origin(mm, xm, Om, nm) {
-           if (!this.map) return !1;
-           let gm, Ym, cm = this.map.consumer(),
-             Km = cm.originalPositionFor({
-               column: xm,
-               line: mm
-             });
-           if (!Km.source) return !1;
- ... (14 more removed lines; see GitHub link above)
+           const EU = [];
+           for (const UU of cU) {
+             const pU = UU.split(HU[0]);
+             for (let UU = 0; UU < pU.length - 1; UU++) EU.push(pU[UU]), EU.push(aU);
+             EU.push(pU[pU.length - 1])
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4393-L4404` → after: `L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3381) · [Before (L4393-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4393-L4404)

```diff
-           let em = cm.sourceContentFor(Km.source);
-           return em && (ym.source = em), ym
-         }
-         toJSON() {
-           let mm = {};
-           for (let xm of ["hasBOM", "css", "file", "id"]) null != this[xm] && (mm[xm] = this[xm]);
-           return this.map && (mm.map = {
-             ...this.map
-           }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
-         }
-         get from() {
-           return this.file || this.id
+           cU = EU, XU = XU || aU.indexOf("#include<") >= 0 || aU.indexOf("#include <") >= 0
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4407` → after: `L3384-L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3384-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3384-L3386) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4407)

```diff
-       return ha = Fm, Fm.default = Fm, gm && gm.registerInput && gm.registerInput(Fm), ha
+       TU.length = 0;
+       const dU = cU.join("");
+       XU ? YU(dU.toString(), pU, aU) : aU(dU)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4409-L4587` → after: `L3388-L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3388-L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3388-L3390) · [Before (L4409-L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4409-L4587)

```diff
- 
-     function sX() {
-       if (wa) return Na;
-       wa = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: xm
-       } = Va, {
-         dirname: Qm,
-         relative: am,
-         resolve: Xm,
-         sep: Om
-       } = Va, {
-         pathToFileURL: nm
-       } = Va, gm = dX(), Ym = Boolean(mm && xm), cm = Boolean(Qm && Xm && am && Om);
-       return Na = class {
- ... (163 more removed lines; see GitHub link above)
+     const NU = {
+       loadFile: (UU, pU, aU, EU, cU, XU) => {
+         throw (0, AU.g)("FileTools")
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4590-L4598` → after: `L3393-L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3393-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3393-L3400) · [Before (L4590-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4590-L4598)

```diff
- 
-     function GX() {
-       if (Ea) return Ia;
-       Ea = 1;
-       let mm = oX();
-       class xm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "comment"
-         }
+   },
+   44411: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU
+     });
+     class EU {
+       get underlyingResource() {
+         return this._webGLTexture
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4600-L4615` → after: `L3402-L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3402-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3402-L3406) · [Before (L4600-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4600-L4615)

```diff
-       return Ia = xm, xm.default = xm, Ia
-     }
- 
-     function fX() {
-       if (pa) return Ba;
-       pa = 1;
-       let mm, xm, Qm, am, {
-           isClean: Xm,
-           my: Om
-         } = AX(),
-         nm = SX(),
-         gm = GX(),
-         Ym = oX();
- 
-       function cm(mm) {
-         return mm.map((mm => (mm.nodes && (mm.nodes = cm(mm.nodes)), delete mm.source, mm)))
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           pU = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = pU, !UU && (UU = pU.createTexture(), !UU)) throw new Error("Unable to create webGL texture");
+         this.set(UU)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4617-L4620` → after: `L3408-L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3408-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3408-L3410) · [Before (L4617-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4617-L4620)

```diff
- 
-       function Km(mm) {
-         if (mm[Xm] = !1, mm.proxyOf.nodes)
-           for (let xm of mm.proxyOf.nodes) Km(xm)
+       setUsage() {}
+       set(UU) {
+         this._webGLTexture = UU
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4622-L4780` → after: `L3412-L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3412-L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3412-L3421) · [Before (L4622-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4622-L4780)

```diff
-       class ym extends Ym {
-         append() {
-           for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-           for (let am of xm) {
-             let mm = this.normalize(am, this.last);
-             for (let xm of mm) this.proxyOf.nodes.push(xm)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(mm) {
-           if (super.cleanRaws(mm), this.nodes)
-             for (let xm of this.nodes) xm.cleanRaws(mm)
-         }
-         each(mm) {
-           if (!this.proxyOf.nodes) return;
-           let xm, Qm, am = this.getIterator();
- ... (143 more removed lines; see GitHub link above)
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
+       }
+       addMSAARenderBuffer(UU) {
+         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(UU)
+       }
+       releaseMSAARenderBuffers() {
+         if (this._MSAARenderBuffers) {
+           for (const UU of this._MSAARenderBuffers) this._context.deleteRenderbuffer(UU);
+           this._MSAARenderBuffers = null
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4783-L4795` → after: `L3424-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3424-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3424-L3430) · [Before (L4783-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4783-L4795)

```diff
-       return ym.registerParse = xm => {
-         mm = xm
-       }, ym.registerRule = mm => {
-         xm = mm
-       }, ym.registerAtRule = mm => {
-         Qm = mm
-       }, ym.registerRoot = mm => {
-         am = mm
-       }, Ba = ym, ym.default = ym, ym.rebuild = mm => {
-         "atrule" === mm.type ? Object.setPrototypeOf(mm, Qm.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, xm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, nm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, gm.prototype) : "root" === mm.t … [truncated]
-           ym.rebuild(mm)
-         }))
-       }, Ba
+       getMSAARenderBuffer() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[UU] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       }
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4798-L4818` → after: `L3444-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3444-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3444-L3445) · [Before (L4798-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4798-L4818)

```diff
-     function hX() {
-       if (Ma) return la;
-       Ma = 1;
-       let mm, xm, Qm = fX();
-       class am extends Qm {
-         constructor(mm) {
-           super({
-             type: "document",
-             ...mm
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new mm(new xm, this, Qm).stringify()
-         }
-       }
- ... (5 more removed lines; see GitHub link above)
+     function XU(UU, pU) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (pU ? pU + "\n" : "") + UU
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4821-L4827` → after: `L3448-L3451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3448-L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3448-L3451) · [Before (L4821-L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4821-L4827)

```diff
-     function UX() {
-       if (Wa) return ia;
-       Wa = 1;
-       let mm = {};
-       return ia = function(xm) {
-         mm[xm] || (mm[xm] = !0, "undefined" !== typeof console && console.warn && console.warn(xm))
-       }
+     function dU(UU, pU, aU, XU, dU, HU, sU) {
+       const hU = sU || cU.loadFile;
+       if (!hU) throw (0, EU.g)("FileTools");
+       return hU(UU, pU, aU, XU, dU, HU)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4830-L4848` → after: `L3454-L3458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3454-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3454-L3458) · [Before (L4830-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4830-L4848)

```diff
-     function NX() {
-       if (qa) return ja;
-       qa = 1;
-       class mm {
-         constructor(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = mm, xm.node && xm.node.source) {
-             let mm = xm.node.rangeBy(xm);
-             this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
-           }
-           for (let Qm in xm) this[Qm] = xm[Qm]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (3 more removed lines; see GitHub link above)
+     function HU(UU, pU, aU, EU) {
+       if (UU) return pU ? UU.IS_NDC_HALF_ZRANGE = "" : delete UU.IS_NDC_HALF_ZRANGE, aU ? UU.USE_REVERSE_DEPTHBUFFER = "" : delete UU.USE_REVERSE_DEPTHBUFFER, void(EU ? UU.USE_EXACT_SRGB_CONVERSIONS = "" : delete UU.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let UU = "";
+         return pU && (UU += "#define IS_NDC_HALF_ZRANGE"), aU && (UU && (UU += "\n"), UU += "#define USE_REVERSE_DEPTHBUFFER"), EU && (UU && (UU += "\n"), UU += "#define USE_EXACT_SRGB_CONVERSIONS"), UU
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4853-L4875` → after: `L3462-L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3462-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3462-L3578) · [Before (L4853-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4853-L4875)

```diff
-     function wX() {
-       if (La) return za;
-       La = 1;
-       let mm = NX();
-       class xm {
-         constructor(mm, xm, Qm) {
-           this.processor = mm, this.messages = [], this.root = xm, this.opts = Qm, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(xm) {
-           let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Qm.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Qm.plugin = this.lastPlugin.postcssPlugin);
-           let am = new mm(xm, Qm);
-           return this.messages.push(am), am
- ... (7 more removed lines; see GitHub link above)
+     function sU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         EU = arguments.length > 3 ? arguments[3] : void 0;
+       switch (UU) {
+         case 3: {
+           const UU = new Int8Array(pU);
+           return EU && UU.set(new Int8Array(EU)), UU
+         }
+         case 0: {
+           const UU = new Uint8Array(pU);
+           return EU && UU.set(new Uint8Array(EU)), UU
+         }
+         case 4: {
+           const UU = "number" !== typeof pU ? new Int16Array(pU) : new Int16Array(aU ? pU / 2 : pU);
+           return EU && UU.set(new Int16Array(EU)), UU
+         }
+ ... (101 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4879-L4893` → after: `L3581-L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3581-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3581-L3667) · [Before (L4879-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4879-L4893)

```diff
- 
-     function IX() {
-       if (mX) return Ha;
-       mX = 1;
-       let mm = fX();
-       class xm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
+     class DU {
+       get isDirty() {
+         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
+       }
+       get func() {
+         return this._func
+       }
+       set func(UU) {
+         this._func !== UU && (this._func = UU, this._isStencilFuncDirty = !0)
+       }
+       get backFunc() {
+         return this._func
+       }
+       set backFunc(UU) {
+         this._backFunc !== UU && (this._backFunc = UU, this._isStencilFuncDirty = !0)
+       }
+ ... (71 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4897-L4921` → after: `L3670-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3670-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3670-L3747) · [Before (L4897-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4897-L4921)

```diff
- 
-     function EX() {
-       if (QX) return xX;
-       QX = 1;
-       let mm, xm, Qm = fX();
-       class am extends Qm {
-         constructor(mm) {
-           super(mm), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(mm, xm, Qm) {
-           let am = super.normalize(mm);
-           if (xm)
-             if ("prepend" === Qm) this.nodes.length > 1 ? xm.raws.before = this.nodes[1].raws.before : delete xm.raws.before;
-             else if (this.first !== xm)
-             for (let Xm of am) Xm.raws.before = xm.raws.before;
-           return am
- ... (9 more removed lines; see GitHub link above)
+     class vU {
+       constructor() {
+         this.reset()
+       }
+       reset() {
+         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = vU.ALWAYS, this.opStencilFail = vU.KEEP, this.opDepthFail = vU.KEEP, this.opStencilDepthPass = vU.REPLACE, this.backFunc = vU.ALWAYS, this.backOpStencilFail = vU.KEEP, this.backOpDepthF … [truncated]
+       }
+       get stencilFunc() {
+         return this.func
+       }
+       set stencilFunc(UU) {
+         this.func = UU
+       }
+       get stencilBackFunc() {
+         return this.backFunc
+       }
+ ... (62 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4930-L4948` → after: `L3757-L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3757-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3757-L3770) · [Before (L4930-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4930-L4948)

```diff
-     function BX() {
-       if (XX) return aX;
-       XX = 1;
-       let mm = {
-         comma: xm => mm.split(xm, [","], !0),
-         space: xm => mm.split(xm, [" ", "\n", "\t"]),
-         split(mm, xm, Qm) {
-           let am = [],
-             Xm = "",
-             Om = !1,
-             nm = 0,
-             gm = !1,
-             Ym = "",
-             cm = !1;
-           for (let Km of mm) cm ? cm = !1 : "\\" === Km ? cm = !0 : gm ? Km === Ym && (gm = !1) : '"' === Km || "'" === Km ? (gm = !0, Ym = Km) : "(" === Km ? nm += 1 : ")" === Km ? nm > 0 && (nm -= 1) : 0 === nm && xm.includes(Km) && (Om = !0), Om ? ("" !== Xm && am.push(Xm.trim … [truncated]
-           return (Qm || "" !== Xm) && am.push(Xm.trim()), am
- ... (3 more removed lines; see GitHub link above)
+     function bU(UU, pU) {
+       if (pU) {
+         const {
+           requestAnimationFrame: aU
+         } = pU;
+         if ("function" === typeof aU) return aU(UU)
+       }
+       if ((0, KU.m)()) {
+         const {
+           requestAnimationFrame: aU
+         } = pU || window;
+         if ("function" === typeof aU) return aU(UU)
+       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(UU);
+       return setTimeout(UU, 16)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4950-L4958` → after: `L3772-L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3772-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3772-L3819) · [Before (L4950-L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4950-L4958)

```diff
- 
-     function pX() {
-       if (nX) return OX;
-       nX = 1;
-       let mm = fX(),
-         xm = BX();
-       class Qm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "rule", this.nodes || (this.nodes = [])
+     class CU {
+       get frameId() {
+         return this._frameId
+       }
+       get isWebGPU() {
+         return this._isWebGPU
+       }
+       _getShaderProcessor(UU) {
+         return this._shaderProcessor
+       }
+       _resetAlphaMode() {
+         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
+       }
+       get shaderPlatformName() {
+         return this._shaderPlatformName
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4960-L4961` → after: `L3821-L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3821-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3821-L3833) · [Before (L4960-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4960-L4961)

```diff
-         get selectors() {
-           return xm.comma(this.selector)
+       }
+       _rebuildInternalTextures() {
+         const UU = this._internalTexturesCache.slice();
+         for (const pU of UU) pU._rebuild()
+       }
+       _rebuildRenderTargetWrappers() {
+         const UU = this._renderTargetWrapperCache.slice();
+         for (const pU of UU) pU.textures?.some((UU => 15 === UU.source)) || pU._rebuild()
+       }
+       _rebuildEffects() {
+         for (const UU in this._compiledEffects) {
+           const pU = this._compiledEffects[UU];
+           pU._pipelineContext = null, pU._prepareEffect()
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4963-L4966` → after: `L3835-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3835-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3835-L3880) · [Before (L4963-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4963-L4966)

```diff
-         set selectors(mm) {
-           let xm = this.selector ? this.selector.match(/,\s*/) : null,
-             Qm = xm ? xm[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = mm.join(Qm)
+         cU.c.ResetCache()
+       }
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
+       }
+       _flagContextRestored() {
+         dU.b.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
+       }
+       _restoreEngineAfterContextLost(UU) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const pU = this._depthCullingState.depthTest,
+             aU = this._depthCullingState.depthFunc,
+             EU = this._depthCullingState.depthMask,
+             cU = this._stencilState.stencilTest;
+           UU(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = pU, this._depthCullingState.depthFunc = aU, this._depthCullingState.depthMask = EU, this._stencilState.stencilTest = cU, this._flagContextRestored()
+ ... (30 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4969-L5117` → after: `L3884-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3884-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3884-L3902) · [Before (L4969-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L4969-L5117)

```diff
-       return OX = Qm, Qm.default = Qm, mm.registerRule(Qm), OX
-     }
- 
-     function lX() {
-       if (YX) return gX;
-       YX = 1;
-       let mm = SX(),
-         xm = function() {
-           if (Ra) return Ca;
-           Ra = 1;
-           const mm = "'".charCodeAt(0),
-             xm = '"'.charCodeAt(0),
-             Qm = "\\".charCodeAt(0),
-             am = "/".charCodeAt(0),
-             Xm = "\n".charCodeAt(0),
-             Om = " ".charCodeAt(0),
- ... (133 more removed lines; see GitHub link above)
+       set framebufferDimensionsObject(UU) {
+         this._framebufferDimensionsObject = UU
+       }
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(UU) {
+         if (!UU) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const pU = this._activeRenderLoops.indexOf(UU);
+         pU >= 0 && (this._activeRenderLoops.splice(pU, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+             this._frameHandler = 0;
+             const {
+ ... (3 more added lines; see GitHub link above)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5120-L5152` → after: `L3914-L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3914-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3914-L3935) · [Before (L5120-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5120-L5152)

```diff
-         atrule(mm) {
-           let xm, Qm, Xm, Om = new am;
-           Om.name = mm[1].slice(1), "" === Om.name && this.unnamedAtrule(Om, mm), this.init(Om, mm[2]);
-           let nm = !1,
-             gm = !1,
-             Ym = [],
-             cm = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (xm = (mm = this.tokenizer.nextToken())[0], "(" === xm || "[" === xm ? cm.push("(" === xm ? ")" : "]") : "{" === xm && cm.length > 0 ? cm.push("}") : xm === cm[cm.length - 1] && cm.pop(), 0 === cm.length) {
-               if (";" === xm) {
-                 Om.source.end = this.gJ(mm[2]), Om.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === xm) {
-                 gm = !0;
-                 break
- ... (17 more removed lines; see GitHub link above)
+       }
+       beginFrame() {
+         this.onBeginFrameObservable.notifyObservers(this)
+       }
+       endFrame() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+       set maxFPS(UU) {
+         this._maxFPS = UU, void 0 !== UU && (this._minFrameTime = UU <= 0 ? Number.MAX_VALUE : 1e3 / UU)
+       }
+       _isOverFrameTime(UU) {
+         if (!UU || void 0 === this._maxFPS) return !1;
+         const pU = UU - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5154-L5159` → after: `L3937-L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3937-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3937-L3943) · [Before (L5154-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5154-L5159)

```diff
-         checkMissedSemicolon(mm) {
-           let xm = this.colon(mm);
-           if (!1 === xm) return;
-           let Qm, am = 0;
-           for (let Xm = xm - 1; Xm >= 0 && (Qm = mm[Xm], "space" === Qm[0] || (am += 1, 2 !== am)); Xm--);
-           throw this.input.error("Missed semicolon", "word" === Qm[0] ? Qm[3] + 1 : Qm[2])
+       }
+       _renderLoop(UU) {
+         this._processFrame(UU), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let UU = 0; UU < this._activeRenderLoops.length; UU++) {
+           (0, this._activeRenderLoops[UU])()
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5161-L5167` → after: `L3945-L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R3945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L3945-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L3945-L4061) · [Before (L5161-L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5161-L5167)

```diff
-         colon(mm) {
-           let xm, Qm, am, Xm = 0;
-           for (let [Om, nm] of mm.entries()) {
-             if (xm = nm, Qm = xm[0], "(" === Qm && (Xm += 1), ")" === Qm && (Xm -= 1), 0 === Xm && ":" === Qm) {
-               if (am) {
-                 if ("word" === am[0] && "progid" === am[1]) continue;
-                 return Om
+       }
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(UU, pU) {
+         return bU(UU, pU)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.YpU = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+       }
+       runRenderLoop(UU) {
+         -1 === this._activeRenderLoops.indexOf(UU) && (this._activeRenderLoops.push(UU), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+ ... (101 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5169` → after: `L4063-L4069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4063-L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4063-L4069) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5169)

```diff
-               this.doubleColon(xm)
+             };
+             vU instanceof ArrayBuffer ? UU(new Uint8Array(vU)) : ArrayBuffer.isView(vU) ? UU(vU) : sU && sU("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
+           } else this._loadFile(UU, (async UU => {
+             try {
+               await pU(new Uint8Array(UU))
+             } catch (aU) {
+               ZU("Failed to parse texture data", aU)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5171-L5173` → after: `L4071-L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4071-L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4071-L4082) · [Before (L5171-L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5171-L5173)

```diff
-             am = xm
-           }
-           return !1
+           }), void 0, EU ? EU.offlineProvider : void 0, !0, ((UU, pU) => {
+             ZU("Unable to load " + (UU && UU.responseURL, pU))
+           }))
+         } else {
+           const aU = UU => {
+             fU && !this._doNotHandleContextLost && (qU._buffer = UU), hU(qU, FU, EU, UU, qU.invertY, pU, !1, DU, cU)
+           };
+           !TU || WU ? vU && ("string" === typeof vU.decoding || vU.close) ? aU(vU) : CU._FileToolsLoadImage(UU || "", aU, ZU, EU ? EU.offlineProvider : null, VU, qU.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : "string" === typeof vU || vU instanceof ArrayBuffer || ArrayBuffer.isView(vU) || vU instanceof Blob ? CU._FileToolsLoadImage(vU, aU, ZU, EU ? EU.offlineProvider : null, VU, qU.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : vU && aU(vU)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5175-L5231` → after: `L4084-L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4084-L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4084-L4183) · [Before (L5175-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5175-L5231)

```diff
-         comment(mm) {
-           let xm = new Qm;
-           this.init(xm, mm[2]), xm.source.end = this.gJ(mm[3] || mm[2]), xm.source.end.offset++;
-           let am = mm[1].slice(2, -2);
-           if (/^\s*$/.test(am)) xm.text = "", xm.raws.left = am, xm.raws.right = "";
-           else {
-             let mm = am.match(/^(\s*)([^]*\S)(\s*)$/);
-             xm.text = mm[2], xm.raws.left = mm[1], xm.raws.right = mm[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = xm(this.input)
-         }
-         decl(xm, Qm) {
-           let am = new mm;
-           this.init(am, xm[0][2]);
- ... (41 more removed lines; see GitHub link above)
+         return qU
+       }
+       _rebuildBuffers() {
+         for (const UU of this._uniformBuffers) UU._rebuildAfterContextLost()
+       }
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
+       }
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, KU.h)() ? document : null
+       }
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
+       }
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
+ ... (84 more added lines; see GitHub link above)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5300-L5304` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4186) · [Before (L5300-L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5300-L5304)

```diff
-           if (this.tokenizer.endOfFile() && (xm = !0), Om.length > 0 && this.unclosedBracket(Xm), xm && am) {
-             if (!nm)
-               for (; gm.length && (Ym = gm[gm.length - 1][0], "space" === Ym || "comment" === Ym);) this.tokenizer.back(gm.pop());
-             this.decl(gm, nm)
-           } else this.unknownWord(gm)
+           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5306-L5330` → after: `L4188-L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4188-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4188-L4283) · [Before (L5306-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5306-L5330)

```diff
-         parse() {
-           let mm;
-           for (; !this.tokenizer.endOfFile();) switch (mm = this.tokenizer.nextToken(), mm[0]) {
-             case "space":
-               this.spaces += mm[1];
-               break;
-             case ";":
-               this.freeSemicolon(mm);
-               break;
-             case "}":
-               this.end(mm);
-               break;
-             case "comment":
-               this.comment(mm);
-               break;
-             case "at-word":
- ... (9 more removed lines; see GitHub link above)
+         return !0
+       }
+       createRawTexture(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       createRawCubeTexture(UU, pU, aU, EU, cU, XU, dU, HU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       createRawTexture3D(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       createRawTexture2DArray(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       _sharedInit(UU) {
+         this._renderingCanvas = UU
+ ... (80 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5332-L5343` → after: `L4285-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4285-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4285-L4310) · [Before (L5332-L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5332-L5343)

```diff
-         precheckMissedSemicolon() {}
-         raw(mm, xm, Qm, am) {
-           let Xm, Om, gm, Ym, cm = Qm.length,
-             Km = "",
-             ym = !0;
-           for (let em = 0; em < cm; em += 1) Xm = Qm[em], Om = Xm[0], "space" !== Om || em !== cm - 1 || am ? "comment" === Om ? (Ym = Qm[em - 1] ? Qm[em - 1][0] : "empty", gm = Qm[em + 1] ? Qm[em + 1][0] : "empty", nm[Ym] || nm[gm] || "," === Km.slice(-1) ? ym = !1 : Km += Xm[1] … [truncated]
-           if (!ym) {
-             let am = Qm.reduce(((mm, xm) => mm + xm[1]), "");
-             mm.raws[xm] = {
-               raw: am,
-               value: Km
-             }
+       }
+       static GetCompatibleTextureLoader(UU, pU) {
+         return null
+       }
+     }
+     CU._RenderPassIdCounter = 0, CU._RescalePostProcessFactory = null, CU.CollisionsEpsilon = .001, CU.QueueNewFrame = bU
+   },
+   44287: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => uU
+     });
+     var EU = aU(44292),
+       cU = aU(44300),
+       XU = aU(44309),
+       dU = aU(44380);
+     class HU {
+ ... (10 more added lines; see GitHub link above)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5345-L5402` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4312) · [Before (L5345-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5345-L5402)

```diff
-           mm[xm] = Km
-         }
-         rule(mm) {
-           mm.pop();
-           let xm = new Om;
-           this.init(xm, mm[0][2]), xm.raws.between = this.spacesAndCommentsFromEnd(mm), this.raw(xm, "selector", mm), this.current = xm
-         }
-         spacesAndCommentsFromEnd(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm || "comment" === xm);) Qm = mm.pop()[1] + Qm;
-           return Qm
-         }
-         spacesAndCommentsFromStart(mm) {
-           let xm, Qm = "";
-           for (; mm.length && (xm = mm[0][0], "space" === xm || "comment" === xm);) Qm += mm.shift()[1];
-           return Qm
- ... (42 more removed lines; see GitHub link above)
+           this._lastFrameTimeMs = UU
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5405-L5422` → after: `L4315-L27536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4315-L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L4315-L27536) · [Before (L5405-L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5405-L5422)

```diff
-     }
- 
-     function MX() {
-       if (cX) return vX;
-       cX = 1;
-       let mm = fX(),
-         xm = lX(),
-         Qm = dX();
- 
-       function am(mm, am) {
-         let Xm = new Qm(mm, am),
-           Om = new xm(Xm);
-         try {
-           Om.parse()
-         } catch (nm) {
-           throw nm
- ... (2 more removed lines; see GitHub link above)
+       get averageFrameTime() {
+         return this._rollingFrameTime.average
+       }
+       get averageFrameTimeVariance() {
+         return this._rollingFrameTime.variance
+       }
+       get instantaneousFrameTime() {
+         return this._rollingFrameTime.history(0)
+       }
+       get averageFPS() {
+         return 1e3 / this._rollingFrameTime.average
+       }
+       get instantaneousFPS() {
+         const UU = this._rollingFrameTime.history(0);
+         return 0 === UU ? 0 : 1e3 / UU
+       }
+ ... (23206 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5424-L5467` → after: `L27538-L27539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27538-L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27538-L27539) · [Before (L5424-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5424-L5467)

```diff
-       return vX = am, am.default = am, mm.registerParse(am), vX
-     }
- 
-     function iX() {
-       if (yX) return KX;
-       yX = 1;
-       let {
-         isClean: mm,
-         my: xm
-       } = AX(), Qm = sX(), am = kX(), Xm = fX(), Om = hX(), nm = (UX(), wX()), gm = MX(), Ym = EX();
-       const cm = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       static SetCorsBehavior(UU, pU) {
+         (0, AU.w)(UU, pU)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5469-L5473` → after: `L27541-L27542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27541-L27542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27541-L27542) · [Before (L5469-L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5469-L5473)

```diff
- 
-       function Fm(mm) {
-         let xm = !1,
-           Qm = cm[mm.type];
-         return "decl" === mm.type ? xm = mm.prop.toLowerCase() : "atrule" === mm.type && (xm = mm.name.toLowerCase()), xm && mm.append ? [Qm, Qm + "-" + xm, 0, Qm + "Exit", Qm + "Exit-" + xm] : xm ? [Qm, Qm + "-" + xm, Qm + "Exit", Qm + "Exit-" + xm] : mm.append ? [Qm, 0, Qm + "E … [truncated]
+       static SetReferrerPolicyBehavior(UU, pU) {
+         pU.referrerPolicy = UU
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5475-L5485` → after: `L27544-L27545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27544-L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27544-L27545) · [Before (L5475-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5475-L5485)

```diff
- 
-       function bm(mm) {
-         let xm;
-         return xm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : Fm(mm), {
-           eventIndex: 0,
-           events: xm,
-           iterator: 0,
-           node: mm,
-           visitorIndex: 0,
-           visitors: []
-         }
+       static get PreprocessUrl() {
+         return AU.f.PreprocessUrl
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5487-L5489` → after: `L27547-L27548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27547-L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27547-L27548) · [Before (L5487-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5487-L5489)

```diff
- 
-       function Vm(xm) {
-         return xm[mm] = !1, xm.nodes && xm.nodes.forEach((mm => Vm(mm))), xm
+       static set PreprocessUrl(UU) {
+         AU.f.PreprocessUrl = UU
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5491-L5525` → after: `L27550-L27570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27550-L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27550-L27570) · [Before (L5491-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5491-L5525)

```diff
-       let Dm = {};
-       class um {
-         constructor(mm, Qm, am) {
-           let Om;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Qm || null === Qm || "root" !== Qm.type && "document" !== Qm.type)
-             if (Qm instanceof um || Qm instanceof nm) Om = Vm(Qm.root), Qm.map && ("undefined" === typeof am.map && (am.map = {}), am.map.inline || (am.map.inline = !1), am.map.prev = Qm.map);
-             else {
-               let mm = gm;
-               am.syntax && (mm = am.syntax.parse), am.parser && (mm = am.parser), mm.parse && (mm = mm.parse);
-               try {
-                 Om = mm(Qm, am)
-               } catch (Ym) {
-                 this.processed = !0, this.error = Ym
-               }
-               Om && !Om[xm] && Xm.rebuild(Om)
-             }
- ... (19 more removed lines; see GitHub link above)
+       static LoadImage(UU, pU, aU, EU, cU, XU) {
+         return (0, AU.k)(UU, pU, aU, EU, cU, XU)
+       }
+       static LoadFile(UU, pU, aU, EU, cU, XU) {
+         return (0, AU.h)(UU, pU, aU, EU, cU, XU)
+       }
+       static async LoadFileAsync(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return await new Promise(((aU, EU) => {
+           (0, AU.h)(UU, (UU => {
+             aU(UU)
+           }), void 0, void 0, pU, ((UU, pU) => {
+             EU(pU)
+           }))
+         }))
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5527-L5532` → after: `L27572-L27596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27572-L27596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27572-L27596) · [Before (L5527-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5527-L5532)

```diff
-         handleError(mm, xm) {
-           let Qm = this.result.lastPlugin;
-           try {
-             xm && xm.addToError(mm), this.error = mm, "CssSyntaxError" !== mm.name || mm.plugin ? Qm.postcssVersion : (mm.plugin = Qm.postcssPlugin, mm.setMessage())
-           } catch (am) {
-             console && console.error && console.error(am)
+         return UU
+       }
+       static GetBabylonScriptURL(UU, pU) {
+         if (!UU) return "";
+         if (UU.startsWith(EU._DefaultCdnUrl))
+           if (EU.ScriptBaseUrl) {
+             const pU = EU.ScriptBaseUrl.endsWith("/") ? EU.ScriptBaseUrl.slice(0, -1) : EU.ScriptBaseUrl;
+             UU = UU.replace(EU._DefaultCdnUrl, pU)
+           } else if (EU._CdnVersion) {
+           const pU = `${EU._DefaultCdnUrl}/v${EU._CdnVersion}`;
+           UU.startsWith(pU) || (UU = UU.replace(EU._DefaultCdnUrl, pU))
+         }
+         return UU = EU.ScriptPreprocessUrl(UU), pU && !EU.IsAbsoluteUrl(UU) && (UU = EU.GetAbsoluteUrl(UU)), UU
+       }
+       static LoadBabylonScript(UU, pU, aU, cU) {
+         UU = EU.GetBabylonScriptURL(UU), EU.LoadScript(UU, pU, aU)
+ ... (9 more added lines; see GitHub link above)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5534-L5558` → after: `L27598-L27600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27598-L27600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27598-L27600) · [Before (L5534-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5534-L5558)

```diff
-           return mm
-         }
-         prepareVisitors() {
-           this.listeners = {};
-           let mm = (mm, xm, Qm) => {
-             this.listeners[xm] || (this.listeners[xm] = []), this.listeners[xm].push([mm, Qm])
-           };
-           for (let xm of this.plugins)
-             if ("object" === typeof xm)
-               for (let Qm in xm) {
-                 if (!Km[Qm] && /^[A-Z]/.test(Qm)) throw new Error(`Unknown event ${Qm} in ${xm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!ym[Qm])
-                   if ("object" === typeof xm[Qm])
-                     for (let am in xm[Qm]) mm(xm, "*" === am ? Qm : Qm + "-" + am.toLowerCase(), xm[Qm][am]);
-                   else "function" === typeof xm[Qm] && mm(xm, Qm, xm[Qm])
-               }
- ... (9 more removed lines; see GitHub link above)
+           EU.LoadFile(UU, (UU => {
+             try {
+               Function(UU).apply(null), pU && pU()
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5560-L5576` → after: `L27602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27602) · [Before (L5560-L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5560-L5576)

```diff
-               throw this.handleError(xm)
-             }
-           }
-           if (this.prepareVisitors(), this.hasListener) {
-             let xm = this.result.root;
-             for (; !xm[mm];) {
-               xm[mm] = !0;
-               let am = [bm(xm)];
-               for (; am.length > 0;) {
-                 let mm = this.visitTick(am);
-                 if (em(mm)) try {
-                   await mm
-                 } catch (Qm) {
-                   let mm = am[am.length - 1].node;
-                   throw this.handleError(Qm, mm)
-                 }
- ... (1 more removed lines; see GitHub link above)
+               aU && aU("LoadScript Error", EU)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5578-L5591` → after: `L27604-L27606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27604-L27606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27604-L27606) · [Before (L5578-L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5578-L5591)

```diff
-             if (this.listeners.OnceExit)
-               for (let [mm, am] of this.listeners.OnceExit) {
-                 this.result.lastPlugin = mm;
-                 try {
-                   if ("document" === xm.type) {
-                     let mm = xm.nodes.map((mm => am(mm, this.helpers)));
-                     await Promise.all(mm)
-                   } else await am(xm, this.helpers)
-                 } catch (Qm) {
-                   throw this.handleError(Qm)
-                 }
-               }
-           }
-           return this.processed = !0, this.stringify()
+           }), void 0, void 0, !1, ((UU, pU) => {
+             aU && aU("LoadScript Error", pU)
+           }))
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5593-L5594` → after: `L27608-L27611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27608-L27611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27608-L27611) · [Before (L5593-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5593-L5594)

```diff
-         runOnRoot(mm) {
-           this.result.lastPlugin = mm;
+       }
+       static _LoadScriptWeb(UU, pU, aU, EU) {
+         let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5596-L5603` → after: `L27613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27613) · [Before (L5596-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5596-L5603)

```diff
-             if ("object" === typeof mm && mm.Once) {
-               if ("document" === this.result.root.type) {
-                 let xm = this.result.root.nodes.map((xm => mm.Once(xm, this.helpers)));
-                 return em(xm[0]) ? Promise.all(xm) : xm
-               }
-               return mm.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof mm) return mm(this.result.root, this.result)
+             importScripts(UU), pU && pU()
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5605` → after: `L27615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27615) · [Before (L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5605)

```diff
-             throw this.handleError(xm)
+             aU?.(`Unable to load script '${UU}' in worker`, sU)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5608-L5639` → after: `L27619-L27674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27619-L27674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27619-L27674) · [Before (L5608-L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5608-L5639)

```diff
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let mm = this.result.opts,
-             xm = am;
-           mm.syntax && (xm = mm.syntax.stringify), mm.stringifier && (xm = mm.stringifier), xm.stringify && (xm = xm.stringify);
-           let Xm = new Qm(xm, this.result.root, this.result.opts).generate();
-           return this.result.css = Xm[0], this.result.map = Xm[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let mm of this.plugins) {
-             if (em(this.runOnRoot(mm))) throw this.getAsyncError()
- ... (16 more removed lines; see GitHub link above)
+         if (!(0, XU.m)()) return void aU?.(`Cannot load script '${UU}' outside of a window or a worker`);
+         const dU = document.getElementsByTagName("head")[0],
+           HU = document.createElement("script");
+         cU ? (HU.setAttribute("type", "module"), HU.innerText = UU) : (HU.setAttribute("type", "text/javascript"), HU.setAttribute("src", UU)), EU && (HU.id = EU), HU.onload = () => {
+           pU && pU()
+         }, HU.onerror = pU => {
+           aU && aU(`Unable to load script '${UU}'`, pU)
+         }, dU.appendChild(HU)
+       }
+       static async LoadScriptAsync(UU, pU) {
+         return await new Promise(((aU, EU) => {
+           this.LoadScript(UU, (() => {
+             aU()
+           }), ((UU, pU) => {
+             EU(pU || new Error(UU))
+           }), pU)
+ ... (40 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5641-L5652` → after: `L27676-L27683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27676-L27683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27676-L27683) · [Before (L5641-L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5641-L5652)

```diff
-         visitSync(mm, xm) {
-           for (let [am, Xm] of mm) {
-             let mm;
-             this.result.lastPlugin = am;
-             try {
-               mm = Xm(xm, this.helpers)
-             } catch (Qm) {
-               throw this.handleError(Qm, xm.proxyOf)
-             }
-             if ("root" !== xm.type && "document" !== xm.type && !xm.parent) return !0;
-             if (em(mm)) throw this.getAsyncError()
-           }
+       }
+       static UnregisterTopRootEvents(UU, pU) {
+         for (let EU = 0; EU < pU.length; EU++) {
+           const cU = pU[EU];
+           UU.removeEventListener(cU.name, cU.handler);
+           try {
+             UU.parent && UU.parent.removeEventListener(cU.name, cU.handler)
+           } catch (aU) {}
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5654-L5680` → after: `L27685-L27720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27685-L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27685-L27720) · [Before (L5654-L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5654-L5680)

```diff
-         visitTick(xm) {
-           let Qm = xm[xm.length - 1],
-             {
-               node: am,
-               visitors: Xm
-             } = Qm;
-           if ("root" !== am.type && "document" !== am.type && !am.parent) return void xm.pop();
-           if (Xm.length > 0 && Qm.visitorIndex < Xm.length) {
-             let [mm, xm] = Xm[Qm.visitorIndex];
-             Qm.visitorIndex += 1, Qm.visitorIndex === Xm.length && (Qm.visitors = [], Qm.visitorIndex = 0), this.result.lastPlugin = mm;
-             try {
-               return xm(am.toProxy(), this.helpers)
-             } catch (nm) {
-               throw this.handleError(nm, am)
-             }
-           }
- ... (11 more removed lines; see GitHub link above)
+       }
+       static async DumpFramebuffer(UU, pU, aU, EU) {
+         throw (0, hU.g)("DumpTools")
+       }
+       static DumpData(UU, pU, aU, EU) {
+         throw (0, hU.g)("DumpTools")
+       }
+       static async DumpDataAsync(UU, pU, aU) {
+         throw (0, hU.g)("DumpTools")
+       }
+       static _IsOffScreenCanvas(UU) {
+         return void 0 !== UU.convertToBlob
+       }
+       static ToBlob(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           cU = arguments.length > 3 ? arguments[3] : void 0;
+ ... (20 more added lines; see GitHub link above)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5682` → after: `L27722-L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27722-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27722-L27730) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5682)

```diff
-           xm.pop()
+           EU.Download(UU, pU)
+         } else if (UU && "undefined" !== typeof URL) {
+           const pU = URL.createObjectURL(UU),
+             aU = window.open("");
+           if (!aU) return;
+           const EU = aU.document.createElement("img");
+           EU.onload = function() {
+             URL.revokeObjectURL(pU)
+           }, EU.src = pU, aU.document.body.appendChild(EU)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5684-L5689` → after: `L27732-L27747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27732-L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27732-L27747) · [Before (L5684-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5684-L5689)

```diff
-         walkSync(xm) {
-           xm[mm] = !0;
-           let Qm = Fm(xm);
-           for (let am of Qm)
-             if (0 === am) xm.nodes && xm.each((xm => {
-               xm[mm] || this.walkSync(xm)
+       }
+       static EncodeScreenshotCanvasData(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           cU = arguments.length > 3 ? arguments[3] : void 0,
+           XU = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof cU && pU) {
+           if (pU) {
+             if (EU._IsOffScreenCanvas(UU)) return void UU.convertToBlob({
+               type: aU,
+               quality: XU
+             }).then((UU => {
+               const aU = new FileReader;
+               aU.readAsDataURL(UU), aU.onloadend = () => {
+                 const UU = aU.result;
+                 pU(UU)
+               }
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5691-L5700` → after: `L27749-L27818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27749-L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27749-L27818) · [Before (L5691-L5700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5691-L5700)

```diff
-             else {
-               let mm = this.listeners[am];
-               if (mm && this.visitSync(mm, xm.toProxy())) return
-             }
-         }
-         warnings() {
-           return this.sync().warnings()
-         }
-         get content() {
-           return this.stringify().content
+             const cU = UU.toDataURL(aU, XU);
+             pU(cU)
+           }
+         } else this.ToBlob(UU, (function(UU) {
+           UU && EU.DownloadBlob(UU, cU), pU && pU("")
+         }), aU, XU)
+       }
+       static Download(UU, pU) {
+         if ("undefined" === typeof URL) return;
+         const aU = window.URL.createObjectURL(UU),
+           EU = document.createElement("a");
+         document.body.appendChild(EU), EU.style.display = "none", EU.href = aU, EU.download = pU, EU.addEventListener("click", (() => {
+           EU.parentElement && EU.parentElement.removeChild(EU)
+         })), EU.click(), window.URL.revokeObjectURL(aU)
+       }
+       static BackCompatCameraNoPreventDefault(UU) {
+ ... (54 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5702-L5703` → after: `L27820-L27844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27820-L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27820-L27844) · [Before (L5702-L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5702-L5703)

```diff
-         get css() {
-           return this.stringify().css
+         pU && EU._Performance.mark && EU._Performance.mark(UU + "-Begin")
+       }
+       static _EndUserMark(UU) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && EU._Performance.mark && (EU._Performance.mark(UU + "-End"), EU._Performance.measure(UU, UU + "-Begin", UU + "-End"))
+       }
+       static _StartPerformanceConsole(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         pU && (EU._StartUserMark(UU, pU), console.time && console.time(UU))
+       }
+       static _EndPerformanceConsole(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         pU && (EU._EndUserMark(UU, pU), console.timeEnd(UU))
+       }
+       static _StartMarkNative(UU) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (EU._NativePerformanceCounterHandles.has(UU)) EU.Warn(`Performance counter with name ${UU} is already started.`);
+ ... (9 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5705-L5706` → after: `L27846-L27858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27846-L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27846-L27858) · [Before (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5705-L5706)

```diff
-         get map() {
-           return this.stringify().map
+       }
+       static get Now() {
+         return sU.c.Now
+       }
+       static GetClassName(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           aU = null;
+         if (!pU && UU.getClassName) aU = UU.getClassName();
+         else {
+           if (UU instanceof Object) {
+             aU = (pU ? UU : Object.getPrototypeOf(UU)).constructor.__bjsclassName__
+           }
+           aU || (aU = typeof UU)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5708-L5709` → after: `L27860-L27877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27860-L27877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27860-L27877) · [Before (L5708-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5708-L5709)

```diff
-         get messages() {
-           return this.sync().messages
+         return aU
+       }
+       static First(UU, pU) {
+         for (const aU of UU)
+           if (pU(aU)) return aU;
+         return null
+       }
+       static getFullClassName(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           aU = null,
+           EU = null;
+         if (!pU && UU.getClassName) aU = UU.getClassName();
+         else {
+           if (UU instanceof Object) {
+             const cU = pU ? UU : Object.getPrototypeOf(UU);
+             aU = cU.constructor.__bjsclassName__, EU = cU.constructor.__bjsmoduleName__
+ ... (2 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5711-L5712` → after: `L27879-L27973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27879-L27973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27879-L27973) · [Before (L5711-L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5711-L5712)

```diff
-         get opts() {
-           return this.result.opts
+         return aU ? (null != EU ? EU + "." : "") + aU : null
+       }
+       static async DelayAsync(UU) {
+         await new Promise((pU => {
+           setTimeout((() => {
+             pU()
+           }), UU)
+         }))
+       }
+       static IsSafari() {
+         return !!(0, XU.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       }
+     }
+     EU = VU, VU.AssetBaseUrl = "", VU.UseCustomRequestHeaders = !1, VU.CustomRequestHeaders = DU.b.CustomRequestHeaders, VU.GetDOMTextContent = XU.d, VU._DefaultCdnUrl = "https://cdn.babylonjs.com", VU._CdnVersion = "9.28.0", VU._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
+       const pU = document.createElement("a");
+       return pU.href = UU, pU.href
+ ... (79 more added lines; see GitHub link above)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5714-L5715` → after: `L27975-L27983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27975-L27983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27975-L27983) · [Before (L5714-L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5714-L5715)

```diff
-         get processor() {
-           return this.result.processor
+         const aU = {
+           setRequestHeader: (UU, aU) => {
+             pU[UU] = aU
+           }
+         };
+         for (const cU of EU.CustomRequestModifiers) {
+           if (EU._ShouldSkipRequestModifications(UU)) break;
+           const pU = cU(aU, UU);
+           "string" === typeof pU && (UU = pU)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5717-L5718` → after: `L27985-L27987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27985-L27987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27985-L27987) · [Before (L5717-L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5717-L5718)

```diff
-         get root() {
-           return this.sync().root
+         return {
+           url: UU,
+           headers: pU
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5720-L5721` → after: `L27989-L28002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R27989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L27989-L28002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L27989-L28002) · [Before (L5720-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5720-L5721)

```diff
-         get[Symbol.toStringTag]() {
-           return "LazyResult"
+       }
+       static async FetchAsync(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const aU = pU.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: cU,
+             headers: XU
+           } = EU._CollectCustomizations(EU._CleanUrl(UU), pU.headers ?? {});
+           return await fetch(cU, {
+             method: aU,
+             headers: XU,
+             body: pU.body ?? void 0
+           })
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5728-L5827` → after: `L28094-L28120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28094-L28120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28094-L28120) · [Before (L5728-L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5728-L5827)

```diff
- 
-     function WX() {
-       if (VX) return bX;
-       VX = 1;
-       let mm = function() {
-           if (FX) return eX;
-           FX = 1;
-           let mm = sX(),
-             xm = kX(),
-             Qm = (UX(), MX());
-           const am = wX();
-           class Xm {
-             constructor(Qm, Xm, Om) {
-               let nm;
-               Xm = Xm.toString(), this.stringified = !1, this._processor = Qm, this._css = Xm, this._opts = Om, this._map = void 0;
-               let gm = xm;
- ... (84 more removed lines; see GitHub link above)
+     EU.CustomRequestHeaders = {}, EU.CustomRequestModifiers = new Array, EU.SkipRequestModificationForBabylonCDN = !0
+   },
+   44619: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => XU
+     });
+     var EU = aU(44612),
+       cU = aU(44295);
+     class XU {
+       constructor(UU) {
+         this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new cU.d, this._scene = UU
+       }
+       _prepareBuffers() {
+         if (this._vertexBuffers[EU.k.PositionKind]) return;
+         const UU = [];
+         UU.push(1, 1), UU.push(-1, 1), UU.push(-1, -1), UU.push(1, -1), this._vertexBuffers[EU.k.PositionKind] = new EU.k(this._scene.KV(), UU, EU.k.PositionKind, !1, !1, 2), this._buildIndexBuffer()
+ ... (11 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5829-L5831` → after: `L28122-L28146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28122-L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28122-L28146) · [Before (L5829-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5829-L5831)

```diff
-         process(Qm) {
-           let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           return this.plugins.length || am.parser || am.stringifier || am.syntax ? new xm(this, Qm, am) : new mm(this, Qm, am)
+         return pU
+       }
+       _rebuild() {
+         const UU = this._vertexBuffers[EU.k.PositionKind];
+         UU && (UU._rebuild(), this._buildIndexBuffer())
+       }
+       _prepareFrame() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const aU = this._scene.activeCamera;
+         return !!aU && (pU = pU || this._getActivePostProcesses(aU._postProcesses), !(!pU || 0 === pU.length || !this._scene.postProcessesEnabled) && (pU[0].activate(aU, UU, null !== pU && void 0 !== pU), !0))
+       }
+       directRender(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5833-L5834` → after: `L28148-L28160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28148-L28160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28148-L28160) · [Before (L5833-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5833-L5834)

```diff
-         use(mm) {
-           return this.plugins = this.plugins.concat(this.normalize([mm])), this
+         HU.setDepthBuffer(!0), HU.setDepthWrite(!0)
+       }
+       _finalizeFrame(UU, pU, aU, EU) {
+         let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const XU = this._scene.activeCamera;
+         if (!XU) return;
+         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (EU = EU || this._getActivePostProcesses(XU._postProcesses)).length || !this._scene.postProcessesEnabled) return;
+         const dU = this._scene.KV();
+         for (let HU = 0, sU = EU.length; HU < sU; HU++) {
+           const hU = EU[HU];
+           if (HU < sU - 1 ? hU._outputTexture = EU[HU + 1].activate(XU, pU?.texture) : (pU ? (dU.bindFramebuffer(pU, aU, void 0, void 0, cU), hU._outputTexture = pU) : (dU.restoreDefaultFramebuffer(), hU._outputTexture = null), dU._debugInsertMarker?.(`post process ${EU[HU].name} … [truncated]
+           const DU = hU.apply();
+           DU && (hU.onBeforeRenderObservable.notifyObservers(DU), this._prepareBuffers(), dU.bindBuffers(this._vertexBuffers, this._indexBuffer, DU), dU.drawElementsType(0, 0, 6), hU.onAfterRenderObservable.notifyObservers(DU))
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5837-L5908` → after: `L28164-L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28164-L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28164-L28166) · [Before (L5837-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5837-L5908)

```diff
-       return bX = Xm, Xm.default = Xm, am.registerProcessor(Xm), Qm.registerProcessor(Xm), bX
-     }
-     const jX = Ka(function() {
-       if (tX) return PX;
-       tX = 1;
-       let mm = Pa(),
-         xm = SX(),
-         Qm = iX(),
-         am = fX(),
-         Xm = WX(),
-         Om = kX(),
-         nm = function() {
-           if (uX) return DX;
-           uX = 1;
-           let mm = SX(),
-             xm = rX(),
- ... (56 more removed lines; see GitHub link above)
+       dispose() {
+         const UU = this._vertexBuffers[EU.k.PositionKind];
+         UU && (UU.dispose(), this._vertexBuffers[EU.k.PositionKind] = null), this._indexBuffer && (this._scene.KV()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5910-L5942` → after: `L28168-L28178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28168-L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28168-L28178) · [Before (L5910-L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5910-L5942)

```diff
-       return Pm.plugin = function(mm, xm) {
-         let Qm, am = !1;
- 
-         function Om() {
-           console && console.warn && !am && (am = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.LANG && {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
- ... (17 more removed lines; see GitHub link above)
+     }
+   },
+   44631: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => vU
+     });
+     var EU = aU(44587),
+       cU = aU(44459);
+     const XU = [],
+       dU = [];
+     let HU = !1;
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5944-L5952` → after: `L28180-L28181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28180-L28181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28180-L28181) · [Before (L5944-L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5944-L5952)

```diff
-     function zX(mm) {
-       const xm = [];
-       for (const Qm in mm) {
-         const am = mm[Qm];
-         if ("string" !== typeof am) continue;
-         const Xm = mO(Qm);
-         xm.push(`${Xm}: ${am};`)
-       }
-       return xm.join(" ")
+     function sU(UU, pU) {
+       for (; UU.length < pU;) UU.push(void 0)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5960-L5961` → after: `L28184-L28185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28184-L28185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28184-L28185) · [Before (L5960-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5960-L5961)

```diff
-       constructor() {
-         ga(this, "parentElement", null), ga(this, "parentNode", null), ga(this, "ownerDocument"), ga(this, "firstChild", null), ga(this, "lastChild", null), ga(this, "previousSibling", null), ga(this, "nextSibling", null), ga(this, "ELEMENT_NODE", 1), ga(this, "TEXT_NODE", 3), ga … [truncated]
+       set opaqueSortCompareFn(UU) {
+         this._opaqueSortCompareFn = UU || hU.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5963-L5967` → after: `L28187-L28188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28187-L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28187-L28188) · [Before (L5963-L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5963-L5967)

```diff
-       get childNodes() {
-         const mm = [];
-         let xm = this.firstChild;
-         for (; xm;) mm.push(xm), xm = xm.nextSibling;
-         return mm
+       set alphaTestSortCompareFn(UU) {
+         this._alphaTestSortCompareFn = UU || hU.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5969-L5977` → after: `L28190-L28191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28190-L28191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28190-L28191) · [Before (L5969-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5969-L5977)

```diff
-       contains(mm) {
-         if (!(mm instanceof xO)) return !1;
-         if (mm.ownerDocument !== this.ownerDocument) return !1;
-         if (mm === this) return !0;
-         for (; mm.parentNode;) {
-           if (mm.parentNode === this) return !0;
-           mm = mm.parentNode
-         }
-         return !1
+       set transparentSortCompareFn(UU) {
+         this._transparentSortCompareFn = UU || hU.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5979-L5980` → after: `L28193-L28248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28193-L28248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28193-L28248) · [Before (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5979-L5980)

```diff
-       appendChild(mm) {
-         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         this.index = UU, this._opaqueSubMeshes = new EU.e(256), this._transparentSubMeshes = new EU.e(256), this._alphaTestSubMeshes = new EU.e(256), this._depthOnlySubMeshes = new EU.e(256), this._particleSystems = new EU.e(256), this._spriteManagers = new EU.e(256), this._empty … [truncated]
+       }
+       render(UU, pU, aU, EU) {
+         let cU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           XU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           dU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           HU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           sU = arguments.length > 8 ? arguments[8] : void 0;
+         if (UU) return void UU(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
+         const hU = this._scene.KV();
+         cU && 0 !== this._depthOnlySubMeshes.length && (hU.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), hU.setColorWrite(!0)), XU && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), dU && 0 !== this._alphaTestSubMeshes.length … [truncated]
+         const DU = hU.getStencilBuffer();
+ ... (40 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5982-L5983` → after: `L28250-L28266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28250-L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28250-L28266) · [Before (L5982-L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5982-L5983)

```diff
-       insertBefore(mm, xm) {
-         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       static _DrawSorted(UU, pU, aU, EU) {
+         let cU;
+         const XU = UU[0].getMesh().CpU();
+         for (let dU = 0; dU < pU; dU++) {
+           if (cU = UU[dU], XU._activeMeshesFrozenButKeepClipping && !cU.isInFrustum(XU._frustumPlanes)) continue;
+           let pU = !1;
+           if (aU) {
+             const UU = cU.NpU();
+             if (UU && UU.needDepthPrePass && !EU) {
+               pU = !0;
+               const aU = UU.CpU().KV();
+               aU.setColorWrite(!1), aU.setAlphaMode(0), cU.render(!1), aU.setColorWrite(!0)
+             }
+           }
+           const HU = cU._renderingMesh;
+           !pU && HU._renderRunFollower(cU, aU) || cU.render(aU)
+ ... (1 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5985-L5986` → after: `L28268-L28308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28268-L28308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28268-L28308) · [Before (L5985-L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5985-L5986)

```diff
-       removeChild(mm) {
-         throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
+       static _StableSort(UU, pU, aU) {
+         for (let EU = 0; EU < pU; EU += 16) {
+           const cU = Math.min(EU + 16, pU);
+           for (let pU = EU + 1; pU < cU; pU++) {
+             const cU = UU[pU];
+             let XU = EU,
+               dU = pU;
+             for (; XU < dU;) {
+               const pU = XU + dU >>> 1;
+               aU(cU, UU[pU]) < 0 ? dU = pU : XU = pU + 1
+             }
+             for (let aU = pU; aU > XU; aU--) UU[aU] = UU[aU - 1];
+             UU[XU] = cU
+           }
+         }
+         if (!(pU <= 16)) {
+ ... (25 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5988-L5989` → after: `L28310-L28311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28310-L28311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28310-L28311) · [Before (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5988-L5989)

```diff
-       toString() {
-         return "RRNode"
+       static defaultTransparentSortCompare(UU, pU) {
+         return UU._alphaIndex > pU._alphaIndex ? 1 : UU._alphaIndex < pU._alphaIndex ? -1 : hU.backToFrontSortCompare(UU, pU)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5991-L5995` → after: `L28313-L28314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28313-L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28313-L28314) · [Before (L5991-L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5991-L5995)

```diff
-     }
-     class QO extends xO {
-       constructor() {
-         for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
-         super(xm), ga(this, "nodeType", 9), ga(this, "nodeName", "#document"), ga(this, "compatMode", "CSS1Compat"), ga(this, "RRNodeType", qX.Document), ga(this, "textContent", null), this.ownerDocument = this
+       static backToFrontSortCompare(UU, pU) {
+         return UU._distanceToCamera < pU._distanceToCamera ? 1 : UU._distanceToCamera > pU._distanceToCamera ? -1 : 0
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5997-L5998` → after: `L28316-L28317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28316-L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28316-L28317) · [Before (L5997-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L5997-L5998)

```diff
-       get documentElement() {
-         return this.childNodes.find((mm => mm.RRNodeType === qX.Element && "HTML" === mm.tagName)) || null
+       static frontToBackSortCompare(UU, pU) {
+         return UU._distanceToCamera < pU._distanceToCamera ? -1 : UU._distanceToCamera > pU._distanceToCamera ? 1 : 0
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6000-L6002` → after: `L28319-L28322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28319-L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28319-L28322) · [Before (L6000-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6000-L6002)

```diff
-       get body() {
-         var mm;
-         return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === qX.Element && "BODY" === mm.tagName))) || null
+       static PainterSortCompare(UU, pU) {
+         const aU = UU.getMesh(),
+           EU = pU.getMesh();
+         return aU.material && EU.material ? aU.material.uniqueId - EU.material.uniqueId : aU.uniqueId - EU.uniqueId
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6004-L6006` → after: `L28324-L28325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28324-L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28324-L28325) · [Before (L6004-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6004-L6006)

```diff
-       get head() {
-         var mm;
-         return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === qX.Element && "HEAD" === mm.tagName))) || null
+       prepare() {
+         this._opaqueSubMeshes.reset(), this._transparentSubMeshes.reset(), this._alphaTestSubMeshes.reset(), this._depthOnlySubMeshes.reset(), this._particleSystems.reset(), this.prepareSprites(), this._edgesRenderers.reset(), this._empty = !0
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6008-L6009` → after: `L28327-L28328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28327-L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28327-L28328) · [Before (L6008-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6008-L6009)

```diff
-       get implementation() {
-         return this
+       prepareSprites() {
+         this._spriteManagers.reset()
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6011-L6012` → after: `L28330-L28331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28330-L28331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28330-L28331) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6011-L6012)

```diff
-       get firstElementChild() {
-         return this.documentElement
+       dispose() {
+         this._opaqueSubMeshes.dispose(), this._transparentSubMeshes.dispose(), this._alphaTestSubMeshes.dispose(), this._depthOnlySubMeshes.dispose(), this._particleSystems.dispose(), this._spriteManagers.dispose(), this._edgesRenderers.dispose()
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6014-L6018` → after: `L28333-L28334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28333-L28334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28333-L28334) · [Before (L6014-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6014-L6018)

```diff
-       appendChild(mm) {
-         const xm = mm.RRNodeType;
-         if ((xm === qX.Element || xm === qX.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === xm))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${xm===qX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const Qm = KO(this, mm);
-         return Qm.parentElement = null, Qm
+       dispatch(UU, pU, aU) {
+         void 0 === pU && (pU = UU.getMesh()), void 0 === aU && (aU = UU.NpU()), null !== aU && void 0 !== aU && (aU.needAlphaBlendingForMesh(pU) ? this._transparentSubMeshes.push(UU) : aU.needAlphaTestingForMesh(pU) ? (aU.needDepthPrePass && !this.disableDepthPrePass && this._dep … [truncated]
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6020-L6024` → after: `L28336-L28337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28336-L28337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28336-L28337) · [Before (L6020-L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6020-L6024)

```diff
-       insertBefore(mm, xm) {
-         const Qm = mm.RRNodeType;
-         if ((Qm === qX.Element || Qm === qX.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Qm))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Qm===qX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const am = yO(this, mm, xm);
-         return am.parentElement = null, am
+       dispatchSprites(UU) {
+         this._spriteManagers.push(UU), this._empty = !1
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6026-L6027` → after: `L28339-L28340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28339-L28340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28339-L28340) · [Before (L6026-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6026-L6027)

```diff
-       removeChild(mm) {
-         return eO(this, mm)
+       dispatchParticles(UU) {
+         this._particleSystems.push(UU), this._empty = !1
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6029-L6030` → after: `L28342-L28352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28342-L28352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28342-L28352) · [Before (L6029-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6029-L6030)

```diff
-       open() {
-         this.firstChild = null, this.lastChild = null
+       _renderParticles(UU) {
+         if (0 === this._particleSystems.length) return;
+         const pU = this._scene.activeCamera;
+         this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+         for (let aU = 0; aU < this._particleSystems.length; aU++) {
+           const EU = this._particleSystems.data[aU];
+           if (0 === (pU && pU.layerMask & EU.layerMask)) continue;
+           const cU = EU.emitter;
+           cU.position && UU && -1 === UU.indexOf(cU) || this._scene._activeParticles.addCount(EU.render(), !1)
+         }
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6032-L6037` → after: `L28354-L28360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28354-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28354-L28360) · [Before (L6032-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6032-L6037)

```diff
-       close() {}
-       write(mm) {
-         let xm;
-         if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === mm ? xm = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === mm && (xm = "-//W3C//DTD HTML 4.0 Transitional//EN"), xm) {
-           const mm = this.createDocumentType("html", xm, "");
-           this.open(), this.appendChild(mm)
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const UU = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let pU = 0; pU < this._spriteManagers.length; pU++) {
+           const aU = this._spriteManagers.data[pU];
+           0 !== (UU && UU.layerMask & aU.layerMask) && aU.render()
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6040-L6041` → after: `L28364-L28369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28364-L28369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28364-L28369) · [Before (L6040-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6040-L6041)

```diff
-       createDocument(mm, xm, Qm) {
-         return new QO
+     }
+     hU._ZeroVector = cU.t.Zero();
+     class DU {}
+     class vU {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6043-L6045` → after: `L28371-L28373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28371-L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28371-L28373) · [Before (L6043-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6043-L6045)

```diff
-       createDocumentType(mm, xm, Qm) {
-         const am = new aO(mm, xm, Qm);
-         return am.ownerDocument = this, am
+       set disableDepthPrePass(UU) {
+         this._disableDepthPrePass = UU;
+         for (const pU of this._renderingGroups) pU.disableDepthPrePass = UU
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6047-L6049` → after: `L28375-L28376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28375-L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28375-L28376) · [Before (L6047-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6047-L6049)

```diff
-       createElement(mm) {
-         const xm = new XO(mm);
-         return xm.ownerDocument = this, xm
+       get maintainStateBetweenFrames() {
+         return this._maintainStateBetweenFrames
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6051-L6052` → after: `L28378-L28379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28378-L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28378-L28379) · [Before (L6051-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6051-L6052)

```diff
-       createElementNS(mm, xm) {
-         return this.createElement(xm)
+       set maintainStateBetweenFrames(UU) {
+         UU !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = UU, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6054-L6056` → after: `L28381-L28387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28381-L28387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28381-L28387) · [Before (L6054-L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6054-L6056)

```diff
-       createTextNode(mm) {
-         const xm = new gO(mm);
-         return xm.ownerDocument = this, xm
+       restoreDispachedFlags() {
+         for (const UU of this._scene.meshes)
+           if (UU.TpU)
+             for (const pU of UU.TpU) pU._wasDispatched = !1;
+         if (this._scene.spriteManagers)
+           for (const UU of this._scene.spriteManagers) UU._wasDispatched = !1;
+         for (const UU of this._scene.particleSystems) UU._wasDispatched = !1
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6058-L6060` → after: `L28389-L28441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28389-L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28389-L28441) · [Before (L6058-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6058-L6060)

```diff
-       createComment(mm) {
-         const xm = new YO(mm);
-         return xm.ownerDocument = this, xm
+       constructor(UU) {
+         this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderin … [truncated]
+         for (let pU = vU.MIN_RENDERINGGROUPS; pU < vU.MAX_RENDERINGGROUPS; pU++) this._autoClearDepthStencil[pU] = {
+           autoClear: !0,
+           depth: !0,
+           stencil: !0
+         }
+       }
+       get renderingGroups() {
+         return this._renderingGroups
+       }
+       getRenderingGroup(UU) {
+         const pU = UU || 0;
+         return this._prepareRenderingGroup(pU), this._renderingGroups[pU]
+       }
+       _clearDepthStencilBuffer() {
+ ... (37 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6062-L6064` → after: `L28443-L28448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28443-L28448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28443-L28448) · [Before (L6062-L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6062-L6064)

```diff
-       createCDATASection(mm) {
-         const xm = new vO(mm);
-         return xm.ownerDocument = this, xm
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let UU = vU.MIN_RENDERINGGROUPS; UU < vU.MAX_RENDERINGGROUPS; UU++) {
+             const pU = this._renderingGroups[UU];
+             pU && pU.prepare()
+           }
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6066-L6067` → after: `L28450-L28455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28450-L28455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28450-L28455) · [Before (L6066-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6066-L6067)

```diff
-       toString() {
-         return "RRDocument"
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let UU = vU.MIN_RENDERINGGROUPS; UU < vU.MAX_RENDERINGGROUPS; UU++) {
+             const pU = this._renderingGroups[UU];
+             pU && pU.prepareSprites()
+           }
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6069-L6072` → after: `L28457-L28458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28457-L28458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28457-L28458) · [Before (L6069-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6069-L6072)

```diff
-     }
-     class aO extends xO {
-       constructor(mm, xm, Qm) {
-         super(), ga(this, "nodeType", 10), ga(this, "RRNodeType", qX.DocumentType), ga(this, "name"), ga(this, "publicId"), ga(this, "systemId"), ga(this, "textContent", null), this.name = mm, this.publicId = xm, this.systemId = Qm, this.nodeName = mm
+       dispose() {
+         this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6074-L6075` → after: `L28460-L28464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28460-L28464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28460-L28464) · [Before (L6074-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6074-L6075)

```diff
-       toString() {
-         return "RRDocumentType"
+       freeRenderingGroups() {
+         for (let UU = vU.MIN_RENDERINGGROUPS; UU < vU.MAX_RENDERINGGROUPS; UU++) {
+           const pU = this._renderingGroups[UU];
+           pU && pU.dispose()
+         }
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6077-L6080` → after: `L28466-L28467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28466-L28467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28466-L28467) · [Before (L6077-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6077-L6080)

```diff
-     }
-     class XO extends xO {
-       constructor(mm) {
-         super(), ga(this, "nodeType", 1), ga(this, "RRNodeType", qX.Element), ga(this, "tagName"), ga(this, "attributes", {}), ga(this, "shadowRoot", null), ga(this, "scrollLeft"), ga(this, "scrollTop"), this.tagName = mm.toUpperCase(), this.nodeName = mm.toUpperCase()
+       _prepareRenderingGroup(UU) {
+         void 0 === this._renderingGroups[UU] && (this._renderingGroups[UU] = new hU(UU, this._scene, this._customOpaqueSortCompareFn[UU], this._customAlphaTestSortCompareFn[UU], this._customTransparentSortCompareFn[UU]), this._renderingGroups[UU].disableDepthPrePass = this._disab … [truncated]
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6082-L6084` → after: `L28469-L28470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28469-L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28469-L28470) · [Before (L6082-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6082-L6084)

```diff
-       get textContent() {
-         let mm = "";
-         return this.childNodes.forEach((xm => mm += xm.textContent)), mm
+       dispatchSprites(UU) {
+         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchSprites(UU))
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6086-L6087` → after: `L28472-L28473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28472-L28473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28472-L28473) · [Before (L6086-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6086-L6087)

```diff
-       set textContent(mm) {
-         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(mm))
+       dispatchParticles(UU) {
+         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchParticles(UU))
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6089-L6092` → after: `L28475-L28476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28475-L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28475-L28476) · [Before (L6089-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6089-L6092)

```diff
-       get classList() {
-         return new cO(this.attributes.class, (mm => {
-           this.attributes.class = mm
-         }))
+       dispatch(UU, pU, aU) {
+         void 0 === pU && (pU = UU.getMesh()), this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(pU.renderingGroupId).dispatch(UU, pU, aU))
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6094-L6095` → after: `L28478-L28485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28478-L28485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28478-L28485) · [Before (L6094-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6094-L6095)

```diff
-       get id() {
-         return this.attributes.id || ""
+       setRenderingOrder(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         if (this._customOpaqueSortCompareFn[UU] = pU, this._customAlphaTestSortCompareFn[UU] = aU, this._customTransparentSortCompareFn[UU] = EU, this._renderingGroups[UU]) {
+           const pU = this._renderingGroups[UU];
+           pU.opaqueSortCompareFn = this._customOpaqueSortCompareFn[UU], pU.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[UU], pU.transparentSortCompareFn = this._customTransparentSortCompareFn[UU]
+         }
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6097-L6098` → after: `L28487-L28494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28487-L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28487-L28494) · [Before (L6097-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6097-L6098)

```diff
-       get className() {
-         return this.attributes.class || ""
+       setRenderingAutoClearDepthStencil(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._autoClearDepthStencil[UU] = {
+           autoClear: pU,
+           depth: aU,
+           stencil: EU
+         }
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6100-L6121` → after: `L28496-L28497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28496-L28497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28496-L28497) · [Before (L6100-L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6100-L6121)

```diff
-       get style() {
-         const mm = this.attributes.style ? function(mm) {
-             const xm = {},
-               Qm = /:(.+)/;
-             return mm.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(mm) {
-               if (mm) {
-                 const am = mm.split(Qm);
-                 am.length > 1 && (xm[RX(am[0].trim())] = am[1].trim())
-               }
-             })), xm
-           }(this.attributes.style) : {},
-           xm = /\B([A-Z])/g;
-         return mm.setProperty = (Qm, am, Xm) => {
-           if (xm.test(Qm)) return;
-           const Om = RX(Qm);
-           am ? mm[Om] = am : delete mm[Om], "important" === Xm && (mm[Om] += " !important"), this.attributes.style = zX(mm)
- ... (6 more removed lines; see GitHub link above)
+       getAutoClearDepthStencilSetup(UU) {
+         return this._autoClearDepthStencil[UU]
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6123-L6124` → after: `L28499-L28508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28499-L28508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28499-L28508) · [Before (L6123-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6123-L6124)

```diff
-       getAttribute(mm) {
-         return void 0 === this.attributes[mm] ? null : this.attributes[mm]
+     }
+     vU.MAX_RENDERINGGROUPS = 4, vU.MIN_RENDERINGGROUPS = 0, vU.AUTOCLEAR = !0
+   },
+   44382: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU
+     });
+     class EU {
+       constructor(UU) {
+         this._supportBlendParametersPerTarget = UU, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6126-L6127` → after: `L28510-L28511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28510-L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28510-L28511) · [Before (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6126-L6127)

```diff
-       setAttribute(mm, xm) {
-         this.attributes[mm] = xm
+       get isDirty() {
+         return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6129-L6130` → after: `L28513-L28514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28513-L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28513-L28514) · [Before (L6129-L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6129-L6130)

```diff
-       setAttributeNS(mm, xm, Qm) {
-         this.setAttribute(xm, Qm)
+       get alphaBlend() {
+         return this._numTargetEnabled > 0
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6132-L6133` → after: `L28516-L28517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28516-L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28516-L28517) · [Before (L6132-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6132-L6133)

```diff
-       removeAttribute(mm) {
-         delete this.attributes[mm]
+       set alphaBlend(UU) {
+         this.setAlphaBlend(UU)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6135-L6136` → after: `L28519-L28521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28519-L28521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28519-L28521) · [Before (L6135-L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6135-L6136)

```diff
-       appendChild(mm) {
-         return KO(this, mm)
+       setAlphaBlend(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this._alphaBlend[pU] !== UU && (UU ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[pU] = UU, this._isAlphaBlendDirty = !0)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6138-L6139` → after: `L28523-L28524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28523-L28524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28523-L28524) · [Before (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6138-L6139)

```diff
-       insertBefore(mm, xm) {
-         return yO(this, mm, xm)
+       setAlphaBlendConstants(UU, pU, aU, EU) {
+         this._blendConstants[0] === UU && this._blendConstants[1] === pU && this._blendConstants[2] === aU && this._blendConstants[3] === EU || (this._blendConstants[0] = UU, this._blendConstants[1] = pU, this._blendConstants[2] = aU, this._blendConstants[3] = EU, this._isBlendCo … [truncated]
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6141-L6142` → after: `L28526-L28528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28526-L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28526-L28528) · [Before (L6141-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6141-L6142)

```diff
-       removeChild(mm) {
-         return eO(this, mm)
+       setAlphaBlendFunctionParameters(UU, pU, aU, EU) {
+         const cU = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
+         this._blendFunctionParameters[cU + 0] === UU && this._blendFunctionParameters[cU + 1] === pU && this._blendFunctionParameters[cU + 2] === aU && this._blendFunctionParameters[cU + 3] === EU || (this._blendFunctionParameters[cU + 0] = UU, this._blendFunctionParameters[cU +  … [truncated]
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6144-L6146` → after: `L28530-L28532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28530-L28532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28530-L28532) · [Before (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6144-L6146)

```diff
-       attachShadow(mm) {
-         const xm = this.ownerDocument.createElement("SHADOWROOT");
-         return this.shadowRoot = xm, xm
+       setAlphaEquationParameters(UU, pU) {
+         const aU = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
+         this._blendEquationParameters[aU + 0] === UU && this._blendEquationParameters[aU + 1] === pU || (this._blendEquationParameters[aU + 0] = UU, this._blendEquationParameters[aU + 1] = pU, this._isBlendEquationParametersDirty = !0)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6148-L6149` → after: `L28534-L28569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28534-L28569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28534-L28569) · [Before (L6148-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6148-L6149)

```diff
-       dispatchEvent(mm) {
-         return !0
+       reset() {
+         this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this. … [truncated]
+       }
+       apply(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._numTargets !== pU && (this._numTargets = pU, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== aU && (this._blendDisabledTargetsMask = aU, this._isAlphaBlendDirty = !0), !this.isDirty) return;
+         if (this._isBlendConstantsDirty && (UU.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === pU || !this._supportBlendParametersPerTarget) {
+           if (this._isAlphaBlendDirty) {
+             if (pU > 1 && 0 !== aU && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
+             this._alphaBlend[0] && 0 === (1 & aU) ? UU.enable(UU.BLEND) : UU.disable(UU.BLEND), this._isAlphaBlendDirty = !1
+           }
+           return this._isBlendFunctionParametersDirty && (UU.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEq … [truncated]
+         }
+         const EU = UU;
+         if (this._isAlphaBlendDirty) {
+ ... (20 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6151-L6154` → after: `L28571-L28637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28571-L28637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28571-L28637) · [Before (L6151-L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6151-L6154)

```diff
-       toString() {
-         let mm = "";
-         for (const xm in this.attributes) mm += `${xm}="${this.attributes[xm]}" `;
-         return `${this.tagName} ${mm}`
+       setAlphaMode(UU, pU) {
+         let aU = 32774;
+         switch (UU) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, pU);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, pU);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, pU);
+             break;
+           case 6:
+ ... (51 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6157` → after: `L28640-L29062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R28640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L28640-L29062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L28640-L29062) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6157)

```diff
-     class OO extends XO {
+   },
+   44679: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => vU
+     });
+     var EU = aU(44491),
+       cU = aU(44459),
+       XU = aU(44496),
+       dU = aU(44295),
+       HU = aU(44300),
+       sU = aU(44350),
+       hU = aU(44509);
+     class DU {
+       constructor() {
+         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new dU.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+       }
+ ... (407 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6159` → after: `L29064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29064) · [Before (L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6159)

```diff
-         super(...arguments), ga(this, "currentTime"), ga(this, "volume"), ga(this, "paused"), ga(this, "muted"), ga(this, "playbackRate"), ga(this, "loop")
+         this._count = 0, this._data = {}
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6161-L6162` → after: `L29066-L29067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29066-L29067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29066-L29067) · [Before (L6161-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6161-L6162)

```diff
-       attachShadow(mm) {
-         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
+       qUU(UU) {
+         this.clear(), UU.forEach(((UU, pU) => this.add(UU, pU)))
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6164-L6165` → after: `L29069-L29071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29069-L29071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29069-L29071) · [Before (L6164-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6164-L6165)

```diff
-       play() {
-         this.paused = !1
+       get(UU) {
+         const pU = this._data[UU];
+         if (void 0 !== pU) return pU
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6167-L6168` → after: `L29073-L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29073-L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29073-L29075) · [Before (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6167-L6168)

```diff
-       pause() {
-         this.paused = !0
+       getOrAddWithFactory(UU, pU) {
+         let aU = this.get(UU);
+         return void 0 !== aU || (aU = pU(UU), aU && this.add(UU, aU)), aU
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6170-L6173` → after: `L29077-L29079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29077-L29079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29077-L29079) · [Before (L6170-L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6170-L6173)

```diff
-     }
-     class nO extends XO {
-       constructor() {
-         super(...arguments), ga(this, "tagName", "DIALOG"), ga(this, "nodeName", "DIALOG")
+       getOrAdd(UU, pU) {
+         const aU = this.get(UU);
+         return void 0 !== aU ? aU : (this.add(UU, pU), pU)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6175-L6176` → after: `L29081-L29082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29081-L29082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29081-L29082) · [Before (L6175-L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6175-L6176)

```diff
-       get isModal() {
-         return "modal" === this.getAttribute("rr_open_mode")
+       contains(UU) {
+         return void 0 !== this._data[UU]
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6178-L6179` → after: `L29084-L29085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29084-L29085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29084-L29085) · [Before (L6178-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6178-L6179)

```diff
-       get open() {
-         return null !== this.getAttribute("open")
+       add(UU, pU) {
+         return void 0 === this._data[UU] && (this._data[UU] = pU, ++this._count, !0)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6181-L6182` → after: `L29087-L29088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29087-L29088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29087-L29088) · [Before (L6181-L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6181-L6182)

```diff
-       close() {
-         this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
+       set(UU, pU) {
+         return void 0 !== this._data[UU] && (this._data[UU] = pU, !0)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6184-L6185` → after: `L29090-L29092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29090-L29092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29090-L29092) · [Before (L6184-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6184-L6185)

```diff
-       show() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
+       getAndRemove(UU) {
+         const pU = this.get(UU);
+         return void 0 !== pU ? (delete this._data[UU], --this._count, pU) : null
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6187-L6188` → after: `L29094-L29095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29094-L29095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29094-L29095) · [Before (L6187-L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6187-L6188)

```diff
-       showModal() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
+       remove(UU) {
+         return !!this.contains(UU) && (delete this._data[UU], --this._count, !0)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6190-L6193` → after: `L29097-L29098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29097-L29098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29097-L29098) · [Before (L6190-L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6190-L6193)

```diff
-     }
-     class gO extends xO {
-       constructor(mm) {
-         super(), ga(this, "nodeType", 3), ga(this, "nodeName", "#text"), ga(this, "RRNodeType", qX.Text), ga(this, "data"), this.data = mm
+       clear() {
+         this._data = {}, this._count = 0
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6195-L6196` → after: `L29100-L29101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29100-L29101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29100-L29101) · [Before (L6195-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6195-L6196)

```diff
-       get textContent() {
-         return this.data
+       get count() {
+         return this._count
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6198-L6199` → after: `L29103-L29106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29103-L29106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29103-L29106) · [Before (L6198-L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6198-L6199)

```diff
-       set textContent(mm) {
-         this.data = mm
+       forEach(UU) {
+         for (const pU in this._data) {
+           UU(pU, this._data[pU])
+         }
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6201-L6202` → after: `L29108-L29113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29108-L29113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29108-L29113) · [Before (L6201-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6201-L6202)

```diff
-       toString() {
-         return `RRText text=${JSON.stringify(this.data)}`
+       first(UU) {
+         for (const pU in this._data) {
+           const aU = UU(pU, this._data[pU]);
+           if (aU) return aU
+         }
+         return null
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6205-L6207` → after: `L29116-L29123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29116-L29123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29116-L29123) · [Before (L6205-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6205-L6207)

```diff
-     class YO extends xO {
-       constructor(mm) {
-         super(), ga(this, "nodeType", 8), ga(this, "nodeName", "#comment"), ga(this, "RRNodeType", qX.Comment), ga(this, "data"), this.data = mm
+     var hU = aU(44514),
+       DU = aU(44459),
+       vU = aU(44595),
+       AU = aU(44601),
+       nU = aU(44610);
+     class MU {
+       constructor(UU, pU, aU, EU, cU, XU) {
+         this.source = UU, this.pointerX = pU, this.pointerY = aU, this.meshUnderPointer = EU, this.sourceEvent = cU, this.additionalData = XU
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6209-L6210` → after: `L29125-L29127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29125-L29127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29125-L29127) · [Before (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6209-L6210)

```diff
-       get textContent() {
-         return this.data
+       static CreateNew(UU, pU, aU) {
+         const EU = UU.CpU();
+         return new MU(UU, EU.pointerX, EU.pointerY, EU.meshUnderPointer || UU, pU, aU)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6212-L6213` → after: `L29129-L29130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29129-L29130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29129-L29130) · [Before (L6212-L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6212-L6213)

```diff
-       set textContent(mm) {
-         this.data = mm
+       static CreateNewFromSprite(UU, pU, aU, EU) {
+         return new MU(UU, pU.pointerX, pU.pointerY, pU.meshUnderPointer, aU, EU)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6215-L6216` → after: `L29132-L29136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29132-L29136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29132-L29136) · [Before (L6215-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6215-L6216)

```diff
-       toString() {
-         return `RRComment text=${JSON.stringify(this.data)}`
+       static CreateNewFromScene(UU, pU) {
+         return new MU(null, UU.pointerX, UU.pointerY, UU.meshUnderPointer, pU)
+       }
+       static CreateNewFromPrimitive(UU, pU, aU, EU) {
+         return new MU(UU, pU.x, pU.y, null, aU, EU)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6219-L6221` → after: `L29139-L29149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29139-L29149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29139-L29149) · [Before (L6219-L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6219-L6221)

```diff
-     class vO extends xO {
-       constructor(mm) {
-         super(), ga(this, "nodeName", "#cdata-section"), ga(this, "nodeType", 4), ga(this, "RRNodeType", qX.CDATA), ga(this, "data"), this.data = mm
+     var KU = aU(44619),
+       VU = aU(44623),
+       bU = aU(44631),
+       CU = aU(44635),
+       rU = aU(44331),
+       TU = aU(44300),
+       fU = aU(44350),
+       WU = aU(44638);
+     class qU {
+       constructor() {
+         this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6223-L6224` → after: `L29151-L29154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29151-L29154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29151-L29154) · [Before (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6223-L6224)

```diff
-       get textContent() {
-         return this.data
+       static get HasTriggers() {
+         for (const UU in qU.Triggers)
+           if (Object.prototype.hasOwnProperty.call(qU.Triggers, UU)) return !0;
+         return !1
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6226-L6227` → after: `L29156-L29161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29156-L29161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29156-L29161) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6226-L6227)

```diff
-       set textContent(mm) {
-         this.data = mm
+       static get HasPickTriggers() {
+         for (const UU in qU.Triggers)
+           if (Object.prototype.hasOwnProperty.call(qU.Triggers, UU)) {
+             const pU = parseInt(UU);
+             if (pU >= 1 && pU <= 7) return !0
+           } return !1
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6229-L6230` → after: `L29163-L29167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29163-L29167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29163-L29167) · [Before (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6229-L6230)

```diff
-       toString() {
-         return `RRCDATASection data=${JSON.stringify(this.data)}`
+       static HasSpecificTrigger(UU) {
+         for (const pU in qU.Triggers)
+           if (Object.prototype.hasOwnProperty.call(qU.Triggers, pU)) {
+             if (parseInt(pU) === UU) return !0
+           } return !1
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6234-L6541` → after: `L29195-L29204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29195-L29204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29195-L29204) · [Before (L6234-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6234-L6541)

```diff
-       constructor(mm, xm) {
-         var Qm = this;
-         if (ga(this, "onChange"), ga(this, "classes", []), ga(this, "add", (function() {
-             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
-             for (const Xm of xm) {
-               const mm = String(Xm);
-               Qm.classes.indexOf(mm) >= 0 || Qm.classes.push(mm)
-             }
-             Qm.onChange && Qm.onChange(Qm.classes.join(" "))
-           })), ga(this, "remove", (function() {
-             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
-             Qm.classes = Qm.classes.filter((mm => -1 === xm.indexOf(mm))), Qm.onChange && Qm.onChange(Qm.classes.join(" "))
-           })), mm) {
-           const xm = mm.trim().split(/\s+/);
-           this.classes.push(...xm)
-         }
- ... (292 more removed lines; see GitHub link above)
+       static CreateDeviceEvent(UU, pU, aU, EU, cU, XU, dU) {
+         switch (UU) {
+           case lU.Keyboard:
+             return this._CreateKeyboardEvent(aU, EU, cU, XU);
+           case lU.Mouse:
+             if (aU === RU.MouseWheelX || aU === RU.MouseWheelY || aU === RU.MouseWheelZ) return this._CreateWheelEvent(UU, pU, aU, EU, cU, XU);
+           case lU.Touch:
+             return this._CreatePointerEvent(UU, pU, aU, EU, cU, XU, dU);
+           default:
+             throw `Unable to generate event for device ${lU[UU]}`
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6580-L6582` → after: `L29207-L29211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29207-L29211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29207-L29211) · [Before (L6580-L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6580-L6582)

```diff
-       createDocumentType(mm, xm, Qm) {
-         const am = new kO(mm, xm, Qm);
-         return am.ownerDocument = this, am
+       static _CreatePointerEvent(UU, pU, aU, EU, cU, XU, dU) {
+         const HU = this._CreateMouseEvent(UU, pU, aU, EU, cU, XU);
+         UU === lU.Mouse ? (HU.deviceType = lU.Mouse, HU.pointerId = 1, HU.pointerType = "mouse") : (HU.deviceType = lU.Touch, HU.pointerId = dU ?? pU, HU.pointerType = "touch");
+         let sU = 0;
+         return sU += cU.pollInput(UU, pU, RU.LeftClick), sU += 2 * cU.pollInput(UU, pU, RU.RightClick), sU += 4 * cU.pollInput(UU, pU, RU.MiddleClick), HU.buttons = sU, aU === RU.Move ? HU.type = "pointermove" : aU >= RU.LeftClick && aU <= RU.RightClick && (HU.type = 1 === EU ? " … [truncated]
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6584-L6593` → after: `L29213-L29217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29213-L29217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29213-L29217) · [Before (L6584-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6584-L6593)

```diff
-       createElement(mm) {
-         const xm = mm.toUpperCase();
-         let Qm;
-         switch (xm) {
-           case "AUDIO":
-           case "VIDEO":
-             Qm = new SO(xm);
-             break;
-           case "IFRAME":
-             Qm = new sO(xm, this.mirror);
+       static _CreateWheelEvent(UU, pU, aU, EU, cU, XU) {
+         const dU = this._CreateMouseEvent(UU, pU, aU, EU, cU, XU);
+         switch (dU.pointerId = 1, dU.type = "wheel", dU.deltaMode = BU.c.DOM_DELTA_PIXEL, dU.deltaX = 0, dU.deltaY = 0, dU.deltaZ = 0, aU) {
+           case RU.MouseWheelX:
+             dU.deltaX = EU;
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6595-L6596` → after: `L29219-L29220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29219-L29220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29219-L29220) · [Before (L6595-L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6595-L6596)

```diff
-           case "CANVAS":
-             Qm = new rO(xm);
+           case RU.MouseWheelY:
+             dU.deltaY = EU;
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6598-L6605` → after: `L29222-L29223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29222-L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29222-L29223) · [Before (L6598-L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6598-L6605)

```diff
-           case "STYLE":
-             Qm = new dO(xm);
-             break;
-           case "DIALOG":
-             Qm = new TO(xm);
-             break;
-           default:
-             Qm = new oO(xm)
+           case RU.MouseWheelZ:
+             dU.deltaZ = EU
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6607-L6625` → after: `L29225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29225) · [Before (L6607-L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6607-L6625)

```diff
-         return Qm.ownerDocument = this, Qm
-       }
-       createComment(mm) {
-         const xm = new fO(mm);
-         return xm.ownerDocument = this, xm
-       }
-       createCDATASection(mm) {
-         const xm = new hO(mm);
-         return xm.ownerDocument = this, xm
-       }
-       createTextNode(mm) {
-         const xm = new GO(mm);
-         return xm.ownerDocument = this, xm
-       }
-       destroyTree() {
-         this.firstChild = null, this.lastChild = null, this.mirror.reset()
- ... (3 more removed lines; see GitHub link above)
+         return dU
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6627-L6631` → after: `L29227-L29249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29227-L29249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29227-L29249) · [Before (L6627-L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6627-L6631)

```diff
-     }
-     const kO = aO;
-     class oO extends XO {
-       constructor() {
-         super(...arguments), ga(this, "inputData", null), ga(this, "scrollData", null)
+       static _CreateMouseEvent(UU, pU, aU, EU, cU, XU) {
+         const dU = this._CreateEvent(XU),
+           HU = cU.pollInput(UU, pU, RU.Horizontal),
+           sU = cU.pollInput(UU, pU, RU.Vertical);
+         return XU ? (dU.movementX = 0, dU.movementY = 0, dU.offsetX = dU.movementX - XU.getBoundingClientRect().x, dU.offsetY = dU.movementY - XU.getBoundingClientRect().y) : (dU.movementX = cU.pollInput(UU, pU, 10), dU.movementY = cU.pollInput(UU, pU, 11), dU.offsetX = 0, dU.off … [truncated]
+       }
+       static _CreateKeyboardEvent(UU, pU, aU, EU) {
+         const cU = this._CreateEvent(EU);
+         return this._CheckNonCharacterKeys(cU, aU), cU.deviceType = lU.Keyboard, cU.deviceSlot = 0, cU.inputIndex = UU, cU.type = 1 === pU ? "keydown" : "keyup", cU.key = String.fromCharCode(UU), cU.keyCode = UU, cU
+       }
+       static _CheckNonCharacterKeys(UU, pU) {
+         const aU = pU.isDeviceAvailable(lU.Keyboard),
+           EU = aU && 1 === pU.pollInput(lU.Keyboard, 0, 18),
+           cU = aU && 1 === pU.pollInput(lU.Keyboard, 0, 17),
+           XU = aU && (1 === pU.pollInput(lU.Keyboard, 0, 91) || 1 === pU.pollInput(lU.Keyboard, 0, 92) || 1 === pU.pollInput(lU.Keyboard, 0, 93)),
+           dU = aU && 1 === pU.pollInput(lU.Keyboard, 0, 16);
+ ... (7 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6634-L6638` → after: `L29252-L29257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29252-L29257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29252-L29257) · [Before (L6634-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6634-L6638)

```diff
-     class SO extends OO {}
-     class TO extends nO {}
-     class rO extends oO {
-       constructor() {
-         super(...arguments), ga(this, "rr_dataURL", null), ga(this, "canvasMutations", [])
+     class YU {
+       constructor(UU, pU, aU) {
+         this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(UU, pU, ((UU, pU, EU, cU) => {
+           const XU = uU.CreateDeviceEvent(UU, pU, EU, cU, this);
+           aU(UU, pU, XU)
+         })) : this._createDummyNativeInput()
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6640-L6641` → after: `L29259-L29260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29259-L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29259-L29260) · [Before (L6640-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6640-L6641)

```diff
-       getContext() {
-         return null
+       pollInput(UU, pU, aU) {
+         return this._nativeInput.pollInput(UU, pU, aU)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6643-L6646` → after: `L29262-L29263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29262-L29263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29262-L29263) · [Before (L6643-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6643-L6646)

```diff
-     }
-     class dO extends oO {
-       constructor() {
-         super(...arguments), ga(this, "rules", [])
+       isDeviceAvailable(UU) {
+         return UU === lU.Mouse || UU === lU.Touch
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6648-L6651` → after: `L29265-L29266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29265-L29266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29265-L29266) · [Before (L6648-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6648-L6651)

```diff
-     }
-     class sO extends oO {
-       constructor(mm, xm) {
-         super(mm), ga(this, "contentDocument", new ZO), this.contentDocument.mirror = xm
+       dispose() {
+         this._nativeInput.dispose()
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6653-L6680` → after: `L29268-L29272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29268-L29272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29268-L29272) · [Before (L6653-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6653-L6680)

```diff
-     }
-     const GO = gO,
-       fO = YO,
-       hO = vO;
- 
-     function UO(mm, xm, Qm, am) {
-       let Xm;
-       switch (mm.nodeType) {
-         case FO.DOCUMENT_NODE:
-           am && "IFRAME" === am.nodeName ? Xm = am.contentDocument : (Xm = xm, Xm.compatMode = mm.compatMode);
-           break;
-         case FO.DOCUMENT_TYPE_NODE: {
-           const Qm = mm;
-           Xm = xm.createDocumentType(Qm.name, Qm.publicId, Qm.systemId);
-           break
-         }
- ... (12 more removed lines; see GitHub link above)
+       _createDummyNativeInput() {
+         return {
+           pollInput: () => 0,
+           isDeviceAvailable: () => !1,
+           dispose: () => {}
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6719-L6731` → after: `L29278-L29281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29278-L29281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29278-L29281) · [Before (L6719-L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6719-L6731)

```diff
-       constructor() {
-         ga(this, "idNodeMap", new Map), ga(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(mm) {
-         var xm;
-         if (!mm) return -1;
-         return (null == (xm = this.getMeta(mm)) ? void 0 : xm.id) ?? -1
-       }
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
-       }
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       constructor(UU, pU, aU, cU) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = EU.g.IsSafari(), this._usingMacOs = (0, rU.i)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = UU => {}, this._keyboardUpEvent = UU => {}, this._k … [truncated]
+           this._enableEvents()
+         })
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6733-L6734` → after: `L29283-L29309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29283-L29309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29283-L29309) · [Before (L6733-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6733-L6734)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       pollInput(UU, pU, aU) {
+         const cU = this._inputs[UU][pU];
+         if (!cU) throw `Unable to find device ${lU[UU]}`;
+         UU >= lU.DualShock && UU <= lU.DualSense && this._updateDevice(UU, pU, aU);
+         const XU = cU[aU];
+         if (void 0 === XU) throw `Unable to find input ${aU} for device ${lU[UU]} in slot ${pU}`;
+         return aU === RU.Move && EU.g.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), XU
+       }
+       isDeviceAvailable(UU) {
+         return void 0 !== this._inputs[UU]
+       }
+       dispose() {
+         this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
+       }
+       _enableEvents() {
+         const UU = this?._engine.getInputElement();
+ ... (11 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6736-L6738` → after: `L29311-L29312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29311-L29312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29311-L29312) · [Before (L6736-L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6736-L6738)

```diff
-       removeNodeFromMap(mm) {
-         const xm = this.getId(mm);
-         this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6740-L6741` → after: `L29314-L29319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29314-L29319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29314-L29319) · [Before (L6740-L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6740-L6741)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const UU = navigator.getGamepads();
+           for (const pU of UU) pU && this._addGamePad(pU)
+         }
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(lU.Mouse, 0, 0, 0)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6743-L6744` → after: `L29321-L29324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29321-L29324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29321-L29324) · [Before (L6743-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6743-L6744)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       _addGamePad(UU) {
+         const pU = this._getGamepadDeviceType(UU.id),
+           aU = UU.index;
+         this._gamepads = this._gamepads || new Array(UU.index + 1), this._registerDevice(pU, aU, UU.buttons.length + UU.axes.length), this._gamepads[aU] = pU
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6746-L6748` → after: `L29326-L29329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29326-L29329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29326-L29329) · [Before (L6746-L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6746-L6748)

```diff
-       add(mm, xm) {
-         const Qm = xm.id;
-         this.idNodeMap.set(Qm, mm), this.nodeMetaMap.set(mm, xm)
+       _addPointerDevice(UU, pU, aU, EU) {
+         this._pointerActive || (this._pointerActive = !0), this._registerDevice(UU, pU, NU);
+         const cU = this._inputs[UU][pU];
+         cU[0] = aU, cU[1] = EU
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6750-L6754` → after: `L29331-L29335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29331-L29335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29331-L29335) · [Before (L6750-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6750-L6754)

```diff
-       replace(mm, xm) {
-         const Qm = this.getNode(mm);
-         if (Qm) {
-           const mm = this.nodeMetaMap.get(Qm);
-           mm && this.nodeMetaMap.set(xm, mm)
+       _registerDevice(UU, pU, aU) {
+         if (void 0 === pU) throw `Unable to register device ${lU[UU]} to undefined slot.`;
+         if (this._inputs[UU] || (this._inputs[UU] = {}), !this._inputs[UU][pU]) {
+           const EU = new Array(aU);
+           EU.fill(0), this._inputs[UU][pU] = EU, this._onDeviceConnected(UU, pU)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6758-L6759` → after: `L29338-L29339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29338-L29339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29338-L29339) · [Before (L6758-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6758-L6759)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       _unregisterDevice(UU, pU) {
+         this._inputs[UU][pU] && (delete this._inputs[UU][pU], this._onDeviceDisconnected(UU, pU))
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6761-L6776` → after: `L29341-L29495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29341-L29495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29341-L29495) · [Before (L6761-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6761-L6776)

```diff
-     }
- 
-     function IO(mm, xm) {
-       switch (mm.RRNodeType) {
-         case qX.Document:
-           return {
-             id: xm, type: mm.RRNodeType, childNodes: []
-           };
-         case qX.DocumentType: {
-           const Qm = mm;
-           return {
-             id: xm,
-             type: mm.RRNodeType,
-             name: Qm.name,
-             publicId: Qm.publicId,
-             systemId: Qm.systemId
+       _handleKeyActions() {
+         this._keyboardDownEvent = UU => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(lU.Keyboard, 0, 255));
+           const pU = this._inputs[lU.Keyboard][0];
+           if (pU) {
+             pU[UU.keyCode] = 1;
+             const aU = UU;
+             aU.inputIndex = UU.keyCode, this._usingMacOs && UU.metaKey && "Meta" !== UU.key && (this._metaKeys.includes(UU.keyCode) || this._metaKeys.push(UU.keyCode)), this._onInputChanged(lU.Keyboard, 0, aU)
+           }
+         }, this._keyboardUpEvent = UU => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(lU.Keyboard, 0, 255));
+           const pU = this._inputs[lU.Keyboard][0];
+           if (pU) {
+             pU[UU.keyCode] = 0;
+             const aU = UU;
+             if (aU.inputIndex = UU.keyCode, this._usingMacOs && "Meta" === UU.key && this._metaKeys.length > 0) {
+ ... (139 more added lines; see GitHub link above)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6778-L6790` → after: `L29497-L29504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29497-L29504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29497-L29504) · [Before (L6778-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6778-L6790)

```diff
-         }
-         case qX.Element:
-           return {
-             id: xm, type: mm.RRNodeType, tagName: mm.tagName.toLowerCase(), attributes: {}, childNodes: []
-           };
-         case qX.Text:
-         case qX.Comment:
-           return {
-             id: xm, type: mm.RRNodeType, textContent: mm.textContent || ""
-           };
-         case qX.CDATA:
-           return {
-             id: xm, type: mm.RRNodeType, textContent: ""
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = UU => {
+           UU.buttons > 1 && this._pointerCancelEvent(UU)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(lU.Mouse)) {
+             const UU = this._inputs[lU.Mouse][0];
+             UU[RU.MouseWheelX] = 0, UU[RU.MouseWheelY] = 0, UU[RU.MouseWheelZ] = 0
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6793-L6869` → after: `L29508-L29515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29508-L29515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29508-L29515) · [Before (L6793-L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6793-L6869)

```diff
-     }
-     const EO = {
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       BO = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       pO = {},
-       lO = {};
- 
- ... (61 more removed lines; see GitHub link above)
+       _handleGamepadActions() {
+         this._gamepadConnectedEvent = UU => {
+           this._addGamePad(UU.gamepad)
+         }, this._gamepadDisconnectedEvent = UU => {
+           if (this._gamepads) {
+             const pU = this._getGamepadDeviceType(UU.gamepad.id),
+               aU = UU.gamepad.index;
+             this._unregisterDevice(pU, aU), delete this._gamepads[aU]
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6871-L6872` → after: `L29517-L29523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29517-L29523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29517-L29523) · [Before (L6871-L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6871-L6872)

```diff
-         })), mm[xm] = Xm, () => {
-           mm[xm] = am
+         }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
+       }
+       _updateDevice(UU, pU, aU) {
+         const EU = navigator.getGamepads()[pU];
+         if (EU && UU === this._gamepads[pU]) {
+           const cU = this._inputs[UU][pU];
+           aU >= EU.buttons.length ? cU[aU] = EU.axes[aU - EU.buttons.length].valueOf() : cU[aU] = EU.buttons[aU].value
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6877-L6951` → after: `L29526-L29527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29526-L29527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29526-L29527) · [Before (L6877-L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6877-L6951)

```diff
-     }
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (LO = () => (new Date).getTime());
-     const RO = {
-       ownerDocument: function(mm) {
-         return WO("Node", mm, "ownerDocument")
-       },
-       childNodes: function(mm) {
-         return WO("Node", mm, "childNodes")
-       },
-       parentNode: function(mm) {
-         return WO("Node", mm, "parentNode")
-       },
-       parentElement: function(mm) {
-         return WO("Node", mm, "parentElement")
-       },
-       textContent: function(mm) {
- ... (59 more removed lines; see GitHub link above)
+       _getGamepadDeviceType(UU) {
+         return -1 !== UU.indexOf("054c") ? -1 !== UU.indexOf("0ce6") ? lU.DualSense : lU.DualShock : -1 !== UU.indexOf("Xbox One") || -1 !== UU.search("Xbox 360") || -1 !== UU.search("xinput") || -1 !== UU.indexOf("045e") && -1 === UU.indexOf("Surface Dock") ? lU.Xbox : -1 !== UU … [truncated]
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6953-L6967` → after: `L29529-L29531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29529-L29531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29529-L29531) · [Before (L6953-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6953-L6967)

```diff
-     };
- 
-     function Qn(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         am = null,
-         Xm = 0;
-       return function() {
-         for (var Om = arguments.length, nm = new Array(Om), gm = 0; gm < Om; gm++) nm[gm] = arguments[gm];
-         const Ym = Date.now();
-         Xm || !1 !== Qm.leading || (Xm = Ym);
-         const cm = xm - (Ym - Xm),
-           Km = this;
-         cm <= 0 || cm > xm ? (am && (clearTimeout(am), am = null), Xm = Ym, mm.apply(Km, nm)) : am || !1 === Qm.trailing || (am = setTimeout((() => {
-           Xm = !1 === Qm.leading ? 0 : Date.now(), am = null, mm.apply(Km, nm)
-         }), cm))
+       _getPointerType(UU) {
+         let pU = lU.Mouse;
+         return ("touch" === UU.pointerType || "pen" === UU.pointerType || UU.touches) && (pU = lU.Touch), pU
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L6970-L6988` → after: `L29534-L29537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R29534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L29534-L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/342.js#L29534-L29537) · [Before (L6970-L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/342.js#L6970-L6988)

```diff
- 
-     function an(mm, xm, Qm, am) {
-       let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const Om = Xm.Object.getOwnPropertyDescriptor(mm, xm);
-       return Xm.Object.defineProperty(mm, xm, am ? Qm : {
-         set(mm) {
-           setTimeout((() => {
-             Qm.set.call(this, mm)
-           }), 0), Om && Om.set && Om.set.call(this, mm)
-         }
-       }), () => an(mm, xm, Om || {}, !0)
-     }
- 
-     function Xn(mm) {
-       var xm, Qm, am, Xm;
-       const Om = mm.document;
- ... (3 more removed lines; see GitHub link above)
+     class GU {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = pU, this.deviceSlot = aU, this.onInputChangedObservable = new dU.d, this._deviceInputSystem = UU
```
