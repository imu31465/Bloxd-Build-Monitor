# Changed — Bundle Modifications Report (Part 025 / 087)

- **Updated at**: `2026-12-24T23:15 JST`
- **Part**: `25 / 87` (**267** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (593 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 379. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6750-L6756` → after: `L5822-L5823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5822-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5822-L5823) · [Before (L6750-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6750-L6756)

```diff
-       replace(VV, GV) {
-         const FV = this.QJ(VV);
-         if (FV) {
-           const VV = this.nodeMetaMap.get(FV);
-           VV && this.nodeMetaMap.set(GV, VV)
-         }
-         this.idNodeMap.set(VV, GV)
+       setArray2(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setArray2(this._uniforms[ii], ui)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6758-L6759` → after: `L5825-L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5825-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5825-L5826) · [Before (L6758-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6758-L6759)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       setArray3(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setArray3(this._uniforms[ii], ui)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6761-L6791` → after: `L5828-L5829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5828-L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5828-L5829) · [Before (L6761-L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6761-L6791)

```diff
-     }
- 
-     function Wl(VV, GV) {
-       switch (VV.RRNodeType) {
-         case Ni.Document:
-           return {
-             id: GV, type: VV.RRNodeType, childNodes: []
-           };
-         case Ni.DocumentType: {
-           const FV = VV;
-           return {
-             id: GV,
-             type: VV.RRNodeType,
-             name: FV.name,
-             publicId: FV.publicId,
-             systemId: FV.systemId
- ... (15 more removed lines; see GitHub link above)
+       setArray4(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setArray4(this._uniforms[ii], ui)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6793-L6834` → after: `L5831-L5832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5831-L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5831-L5832) · [Before (L6793-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6793-L6834)

```diff
-     }
-     const vl = {
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       Sl = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       Pl = {},
-       Hl = {};
- 
- ... (26 more removed lines; see GitHub link above)
+       setMatrices(ii, ui) {
+         ui && (this._valueCache[ii] = null, this.engine.setMatrices(this._uniforms[ii], ui))
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6836-L6875` → after: `L5834-L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5834-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5834-L5835) · [Before (L6836-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6836-L6875)

```diff
-     }
-     const xl = {};
- 
-     function sl(VV, GV, FV) {
-       var kV, iV;
-       const lV = null == (kV = xl[VV]) ? void 0 : kV[FV];
-       if (lV) return lV.call(GV);
-       const fV = nl(VV),
-         KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
-       return KV ? ((xl[VV] || (xl[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
-     }
-     const Nl = {};
- 
-     function zl(VV, GV, FV) {
-       const kV = `${VV}.${String(FV)}`;
-       if (Nl[kV]) return Nl[kV].bind(GV);
- ... (24 more removed lines; see GitHub link above)
+       setMatrix(ii, ui) {
+         this._cacheMatrix(ii, ui) && (this.engine.setMatrices(this._uniforms[ii], ui.xui()) || (this._valueCache[ii] = null))
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6877-L6951` → after: `L5837-L5838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5837-L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5837-L5838) · [Before (L6877-L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6877-L6951)

```diff
-     }
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (hl = () => (new Date).getTime());
-     const Vf = {
-       ownerDocument: function(VV) {
-         return sl("Node", VV, "ownerDocument")
-       },
-       childNodes: function(VV) {
-         return sl("Node", VV, "childNodes")
-       },
-       parentNode: function(VV) {
-         return sl("Node", VV, "parentNode")
-       },
-       parentElement: function(VV) {
-         return sl("Node", VV, "parentElement")
-       },
-       textContent: function(VV) {
- ... (59 more removed lines; see GitHub link above)
+       setMatrix3x3(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setMatrix3x3(this._uniforms[ii], ui)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6953-L6967` → after: `L5840-L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5840-L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5840-L5881) · [Before (L6953-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6953-L6967)

```diff
-     };
- 
-     function lf(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         kV = null,
-         iV = 0;
-       return function() {
-         for (var lV = arguments.length, fV = new Array(lV), KV = 0; KV < lV; KV++) fV[KV] = arguments[KV];
-         const yV = Date.now();
-         iV || !1 !== FV.leading || (iV = yV);
-         const IV = GV - (yV - iV),
-           dV = this;
-         IV <= 0 || IV > GV ? (kV && (clearTimeout(kV), kV = null), iV = yV, VV.apply(dV, fV)) : kV || !1 === FV.trailing || (kV = setTimeout((() => {
-           iV = !1 === FV.leading ? 0 : Date.now(), kV = null, VV.apply(dV, fV)
-         }), IV))
+       setMatrix2x2(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setMatrix2x2(this._uniforms[ii], ui)
+       }
+       setFloat(ii, ui) {
+         const Ui = this._valueCache[ii];
+         void 0 !== Ui && Ui === ui || this.engine.setFloat(this._uniforms[ii], ui) && (this._valueCache[ii] = ui)
+       }
+       setVector2(ii, ui) {
+         this._cacheFloat2(ii, ui.x, ui.y) && (this.engine.setFloat2(this._uniforms[ii], ui.x, ui.y) || (this._valueCache[ii] = null))
+       }
+       setFloat2(ii, ui, Ui) {
+         this._cacheFloat2(ii, ui, Ui) && (this.engine.setFloat2(this._uniforms[ii], ui, Ui) || (this._valueCache[ii] = null))
+       }
+       setVector3(ii, ui) {
+         this._cacheFloat3(ii, ui.x, ui.y, ui.z) && (this.engine.setFloat3(this._uniforms[ii], ui.x, ui.y, ui.z) || (this._valueCache[ii] = null))
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6970-L6981` → after: `L5884-L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5884-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5884-L5889) · [Before (L6970-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6970-L6981)

```diff
- 
-     function ff(VV, GV, FV, kV) {
-       let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const lV = iV.Object.getOwnPropertyDescriptor(VV, GV);
-       return iV.Object.defineProperty(VV, GV, kV ? FV : {
-         set(VV) {
-           setTimeout((() => {
-             FV.set.call(this, VV)
-           }), 0), lV && lV.set && lV.set.call(this, VV)
-         }
-       }), () => ff(VV, GV, lV || {}, !0)
-     }
+     var Ri = Ui(43320);
+     const Wi = new WeakMap,
+       mi = {
+         _webGLVersion: 2,
+         cachedPipelines: {}
+       };
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6984-L6988` → after: `L5892-L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5892-L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5892-L5900) · [Before (L6984-L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6984-L6988)

```diff
-       var GV, FV, kV, iV;
-       const lV = VV.document;
-       return {
-         left: lV.scrollingElement ? lV.scrollingElement.scrollLeft : void 0 !== VV.pageXOffset ? VV.pageXOffset : lV.documentElement.scrollLeft || (null == lV ? void 0 : lV.body) && (null == (GV = Vf.parentElement(lV.body)) ? void 0 : GV.scrollLeft) || (null == (FV = null == lV ? … [truncated]
-         top: lV.scrollingElement ? lV.scrollingElement.scrollTop : void 0 !== VV.pageYOffset ? VV.pageYOffset : (null == lV ? void 0 : lV.documentElement.scrollTop) || (null == lV ? void 0 : lV.body) && (null == (kV = Vf.parentElement(lV.body)) ? void 0 : kV.scrollTop) || (null = … [truncated]
+       let ui = Wi.get(ii);
+       if (!ui) {
+         if (!ii) return mi;
+         ui = {
+           _webGLVersion: ii.TEXTURE_BINDING_3D ? 2 : 1,
+           _context: ii,
+           parallelShaderCompile: ii.getExtension("KHR_parallel_shader_compile") || void 0,
+           cachedPipelines: {}
+         }, Wi.set(ii, ui)
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6990-L6997` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5902) · [Before (L6990-L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L6990-L6997)

```diff
-     }
- 
-     function yf() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
-     function If() {
-       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
+       return ui
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7001-L7002` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5906) · [Before (L7001-L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7001-L7002)

```diff
-       if (!VV) return null;
-       return VV.nodeType === VV.ELEMENT_NODE ? VV : Vf.parentElement(VV)
+       Wi.delete(ii)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7005-L7006` → after: `L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5909) · [Before (L7005-L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7005-L7006)

```diff
-     function Xf(VV, GV, FV, kV) {
-       if (!VV) return !1;
+     function Ii(ii, ui, Ui, ei, Ri, Wi) {
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7008-L7023` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5911-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5911-L5912) · [Before (L7008-L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7008-L7023)

```diff
-       if (!iV) return !1;
-       try {
-         if ("string" === typeof GV) {
-           if (iV.classList.contains(GV)) return !0;
-           if (kV && null !== iV.closest("." + GV)) return !0
-         } else if (kG(iV, GV, kV)) return !0
-       } catch (lV) {}
-       if (FV) {
-         if (iV.matches(FV)) return !0;
-         if (kV && null !== iV.closest(FV)) return !0
-       }
-       return !1
-     }
- 
-     function Mf(VV, GV) {
-       return -1 !== GV.getId(VV)
+       Wi || (Wi = mi._createShaderProgramInjection ?? Pi);
+       return Wi(ii, zi(ui, "vertex", ei, mi._contextWasLost), zi(Ui, "fragment", ei, mi._contextWasLost), ei, Ri, mi.validateShaderPrograms)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7026-L7027` → after: `L5915-L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5915-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5915-L5921) · [Before (L7026-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7026-L7027)

```diff
-     function Lf(VV, GV, FV) {
-       return !("TITLE" !== VV.tagName || !FV.headTitleMutations) || -2 === GV.getId(VV)
+     function vi(ii, ui, Ui, ei, Ri) {
+       let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         mi = arguments.length > 6 ? arguments[6] : void 0;
+       const Gi = li(Ri);
+       mi || (mi = Gi._createShaderProgramInjection ?? Pi);
+       const Ii = Gi._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
+       return mi(ii, Qi(ui, "vertex", ei, Ii, Ri, Gi._contextWasLost), Qi(Ui, "fragment", ei, Ii, Ri, Gi._contextWasLost), Ri, Wi, Gi.validateShaderPrograms)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7031-L7035` → after: `L5925-L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5925-L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5925-L5927) · [Before (L7031-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7031-L7035)

```diff
-       if (OV(VV)) return !1;
-       const FV = GV.getId(VV);
-       if (!GV.has(FV)) return !0;
-       const kV = Vf.parentNode(VV);
-       return (!kV || kV.nodeType !== VV.DOCUMENT_NODE) && (!kV || jf(kV, GV))
+       const Ui = new ei,
+         Ri = li(ii);
+       return Ri.parallelShaderCompile && !Ri.disableParallelShaderCompile && (Ui.isParallelCompiled = !0), Ui.context = Ri._context, Ui
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7038-L7039` → after: `L5930-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5930-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5930-L5934) · [Before (L7038-L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7038-L7039)

```diff
-     function Rf(VV) {
-       return Boolean(VV.changedTouches)
+     function Pi(ii, ui, Ui, ei) {
+       let Ri = arguments.length > 5 ? arguments[5] : void 0;
+       const Wi = ei.createProgram();
+       if (ii.program = Wi, !Wi) throw new Error("Unable to create program");
+       return ei.attachShader(Wi, ui), ei.attachShader(Wi, Ui), ei.linkProgram(Wi), ii.context = ei, ii.vertexShader = ui, ii.fragmentShader = Ui, ii.isParallelCompiled || Zi(ii, ei, Ri), Wi
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7042-L7044` → after: `L5937-L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5937-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5937-L5941) · [Before (L7042-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7042-L7044)

```diff
-     function ef() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       "NodeList" in VV && !VV.NodeList.prototype.forEach && (VV.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in VV && !VV.DOMTokenList.prototype.forEach && (VV.DOMTokenList.prototype.forEach = Array.prototype.forEach)
+     function Di(ii, ui, Ui) {
+       const ei = ii;
+       if (ei._isDisposed) return !1;
+       const Ri = li(ui);
+       return !!(Ri && Ri.parallelShaderCompile && Ri.parallelShaderCompile.COMPLETION_STATUS_KHR && ei.program && ui.getProgramParameter(ei.program, Ri.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Zi(ei, ui, Ui), !0)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7047-L7075` → after: `L5944-L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5944-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5944-L5959) · [Before (L7047-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7047-L7075)

```diff
-     function gf(VV) {
-       const GV = {},
-         FV = (VV, FV) => {
-           const kV = {
-             value: VV,
-             parent: FV,
-             children: []
-           };
-           return GV[VV.node.id] = kV, kV
-         },
-         kV = [];
-       for (const iV of VV) {
-         const {
-           nextId: VV,
-           parentId: lV
-         } = iV;
- ... (13 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       const ei = ii.context,
+         Ri = ii.vertexShader,
+         Wi = ii.fragmentShader,
+         mi = ii.program;
+       if (!ei.getProgramParameter(mi, ei.LINK_STATUS)) {
+         if (!ui.getShaderParameter(Ri, ui.COMPILE_STATUS)) {
+           const Ui = ui.getShaderInfoLog(Ri);
+           if (Ui) throw ii.vertexCompilationError = Ui, new Error("VERTEX SHADER " + Ui)
+         }
+         if (!ui.getShaderParameter(Wi, ui.COMPILE_STATUS)) {
+           const Ui = ui.getShaderInfoLog(Wi);
+           if (Ui) throw ii.fragmentCompilationError = Ui, new Error("FRAGMENT SHADER " + Ui)
+         }
+         const Ui = ei.getProgramInfoLog(mi);
+         if (Ui) throw ii.programLinkError = Ui, new Error(Ui)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7077-L7082` → after: `L5961-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5961-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5961-L5968) · [Before (L7077-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7077-L7082)

```diff
-       return kV
-     }
- 
-     function Yf(VV, GV) {
-       GV(VV.value);
-       for (let FV = VV.children.length - 1; FV >= 0; FV--) Yf(VV.children[FV], GV)
+       if (Ui) {
+         ei.validateProgram(mi);
+         if (!ei.getProgramParameter(mi, ei.VALIDATE_STATUS)) {
+           const ui = ei.getProgramInfoLog(mi);
+           if (ui) throw ii.programValidationError = ui, new Error(ui)
+         }
+       }
+       ei.deleteShader(Ri), ei.deleteShader(Wi), ii.vertexShader = void 0, ii.fragmentShader = void 0, ii.onCompiled && (ii.onCompiled(), ii.onCompiled = void 0)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7085-L7086` → after: `L5971-L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5971-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5971-L5978) · [Before (L7085-L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7085-L7086)

```diff
-     function wf(VV, GV) {
-       return Boolean("IFRAME" === VV.nodeName && GV.getMeta(VV))
+     function Xi(ii, ui, Ui, ei, Ri, Wi, mi, Gi, Si) {
+       let Pi = arguments.length > 10 ? arguments[10] : void 0,
+         Di = arguments.length > 11 ? arguments[11] : void 0,
+         Zi = arguments.length > 12 ? arguments[12] : void 0;
+       const Xi = li(ii.context);
+       Di || (Di = Xi.createRawShaderProgramInjection ?? Ii), Zi || (Zi = Xi.createShaderProgramInjection ?? vi);
+       const Qi = ii;
+       Qi.program = ei ? Di(Qi, ui, Ui, Qi.context, Si) : Zi(Qi, ui, Ui, Gi, Qi.context, Si), Qi.program.__SPECTOR_rebuildProgram = mi, Pi()
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7089-L7090` → after: `L5981-L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5981-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5981-L5982) · [Before (L7089-L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7089-L7090)

```diff
-     function of(VV, GV) {
-       return Boolean("LINK" === VV.nodeName && VV.nodeType === VV.ELEMENT_NODE && VV.getAttribute && "stylesheet" === VV.getAttribute("rel") && GV.getMeta(VV))
+     function Qi(ii, ui, Ui, ei, Wi, mi) {
+       return zi((0, Ri.g)(ii, Ui, ei), ui, Wi, mi)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7093-L7109` → after: `L5985-L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5985-L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5985-L5991) · [Before (L7093-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7093-L7109)

```diff
-     function Of(VV, GV) {
-       var FV, kV;
-       const iV = null == (kV = null == (FV = VV.ownerDocument) ? void 0 : FV.defaultView) ? void 0 : kV.frameElement;
-       if (!iV || iV === GV) return {
-         x: 0,
-         y: 0,
-         relativeScale: 1,
-         absoluteScale: 1
-       };
-       const lV = iV.getBoundingClientRect(),
-         fV = Of(iV, GV),
-         KV = lV.height / iV.clientHeight;
-       return {
-         x: lV.x * fV.relativeScale + fV.x,
-         y: lV.y * fV.relativeScale + fV.y,
-         relativeScale: KV,
- ... (1 more removed lines; see GitHub link above)
+     function zi(ii, ui, Ui, ei) {
+       const Ri = Ui.createShader("vertex" === ui ? Ui.VERTEX_SHADER : Ui.FRAGMENT_SHADER);
+       if (!Ri) {
+         let ii, Ri = Ui.NO_ERROR;
+         for (;
+           (ii = Ui.getError()) !== Ui.NO_ERROR;) Ri = ii;
+         throw new Error(`Something went wrong while creating a gl ${ui} shader object. gl error=${Ri}, gl isContextLost=${Ui.isContextLost()}, _contextWasLost=${ei}`)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7111-L7114` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5993) · [Before (L7111-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7111-L7114)

```diff
-     }
- 
-     function tf(VV) {
-       return !!VV && (VV instanceof kl && "shadowRoot" in VV ? Boolean(VV.shadowRoot) : Boolean(Vf.shadowRoot(VV)))
+       return Ui.shaderSource(Ri, ii), Ui.compileShader(Ri), Ri
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7118-L7119` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L5997) · [Before (L7118-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7118-L7119)

```diff
-       const FV = null == VV ? void 0 : VV[GV[0]];
-       return FV ? 1 === GV.length ? FV : qf(FV.cssRules, GV.slice(1)) : null
+       ui.useProgram(ii)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7122-L7127` → after: `L6000-L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6000-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6000-L6005) · [Before (L7122-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7122-L7127)

```diff
-     function Af(VV) {
-       const GV = [...VV],
-         FV = GV.pop();
-       return {
-         positions: GV,
-         index: FV
+     function di(ii, ui) {
+       const Ui = ii;
+       if (!Ui.isParallelCompiled) return void ui(ii);
+       const ei = Ui.onCompiled;
+       Ui.onCompiled = () => {
+         ei?.(), ui(ii)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7130-L7136` → after: `L6008-L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6008-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6008-L6028) · [Before (L7130-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7130-L7136)

```diff
- 
-     function Tf(VV) {
-       const GV = new Set,
-         FV = [];
-       for (let kV = VV.length; kV--;) {
-         const iV = VV[kV];
-         GV.has(iV.id) || (FV.push(iV), GV.add(iV.id))
+   },
+   43275: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       ThinEngine: () => Oi
+     });
+     var ei = Ui(43282),
+       Ri = Ui(43311),
+       Wi = Ui(43334),
+       mi = Ui(43358),
+       li = Ui(43288),
+       Gi = Ui(43307);
+     class Ii {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       postProcessor(ii, ui, Ui, ei, Ri) {
+ ... (5 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7140-L7142` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6031) · [Before (L7140-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7140-L7142)

```diff
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (kf = new Proxy(kf, {
-       get: (VV, GV, FV) => ("map" === GV && console.error(Ff), Reflect.get(VV, GV, FV))
-     }));
+     const vi = /(flat\s)?\s*varying\s*.*/;
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7145` → after: `L6034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6034) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7145)

```diff
-         lV(this, "id", 1), lV(this, "styleIDMap", new WeakMap), lV(this, "idStyleMap", new Map)
+         this.shaderLanguage = 0
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7147-L7148` → after: `L6036-L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6036-L6037) · [Before (L7147-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7147-L7148)

```diff
-       getId(VV) {
-         return this.styleIDMap.get(VV) ?? -1
+       attributeProcessor(ii) {
+         return ii.replace("attribute", "in")
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7150-L7151` → after: `L6039-L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6039-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6039-L6040) · [Before (L7150-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7150-L7151)

```diff
-       has(VV) {
-         return this.styleIDMap.has(VV)
+       varyingCheck(ii, ui) {
+         return vi.test(ii)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7153-L7156` → after: `L6042-L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6042-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6042-L6043) · [Before (L7153-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7153-L7156)

```diff
-       add(VV, GV) {
-         if (this.has(VV)) return this.getId(VV);
-         let FV;
-         return FV = void 0 === GV ? this.id++ : GV, this.styleIDMap.set(VV, FV), this.idStyleMap.set(FV, VV), FV
+       varyingProcessor(ii, ui) {
+         return ii.replace("varying", ui ? "in" : "out")
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7158-L7159` → after: `L6045-L6056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6045-L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6045-L6056) · [Before (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7158-L7159)

```diff
-       getStyle(VV) {
-         return this.idStyleMap.get(VV) || null
+       postProcessor(ii, ui, Ui) {
+         const ei = -1 !== ii.search(/#extension.+GL_EXT_draw_buffers.+require/);
+         if (ii = (ii = ii.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Ui) {
+           const Ui = -1 !== ii.search(/layout *\(location *= *0\) *out/g),
+             Ri = -1 !== ui.indexOf("#define DUAL_SOURCE_BLENDING"),
+             Wi = Ri ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
+           Ri && (ii = "#extension GL_EXT_blend_func_extended : require\n" + ii), ii = (ii = (ii = (ii = (ii = (ii = (ii = ii.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
+         } else {
+           ui.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ii = "invariant gl_Position;\n" + ii);
+           if (-1 !== ui.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ii
+         }
+         return ii
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7161-L7162` → after: `L6058-L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6058-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6058-L6091) · [Before (L7161-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
+     }
+     var Pi = Ui(43365),
+       Di = Ui(43375),
+       Zi = Ui(43378),
+       Xi = Ui(43258),
+       Qi = Ui(43320),
+       zi = Ui(43302),
+       Yi = Ui(43380),
+       di = Ui(43350);
+     class si {}
+     class Oi extends Wi.e {
+       get name() {
+         return this._name
+       }
+       set name(ii) {
+         this._name = ii
+ ... (18 more added lines; see GitHub link above)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7164-L7165` → after: `L6093-L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6093-L6094) · [Before (L7164-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       snapshotRenderingReset() {
+         this.snapshotRendering = !1
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7167-L7234` → after: `L6096-L6126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6096-L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6096-L6126) · [Before (L7167-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7167-L7234)

```diff
-     }
- 
-     function af(VV) {
-       var GV;
-       let FV = null;
-       return "getRootNode" in VV && (null == (GV = Vf.getRootNode(VV)) ? void 0 : GV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Vf.host(Vf.getRootNode(VV)) && (FV = Vf.host(Vf.getRootNode(VV))), FV
-     }
- 
-     function Bf(VV) {
-       let GV, FV = VV;
-       for (; GV = af(FV);) FV = GV;
-       return FV
-     }
- 
-     function mf(VV) {
-       const GV = Vf.ownerDocument(VV);
- ... (52 more removed lines; see GitHub link above)
+       constructor(ii, ui, Ui, ei) {
+         if (Ui = Ui || {}, super(ui ?? Ui.antialias, Ui, ei), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
+         let Wi;
+         if (ii.getContext) {
+           if (Wi = ii, void 0 === Ui.preserveDrawingBuffer && (Ui.preserveDrawingBuffer = !1), void 0 === Ui.xrCompatible && (Ui.xrCompatible = !1), navigator && navigator.userAgent) {
+             this._setupMobileChecks();
+             const ii = navigator.userAgent;
+             for (const ui of Oi.ExceptionList) {
+               const ei = ui.key,
+                 Ri = ui.targets;
+               if (new RegExp(ei).test(ii)) {
+                 if (ui.capture && ui.captureConstraint) {
+                   const Ui = ui.capture,
+                     ei = ui.captureConstraint,
+                     Ri = new RegExp(Ui).exec(ii);
+                   if (Ri && Ri.length > 0) {
+ ... (15 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7292-L7389` → after: `L6131-L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6131-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6131-L6147) · [Before (L7292-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7292-L7389)

```diff
-           const dV = {
-             texts: this.texts.map((VV => {
-               const GV = VV.node,
-                 FV = Vf.parentNode(GV);
-               return FV && "TEXTAREA" === FV.tagName && this.genTextAreaValueMutation(FV), {
-                 id: this.mirror.getId(GV),
-                 value: VV.value
-               }
-             })).filter((VV => !GV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
-             attributes: this.attributes.map((VV => {
-               const {
-                 attributes: GV
-               } = VV;
-               if ("string" === typeof GV.style) {
-                 const FV = JSON.stringify(VV.styleDiff),
-                   kV = JSON.stringify(VV._unchangedStyles);
- ... (82 more removed lines; see GitHub link above)
+           if (this._doNotHandleContextLost ? this._onContextLost = () => {
+               (0, Ri.v)(this._gl)
+             } : (this._onContextLost = ii => {
+               ii.preventDefault(), this._contextWasLost = !0, (0, Ri.v)(this._gl), li.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+             }, this._onContextRestored = () => {
+               this._restoreEngineAfterContextLost((() => this._initGLContext()))
+             }, Wi.addEventListener("webglcontextrestored", this._onContextRestored, !1), Ui.powerPreference = Ui.powerPreference || "high-performance"), Wi.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Ui.xrCompatible = !1), !Ui.disableWebG … [truncated]
+             this._gl = Wi.getContext("webgl2", Ui) || Wi.getContext("experimental-webgl2", Ui), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
+           } catch (vi) {}
+           if (!this._gl) {
+             if (!Wi) throw new Error("The provided canvas is null or undefined.");
+             try {
+               this._gl = Wi.getContext("webgl", Ui) || Wi.getContext("experimental-webgl", Ui)
+             } catch (vi) {
+               throw new Error("WebGL not supported", {
+                 cause: vi
+ ... (1 more added lines; see GitHub link above)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7410-L7442` → after: `L6150-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6150-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6150-L6168) · [Before (L7410-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7410-L7442)

```diff
-         })), lV(this, "genAdds", ((VV, GV) => {
-           if (!this.processedNodeManager.inOtherBuffer(VV, this) && !this.addedSet.has(VV) && !this.movedSet.has(VV)) {
-             if (this.mirror.hasNode(VV)) {
-               if (Lf(VV, this.mirror, this.slimDOMOptions)) return;
-               this.movedSet.add(VV);
-               let FV = null;
-               GV && this.mirror.hasNode(GV) && (FV = this.mirror.getId(GV)), FV && -1 !== FV && (this.movedMap[vf(this.mirror.getId(VV), FV)] = !0)
-             } else this.addedSet.add(VV), this.droppedSet.delete(VV);
-             Xf(VV, this.blockClass, this.blockSelector, !1) || (Vf.childNodes(VV).forEach((VV => this.genAdds(VV))), tf(VV) && Vf.childNodes(Vf.shadowRoot(VV)).forEach((GV => {
-               this.processedNodeManager.add(GV, this), this.genAdds(GV, VV)
-             })))
-           }
-         }))
-       }
-       init(VV) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
- ... (17 more removed lines; see GitHub link above)
+           if (!this._gl) throw new Error("WebGL not supported")
+         } else {
+           this._gl = ii, Wi = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
+           const ui = this._gl.getContextAttributes();
+           ui && (Ui.stencil = ui.stencil)
+         }
+         this._sharedInit(Wi), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Ui.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Ui.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let Ri = 0; Ri < this._caps.maxVertexAttribs; Ri++) this._currentBufferPointers[Ri] = new si;
+         this._shaderProcessor = this.webGLVersion > 1 ? new Si : new Ii;
+         const mi = `Babylon.js v${Oi.Version}`;
+         li.d.Log(mi + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", mi);
+         const Gi = (0, Ri.w)(this._gl);
+         Gi.validateShaderPrograms = this.validateShaderPrograms, Gi.parallelShaderCompile = this._caps.parallelShaderCompile
+       }
+       _clearEmptyResources() {
+         this._dummyFramebuffer = null, super._clearEmptyResources()
+ ... (3 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7444-L7445` → after: `L6170-L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6170-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6170-L6174) · [Before (L7444-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
+       areAllEffectsReady() {
+         for (const ii in this._compiledEffects) {
+           if (!this._compiledEffects[ii].isReady()) return !1
+         }
+         return !0
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7447-L7451` → after: `L6176-L28100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L6176-L28100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L6176-L28100) · [Before (L7447-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7447-L7451)

```diff
-     }
- 
-     function Pf(VV, GV) {
-       VV.delete(GV), Vf.childNodes(GV).forEach((GV => Pf(VV, GV)))
-     }
+       _initGLContext() {
+         this._caps = {
+           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
+           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
+           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
+           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
+           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
+           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
+           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
+           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
+           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
+           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
+           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
+           shaderFloatPrecision: 0,
+           parallelShaderCompile: this._gl.getExtension("KHR_parallel_shader_compile") || void 0,
+           standardDerivatives: this._webGLVersion > 1 || null !== this._gl.getExtension("OES_standard_derivatives"),
+ ... (21909 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7454` → after: `L28103-L29036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR28103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L28103-L29036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L28103-L29036) · [Before (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7454)

```diff
-       return 0 !== VV.size && nf(VV, GV)
+       for (; ii.length < ui;) ii.push(void 0)
+     }
+     class Ii {
+       set opaqueSortCompareFn(ii) {
+         this._opaqueSortCompareFn = ii || Ii.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
+       }
+       set alphaTestSortCompareFn(ii) {
+         this._alphaTestSortCompareFn = ii || Ii.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
+       }
+       set transparentSortCompareFn(ii) {
+         this._transparentSortCompareFn = ii || Ii.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
+       }
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+ ... (918 more added lines; see GitHub link above)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7456-L7460` → after: `L29038-L29059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29038-L29059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29038-L29059) · [Before (L7456-L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7456-L7460)

```diff
- 
-     function nf(VV, GV) {
-       if (VV.has(GV)) return !0;
-       const FV = Vf.parentNode(GV);
-       return !!FV && nf(VV, FV)
+     var Ii = Ui(43483),
+       vi = Ui(43414),
+       Si = Ui(43579),
+       Pi = Ui(43587),
+       Di = Ui(43589);
+     class Zi {
+       constructor(ii, ui, Ui, ei, Ri, Wi) {
+         this.source = ii, this.pointerX = ui, this.pointerY = Ui, this.meshUnderPointer = ei, this.sourceEvent = Ri, this.additionalData = Wi
+       }
+       static CreateNew(ii, ui, Ui) {
+         const ei = ii.aui();
+         return new Zi(ii, ei.pointerX, ei.pointerY, ei.meshUnderPointer || ii, ui, Ui)
+       }
+       static CreateNewFromSprite(ii, ui, Ui, ei) {
+         return new Zi(ii, ui.pointerX, ui.pointerY, ui.meshUnderPointer, Ui, ei)
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7462-L7471` → after: `L29061-L29126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29061-L29126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29061-L29126) · [Before (L7462-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7462-L7471)

```diff
-     let xf;
-     const sf = VV => {
-         if (!xf) return VV;
-         return function() {
-           try {
-             return VV(...arguments)
-           } catch (GV) {
-             if (xf && !0 === xf(GV)) return;
-             throw GV
-           }
+     var Xi = Ui(43601),
+       Qi = Ui(43610),
+       zi = Ui(43616),
+       Yi = Ui(43623),
+       di = Ui(43307),
+       si = Ui(43266),
+       Oi = Ui(43322),
+       ti = Ui(43625);
+     class Ti {
+       constructor() {
+         this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
+       }
+       static get HasTriggers() {
+         for (const ii in Ti.Triggers)
+           if (Object.prototype.hasOwnProperty.call(Ti.Triggers, ii)) return !0;
+         return !1
+ ... (50 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7473-L7483` → after: `L29128-L29172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29128-L29172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29128-L29172) · [Before (L7473-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7473-L7483)

```diff
-       },
-       Nf = [];
- 
-     function zf(VV) {
-       try {
-         if ("composedPath" in VV) {
-           const GV = VV.composedPath();
-           if (GV.length) return GV[0]
-         } else if ("path" in VV && VV.path.length) return VV.path[0]
-       } catch {}
-       return VV && VV.target
+       }
+       static _CreatePointerEvent(ii, ui, Ui, ei, Ri, Wi, mi) {
+         const li = this._CreateMouseEvent(ii, ui, Ui, ei, Ri, Wi);
+         ii === qi.Mouse ? (li.deviceType = qi.Mouse, li.pointerId = 1, li.pointerType = "mouse") : (li.deviceType = qi.Touch, li.pointerId = mi ?? ui, li.pointerType = "touch");
+         let Gi = 0;
+         return Gi += Ri.pollInput(ii, ui, gi.LeftClick), Gi += 2 * Ri.pollInput(ii, ui, gi.RightClick), Gi += 4 * Ri.pollInput(ii, ui, gi.MiddleClick), li.buttons = Gi, Ui === gi.Move ? li.type = "pointermove" : Ui >= gi.LeftClick && Ui <= gi.RightClick && (li.type = 1 === ei ? " … [truncated]
+       }
+       static _CreateWheelEvent(ii, ui, Ui, ei, Ri, Wi) {
+         const mi = this._CreateMouseEvent(ii, ui, Ui, ei, Ri, Wi);
+         switch (mi.pointerId = 1, mi.type = "wheel", mi.deltaMode = Ei.c.DOM_DELTA_PIXEL, mi.deltaX = 0, mi.deltaY = 0, mi.deltaZ = 0, Ui) {
+           case gi.MouseWheelX:
+             mi.deltaX = ei;
+             break;
+           case gi.MouseWheelY:
+             mi.deltaY = ei;
+             break;
+ ... (29 more added lines; see GitHub link above)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7485-L7497` → after: `L29174-L29196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29174-L29196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29174-L29196) · [Before (L7485-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7485-L7497)

```diff
- 
-     function bf(VV, GV) {
-       const FV = new Sf;
-       Nf.push(FV), FV.init(VV);
-       const [kV, iV] = bl(), lV = new kV(sf(FV.processMutations.bind(FV)));
-       return lV.observe(GV, {
-         attributes: !0,
-         attributeOldValue: !0,
-         characterData: !0,
-         characterDataOldValue: !0,
-         childList: !0,
-         subtree: !0
-       }), [lV, iV]
+     class Ni {
+       constructor(ii, ui, Ui) {
+         this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(ii, ui, ((ii, ui, ei, Ri) => {
+           const Wi = fi.CreateDeviceEvent(ii, ui, ei, Ri, this);
+           Ui(ii, ui, Wi)
+         })) : this._createDummyNativeInput()
+       }
+       pollInput(ii, ui, Ui) {
+         return this._nativeInput.pollInput(ii, ui, Ui)
+       }
+       isDeviceAvailable(ii) {
+         return ii === qi.Mouse || ii === qi.Touch
+       }
+       dispose() {
+         this._nativeInput.dispose()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7499-L7529` → after: `L29198-L29283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29198-L29283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29198-L29283) · [Before (L7499-L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7499-L7529)

```diff
- 
-     function hf(VV) {
-       let {
-         mouseInteractionCb: GV,
-         doc: FV,
-         mirror: kV,
-         blockClass: iV,
-         blockSelector: lV,
-         sampling: fV
-       } = VV;
-       if (!1 === fV.mouseInteraction) return () => {};
-       const KV = !0 === fV.mouseInteraction || void 0 === fV.mouseInteraction ? {} : fV.mouseInteraction,
-         yV = [];
-       let IV = null;
-       return Object.keys(Jf).filter((VV => Number.isNaN(Number(VV)) && !VV.endsWith("_Departed") && !1 !== KV[VV])).forEach((VV => {
-         let fV = aV(VV);
- ... (15 more removed lines; see GitHub link above)
+     const yi = Object.keys(gi).length / 2;
+     class Ki {
+       constructor(ii, ui, Ui, Ri) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = ei.f.IsSafari(), this._usingMacOs = (0, di.k)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = ii => {}, this._keyboardUpEvent = ii => {}, this._k … [truncated]
+           this._enableEvents()
+         })
+       }
+       pollInput(ii, ui, Ui) {
+         const Ri = this._inputs[ii][ui];
+         if (!Ri) throw `Unable to find device ${qi[ii]}`;
+         ii >= qi.DualShock && ii <= qi.DualSense && this._updateDevice(ii, ui, Ui);
+         const Wi = Ri[Ui];
+         if (void 0 === Wi) throw `Unable to find input ${Ui} for device ${qi[ii]} in slot ${ui}`;
+         return Ui === gi.Move && ei.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Wi
+       }
+       isDeviceAvailable(ii) {
+ ... (70 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7531-L7547` → after: `L29285-L29383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29285-L29383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29285-L29383) · [Before (L7531-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7531-L7547)

```diff
-             KV === Ef.Touch ? Jf[VV] === Jf.MouseDown ? yV = "TouchStart" : Jf[VV] === Jf.MouseUp && (yV = "TouchEnd") : Ef.Pen
-           } else Rf(FV) && (KV = Ef.Touch);
-           null !== KV ? (IV = KV, (yV.startsWith("Touch") && KV === Ef.Touch || yV.startsWith("Mouse") && KV === Ef.Mouse) && (KV = null)) : Jf[VV] === Jf.Click && (KV = IV, IV = null);
-           const dV = Rf(FV) ? FV.changedTouches[0] : FV;
-           if (!dV) return;
-           const XV = kV.getId(fV),
-             {
-               clientX: MV,
-               clientY: LV
-             } = dV;
-           sf(GV)({
-             type: Jf[yV],
-             id: XV,
-             x: MV,
-             y: LV,
-             ...null !== KV && {
- ... (1 more removed lines; see GitHub link above)
+             this._onInputChanged(qi.Keyboard, 0, Ui)
+           }
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const ii = this._inputs[qi.Keyboard][0];
+             for (let ui = 0; ui < ii.length; ui++)
+               if (0 !== ii[ui]) {
+                 ii[ui] = 0;
+                 const Ui = fi.CreateDeviceEvent(qi.Keyboard, 0, ui, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(qi.Keyboard, 0, Ui)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
+           }
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, di.k)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+ ... (83 more added lines; see GitHub link above)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7549-L7558` → after: `L29385-L29445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29385-L29445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29385-L29445) · [Before (L7549-L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7549-L7558)

```diff
-           })
-         })(VV);
-         if (window.PointerEvent) switch (Jf[VV]) {
-           case Jf.MouseDown:
-           case Jf.MouseUp:
-             fV = fV.replace("mouse", "pointer");
-             break;
-           case Jf.TouchStart:
-           case Jf.TouchEnd:
-             return
+           });
+           this._elementToAttachTo.addEventListener("test", ui, Ui), this._elementToAttachTo.removeEventListener("test", ui, Ui)
+         } catch (Ui) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(qi.Mouse)) {
+             const ii = this._inputs[qi.Mouse][0];
+             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
+             for (let ui = gi.LeftClick; ui <= gi.BrowserForward; ui++)
+               if (1 === ii[ui]) {
+                 ii[ui] = 0;
+                 const Ui = fi.CreateDeviceEvent(qi.Mouse, 0, ui, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(qi.Mouse, 0, Ui)
+               }
+           }
+           if (this.isDeviceAvailable(qi.Touch)) {
+             const ii = this._inputs[qi.Touch];
+ ... (45 more added lines; see GitHub link above)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7560-L7563` → after: `L29447-L29454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29447-L29454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29447-L29454) · [Before (L7560-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7560-L7563)

```diff
-         yV.push(Gf(fV, KV, FV))
-       })), sf((() => {
-         yV.forEach((VV => VV()))
-       }))
+       }
+       _getGamepadDeviceType(ii) {
+         return -1 !== ii.indexOf("054c") ? -1 !== ii.indexOf("0ce6") ? qi.DualSense : qi.DualShock : -1 !== ii.indexOf("Xbox One") || -1 !== ii.search("Xbox 360") || -1 !== ii.search("xinput") || -1 !== ii.indexOf("045e") && -1 === ii.indexOf("Surface Dock") ? qi.Xbox : -1 !== ii … [truncated]
+       }
+       _getPointerType(ii) {
+         let ui = qi.Mouse;
+         return ("touch" === ii.pointerType || "pen" === ii.pointerType || ii.touches) && (ui = qi.Touch), ui
+       }
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7565-L7592` → after: `L29456-L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29456-L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29456-L29501) · [Before (L7565-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7565-L7592)

```diff
- 
-     function Qf(VV) {
-       let {
-         scrollCb: GV,
-         doc: FV,
-         mirror: kV,
-         blockClass: iV,
-         blockSelector: lV,
-         sampling: fV
-       } = VV;
-       const KV = sf(lf(sf((VV => {
-         const fV = zf(VV);
-         if (!fV || Xf(fV, iV, lV, !0)) return;
-         const KV = kV.getId(fV);
-         if (fV === FV && FV.defaultView) {
-           const VV = Kf(FV.defaultView);
- ... (12 more removed lines; see GitHub link above)
+     class ci {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = ui, this.deviceSlot = Ui, this.onInputChangedObservable = new mi.b, this._deviceInputSystem = ii
+       }
+       getInput(ii) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, ii)
+       }
+     }
+     class oi {
+       constructor(ii) {
+         this._registeredManagers = new Array, this._refCount = 0, this.registerManager = ii => {
+           for (let ui = 0; ui < this._devices.length; ui++) {
+             const Ui = this._devices[ui];
+             for (const ei in Ui) {
+               const Ui = +ei;
+ ... (30 more added lines; see GitHub link above)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7594-L7601` → after: `L29503-L29507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29503-L29507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29503-L29507) · [Before (L7594-L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7594-L7601)

```diff
-     const VK = ["INPUT", "TEXTAREA", "SELECT"],
-       GK = new WeakMap;
- 
-     function FK(VV) {
-       return function VV(GV, FV) {
-         if (fK("CSSGroupingRule") && GV.parentRule instanceof CSSGroupingRule || fK("CSSMediaRule") && GV.parentRule instanceof CSSMediaRule || fK("CSSSupportsRule") && GV.parentRule instanceof CSSSupportsRule || fK("CSSConditionRule") && GV.parentRule instanceof CSSConditionRule … [truncated]
-           const kV = Array.from(GV.parentRule.cssRules).indexOf(GV);
-           return FV.unshift(kV), VV(GV.parentRule, FV)
+     class Fi {
+       getDeviceSource(ii, ui) {
+         if (void 0 === ui) {
+           if (void 0 === this._firstDevice[ii]) return null;
+           ui = this._firstDevice[ii]
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7603-L7605` → after: `L29509-L29557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29509-L29557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29509-L29557) · [Before (L7603-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7603-L7605)

```diff
-         if (GV.parentStyleSheet) {
-           const VV = Array.from(GV.parentStyleSheet.cssRules).indexOf(GV);
-           FV.unshift(VV)
+         return this._devices[ii] && void 0 !== this._devices[ii][ui] ? this._devices[ii][ui] : null
+       }
+       getDeviceSources(ii) {
+         return this._devices[ii] ? this._devices[ii].filter((ii => !!ii)) : []
+       }
+       constructor(ii) {
+         const ui = Object.keys(qi).length / 2;
+         this._devices = new Array(ui), this._firstDevice = new Array(ui), this._engine = ii, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new oi(ii)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new mi.b((ii => {
+           for (const ui of this._devices)
+             if (ui)
+               for (const Ui of ui) Ui && this.onDeviceConnectedObservable.notifyObserver(ii, Ui)
+         })), this.onDeviceDisconnectedObservable = new mi.b, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = ii.Aui.add((() => {
+           this.dispose()
+         }))
+       }
+       dispose() {
+ ... (33 more added lines; see GitHub link above)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7607-L7616` → after: `L29559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29559) · [Before (L7607-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7607-L7616)

```diff
-         return FV
-       }(VV, [])
-     }
- 
-     function kK(VV, GV, FV) {
-       let kV, iV;
-       return VV ? (VV.ownerNode ? kV = GV.getId(VV.ownerNode) : iV = FV.getId(VV), {
-         styleId: iV,
-         id: kV
-       }) : {}
+       }
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7618-L7651` → after: `L29561-L29590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29561-L29590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29561-L29590) · [Before (L7618-L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7618-L7651)

```diff
- 
-     function iK(VV, GV) {
-       let {
-         mirror: FV,
-         stylesheetManager: kV
-       } = VV;
-       var iV, lV, fV;
-       let KV = null;
-       KV = "#document" === GV.nodeName ? FV.getId(GV) : FV.getId(Vf.host(GV));
-       const yV = "#document" === GV.nodeName ? null == (iV = GV.defaultView) ? void 0 : iV.Document : null == (fV = null == (lV = GV.ownerDocument) ? void 0 : lV.defaultView) ? void 0 : fV.ShadowRoot,
-         IV = (null == yV ? void 0 : yV.prototype) ? Object.getOwnPropertyDescriptor(null == yV ? void 0 : yV.prototype, "adoptedStyleSheets") : void 0;
-       return null !== KV && -1 !== KV && yV && IV ? (Object.defineProperty(GV, "adoptedStyleSheets", {
-         configurable: IV.configurable,
-         enumerable: IV.enumerable,
-         get() {
-           var VV;
- ... (18 more removed lines; see GitHub link above)
+     class xi {}
+     xi._IsPickingAvailable = !1;
+     class ai {
+       constructor() {
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
+       }
+       get singleClick() {
+         return this._singleClick
+       }
+       get Gv() {
+         return this._doubleClick
+       }
+       get hasSwiped() {
+         return this._hasSwiped
+       }
+       get ignore() {
+ ... (14 more added lines; see GitHub link above)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7653-L7700` → after: `L29592-L29629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29592-L29629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29592-L29629) · [Before (L7653-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7653-L7700)

```diff
- 
-     function lK(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const FV = VV.doc.defaultView;
-       if (!FV) return () => {};
-       let kV;
-       ! function(VV, GV) {
-         const {
-           mutationCb: FV,
-           mousemoveCb: kV,
-           mouseInteractionCb: iV,
-           scrollCb: lV,
-           viewportResizeCb: fV,
-           inputCb: KV,
-           mediaInteractionCb: yV,
-           styleSheetRuleCb: IV,
- ... (32 more removed lines; see GitHub link above)
+     class Ai {
+       constructor(ii) {
+         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
+       }
+       get meshUnderPointer() {
+         return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
+       }
+       getMeshUnderPointerByPointerId(ii) {
+         return this._meshUnderPointerId[ii] || null
+       }
+       get unTranslatedPointer() {
+         return new vi.l(this._unTranslatedPointerX, this._unTranslatedPointerY)
+       }
+       get pointerX() {
+         return this._pointerX
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7702-L7811` → after: `L29631-L29678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29631-L29678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29631-L29678) · [Before (L7702-L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7702-L7811)

```diff
-       }(VV, GV);
-       let iV = () => {};
-       VV.recordDOM && ([kV, iV] = bf(VV, VV.doc));
-       const lV = function(VV) {
-           let {
-             mousemoveCb: GV,
-             sampling: FV,
-             doc: kV,
-             mirror: iV
-           } = VV;
-           if (!1 === FV.mousemove) return () => {};
-           const lV = "number" === typeof FV.mousemove ? FV.mousemove : 50,
-             fV = "number" === typeof FV.mousemoveCallback ? FV.mousemoveCallback : 500;
-           let KV, yV = [];
-           const IV = lf(sf((VV => {
-               const FV = Date.now() - KV;
- ... (94 more removed lines; see GitHub link above)
+         const Wi = ui.inputIndex >= gi.MouseWheelX && ui.inputIndex <= gi.MouseWheelZ ? ti.b.POINTERWHEEL : ti.b.POINTERMOVE;
+         let mi;
+         Ui.onPointerMove && (ii = ii || this._pickMove(ui), Ui.onPointerMove(ui, ii, Wi)), ii ? (mi = new ti.d(Wi, ui, ii), this._setRayOnPointerInfo(ii, ui)) : (mi = new ti.d(Wi, ui, null, this), this._movePointerInfo = mi), Ui.onPointerObservable.hasObservers() && Ui.onPointerO … [truncated]
+       }
+       _setRayOnPointerInfo(ii, ui) {
+         const Ui = this._scene;
+         ii && xi._IsPickingAvailable && (ii.ray || (ii.ray = Ui.createPickingRay(ui.offsetX, ui.offsetY, vi.d.Identity(), Ui.activeCamera)))
+       }
+       _addCameraPointerObserver(ii, ui) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(ii, ui)
+       }
+       _removeCameraPointerObserver(ii) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(ii)
+       }
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+ ... (32 more added lines; see GitHub link above)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7813-L7822` → after: `L29680-L29704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29680-L29704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29680-L29704) · [Before (L7813-L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7813-L7822)

```diff
- 
-           function LV(VV, FV) {
-             const iV = GK.get(VV);
-             if (!iV || iV.text !== FV.text || iV.isChecked !== FV.isChecked) {
-               GK.set(VV, FV);
-               const iV = kV.getId(VV);
-               sf(GV)({
-                 ...FV,
-                 id: iV
-               })
+         } else this.setPointerOverMesh(null, ui.pointerId, ii, ui)
+       }
+       simulatePointerMove(ii, ui) {
+         const Ui = new PointerEvent("pointermove", ui);
+         Ui.inputIndex = gi.Move, this._checkPrePointerObservable(ii, Ui, ti.b.POINTERMOVE) || this._processPointerMove(ii, Ui)
+       }
+       simulatePointerDown(ii, ui) {
+         const Ui = new PointerEvent("pointerdown", ui);
+         Ui.inputIndex = Ui.button + 2, this._checkPrePointerObservable(ii, Ui, ti.b.POINTERDOWN) || this._processPointerDown(ii, Ui)
+       }
+       _processPointerDown(ii, ui) {
+         const Ui = this._scene;
+         if (ii?.pickedMesh) {
+           this._pickedDownMesh = ii.pickedMesh;
+           const ei = ii.pickedMesh._getActionManagerForTrigger();
+           if (ei) {
+ ... (9 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L7825-L8086` → after: `L29711-L29732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29711-L29732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29711-L29732) · [Before (L7825-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L7825-L8086)

```diff
-           const jV = ("last" === dV.input ? ["change"] : ["input", "change"]).map((VV => Gf(VV, sf(MV), FV))),
-             RV = FV.defaultView;
-           if (!RV) return () => {
-             jV.forEach((VV => VV()))
-           };
-           const eV = RV.Object.getOwnPropertyDescriptor(RV.HTMLInputElement.prototype, "value"),
-             gV = [
-               [RV.HTMLInputElement.prototype, "value"],
-               [RV.HTMLInputElement.prototype, "checked"],
-               [RV.HTMLSelectElement.prototype, "value"],
-               [RV.HTMLTextAreaElement.prototype, "value"],
-               [RV.HTMLSelectElement.prototype, "selectedIndex"],
-               [RV.HTMLOptionElement.prototype, "selected"]
-             ];
-           return eV && eV.set && jV.push(...gV.map((VV => ff(VV[0], VV[1], {
-             set() {
- ... (246 more removed lines; see GitHub link above)
+         } else
+           for (const Wi of Ui._pointerDownStage) ii = Wi.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ii, ui, !1);
+         let ei;
+         const Ri = ti.b.POINTERDOWN;
+         ii ? (Ui.onPointerDown && Ui.onPointerDown(ui, ii, Ri), ei = new ti.d(Ri, ui, ii), this._setRayOnPointerInfo(ii, ui)) : ei = new ti.d(Ri, ui, null, this), Ui.onPointerObservable.hasObservers() && Ui.onPointerObservable.notifyObservers(ei, Ri)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(ii, ui, Ui) {
+         const ei = new PointerEvent("pointerup", ui);
+         ei.inputIndex = gi.Move;
+         const Ri = new ai;
+         Ui ? Ri.Gv = !0 : Ri.singleClick = !0, this._checkPrePointerObservable(ii, ei, ti.b.POINTERUP) || this._processPointerUp(ii, ei, Ri)
+       }
+       _processPointerUp(ii, ui, Ui) {
+ ... (6 more added lines; see GitHub link above)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8088-L8123` → after: `L29734-L29752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29734-L29752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29734-L29752) · [Before (L8088-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8088-L8123)

```diff
-         }));
-         return iV.push((() => {
-           kV.FontFace = fV
-         })), iV.push(KV), sf((() => {
-           iV.forEach((VV => VV()))
-         }))
-       }(VV)));
-       const RV = function(VV) {
-           const {
-             doc: GV,
-             mirror: FV,
-             blockClass: kV,
-             blockSelector: iV,
-             selectionCb: lV
-           } = VV;
-           let fV = !0;
- ... (20 more removed lines; see GitHub link above)
+           const Ri = ii.pickedMesh._getActionManagerForTrigger();
+           if (Ri && !Ui.ignore) {
+             Ri.processTrigger(7, Zi.CreateNew(ii.pickedMesh, ui, ii)), !Ui.hasSwiped && Ui.singleClick && Ri.processTrigger(1, Zi.CreateNew(ii.pickedMesh, ui, ii));
+             const ei = ii.pickedMesh._getActionManagerForTrigger(6);
+             Ui.Gv && ei && ei.processTrigger(6, Zi.CreateNew(ii.pickedMesh, ui, ii))
+           }
+         } else if (!Ui.ignore)
+           for (const Ri of ei._pointerUpStage) ii = Ri.action(this._unTranslatedPointerX, this._unTranslatedPointerY, ii, ui, Ui.Gv);
+         if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
+           const ii = this._pickedDownMesh._getActionManagerForTrigger(16);
+           ii && ii.processTrigger(16, Zi.CreateNew(this._pickedDownMesh, ui))
+         }
+         if (!Ui.ignore) {
+           const Ri = new ti.d(ti.b.POINTERUP, ui, ii);
+           if (this._setRayOnPointerInfo(ii, ui), ei.onPointerObservable.notifyObservers(Ri, ti.b.POINTERUP), ei.onPointerUp && ei.onPointerUp(ui, ii, ti.b.POINTERUP), !Ui.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
+             let Ri = 0;
+ ... (3 more added lines; see GitHub link above)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8125-L8146` → after: `L29754-L29799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29754-L29799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29754-L29799) · [Before (L8125-L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8125-L8146)

```diff
-             lV({
-               ranges: KV
-             })
-           }));
-           return KV(), Gf("selectionchange", KV)
-         }(VV),
-         eV = function(VV) {
-           let {
-             doc: GV,
-             customElementCb: FV
-           } = VV;
-           const kV = GV.defaultView;
-           return kV && kV.customElements ? Ql(kV.customElements, "define", (function(VV) {
-             return function(GV, kV, iV) {
-               try {
-                 FV({
- ... (6 more removed lines; see GitHub link above)
+           }
+         }
+       }
+       isPointerCaptured() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[ii]
+       }
+       attachControl() {
+         let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const Ri = this._scene,
+           Wi = Ri.FX();
+         ei || (ei = Wi.getInputElement()), this._alreadyAttached && this.detachControl(), ei && (this._alreadyAttachedTo = ei), this._deviceSourceManager = new Fi(Wi), this._initActionManager = ii => {
+           if (!this._meshPickProceed) {
+ ... (30 more added lines; see GitHub link above)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8148` → after: `L29801-L29802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29801-L29802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29801-L29802) · [Before (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8148)

```diff
-               return VV.apply(this, [GV, kV, iV])
+               let Ii = ii.hasSpecificMask(ti.b.POINTERDOUBLETAP) || ui.hasSpecificMask(ti.b.POINTERDOUBLETAP);
+               !Ii && Ti.HasSpecificTrigger(6) && (Wi = this._initActionManager(Wi, Ri), Wi && (Ii = Wi.hasSpecificTrigger(6))), Ii && (mi === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < Ai.DoubleClickDelay && !this._doubleClickOccured ? (Ri.has … [truncated]
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8150-L8156` → after: `L29804-L29902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29804-L29902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29804-L29902) · [Before (L8150-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8150-L8156)

```diff
-           })) : () => {}
-         }(VV),
-         gV = [];
-       for (const YV of VV.plugins) gV.push(YV.observer(YV.callback, FV, YV.options));
-       return sf((() => {
-         Nf.forEach((VV => VV.reset())), null == kV || kV.disconnect(), iV(), lV(), fV(), KV(), yV(), IV(), dV(), XV(), MV(), LV(), jV(), RV(), eV(), gV.forEach((VV => VV()))
-       }))
+           }
+           li || ei(Ri, this._currentPickResult)
+         }, this._onPointerMove = ii => {
+           if (this._updatePointerPosition(ii), this._latestPointerMoveEvents.set(ii.pointerId, {
+               event: ii,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > Ai.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > Ai.DragMovementThreshold), Wi.isPointerLo … [truncated]
+           if (!Ri.cameraToUseForPointers && !Ri.activeCamera) return;
+           if (Ri.skipPointerMovePicking) return void this._processPointerMove(new Di.b, ii);
+           this._ensurePointerMovePredicate();
+           const ui = Ri._registeredActions > 0 || Ri.constantlyUpdateMeshUnderPointer ? this._pickMove(ii) : null;
+           this._processPointerMove(ui, ii)
+         }, this._onPointerDown = ii => {
+ ... (83 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8158-L8160` → after: `L29904-L29912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29904-L29912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29904-L29912) · [Before (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8158-L8160)

```diff
- 
-     function fK(VV) {
-       return "undefined" !== typeof window[VV]
+     Ai.DragMovementThreshold = 10, Ai.LongPressDelay = 500, Ai.DoubleClickDelay = 300, Ai.ExclusiveDoubleClickMode = !1;
+     var Mi = Ui(43383),
+       bi = Ui(43489),
+       Ji = Ui(43640);
+     class wi {
+       static get UniqueId() {
+         const ii = this._UniqueIdCounter;
+         return this._UniqueIdCounter++, ii
+       }
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8162-L8164` → after: `L29914-L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29914-L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29914-L29921) · [Before (L8162-L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8162-L8164)

```diff
- 
-     function KK(VV) {
-       return Boolean("undefined" !== typeof window[VV] && window[VV].prototype && "insertRule" in window[VV].prototype && "deleteRule" in window[VV].prototype)
+     wi._UniqueIdCounter = 1;
+     var Bi = Ui(43495),
+       Li = Ui(43657),
+       Ci = Ui(43425);
+     class iu {
+       constructor() {
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
+       }
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8167-L8168` → after: `L29932-L30164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR29932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L29932-L30164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L29932-L30164) · [Before (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8167-L8168)

```diff
-       constructor(VV) {
-         lV(this, "iframeIdToRemoteIdMap", new WeakMap), lV(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = VV
+       static DefaultMaterialFactory(ii) {
+         throw (0, Oi.j)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, Oi.j)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+         return this._clearColor
+       }
+       set clearColor(ii) {
+         ii !== this._clearColor && (this._clearColor = ii, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       }
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
+       }
+       get performancePriority() {
+ ... (217 more added lines; see GitHub link above)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8170-L8174` → after: `L30166-L30167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30166-L30167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30166-L30167) · [Before (L8170-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8170-L8174)

```diff
-       getId(VV, GV, FV, kV) {
-         const iV = FV || this.getIdToRemoteIdMap(VV),
-           lV = kV || this.getRemoteIdToIdMap(VV);
-         let fV = iV.get(GV);
-         return fV || (fV = this.generateIdFn(), iV.set(GV, fV), lV.set(fV, GV)), fV
+       get activeCamera() {
+         return this._activeCamera
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8176-L8179` → after: `L30169-L30170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30169-L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30169-L30170) · [Before (L8176-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8176-L8179)

```diff
-       getIds(VV, GV) {
-         const FV = this.getIdToRemoteIdMap(VV),
-           kV = this.getRemoteIdToIdMap(VV);
-         return GV.map((GV => this.getId(VV, GV, FV, kV)))
+       set activeCamera(ii) {
+         ii !== this._activeCamera && (this._activeCamera = ii, this.onActiveCameraChanged.notifyObservers(this))
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8181-L8185` → after: `L30172-L30173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30172-L30173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30172-L30173) · [Before (L8181-L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8181-L8185)

```diff
-       getRemoteId(VV, GV, FV) {
-         const kV = FV || this.getRemoteIdToIdMap(VV);
-         if ("number" !== typeof GV) return GV;
-         const iV = kV.get(GV);
-         return iV || -1
+       get _hasDefaultMaterial() {
+         return lU.DefaultMaterialFactory !== lU._OriginalDefaultMaterialFactory
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8187-L8189` → after: `L30175-L30176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30175-L30176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30175-L30176) · [Before (L8187-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8187-L8189)

```diff
-       getRemoteIds(VV, GV) {
-         const FV = this.getRemoteIdToIdMap(VV);
-         return GV.map((GV => this.getRemoteId(VV, GV, FV)))
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = lU.DefaultMaterialFactory(this)), this._defaultMaterial
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8191-L8193` → after: `L30178-L30179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30178-L30179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30178-L30179) · [Before (L8191-L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8191-L8193)

```diff
-       reset(VV) {
-         if (!VV) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
-         this.iframeIdToRemoteIdMap.delete(VV), this.iframeRemoteIdToIdMap.delete(VV)
+       set defaultMaterial(ii) {
+         this._defaultMaterial = ii
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8195-L8197` → after: `L30181-L30182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30181-L30182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30181-L30182) · [Before (L8195-L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8195-L8197)

```diff
-       getIdToRemoteIdMap(VV) {
-         let GV = this.iframeIdToRemoteIdMap.get(VV);
-         return GV || (GV = new Map, this.iframeIdToRemoteIdMap.set(VV, GV)), GV
+       set texturesEnabled(ii) {
+         this._texturesEnabled !== ii && (this._texturesEnabled = ii, this.markAllMaterialsAsDirty(1))
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8199-L8201` → after: `L30184-L30185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30184-L30185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30184-L30185) · [Before (L8199-L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8199-L8201)

```diff
-       getRemoteIdToIdMap(VV) {
-         let GV = this.iframeRemoteIdToIdMap.get(VV);
-         return GV || (GV = new Map, this.iframeRemoteIdToIdMap.set(VV, GV)), GV
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8203-L8206` → after: `L30187-L30188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30187-L30188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30187-L30188) · [Before (L8203-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8203-L8206)

```diff
-     }
-     class IK {
-       constructor(VV) {
-         lV(this, "iframes", new WeakMap), lV(this, "crossOriginIframeMap", new WeakMap), lV(this, "crossOriginIframeMirror", new yK(nV)), lV(this, "crossOriginIframeStyleMirror"), lV(this, "crossOriginIframeRootIdMap", new WeakMap), lV(this, "mirror"), lV(this, "mutationCb"), lV( … [truncated]
+       get frameGraph() {
+         return this._frameGraph
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8208-L8209` → after: `L30190-L30192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30190-L30192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30190-L30192) · [Before (L8208-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8208-L8209)

```diff
-       addIframe(VV) {
-         this.iframes.set(VV, !0), VV.contentWindow && this.crossOriginIframeMap.set(VV.contentWindow, VV)
+       set frameGraph(ii) {
+         if (this._frameGraph) return this._frameGraph = ii, void(ii || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = ii, ii && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8211-L8212` → after: `L30194-L30195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30194-L30195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30194-L30195) · [Before (L8211-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8211-L8212)

```diff
-       addLoadListener(VV) {
-         this.loadListener = VV
+       set skeletonsEnabled(ii) {
+         this._skeletonsEnabled !== ii && (this._skeletonsEnabled = ii, this.markAllMaterialsAsDirty(8))
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8214-L8235` → after: `L30197-L30198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30197-L30198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30197-L30198) · [Before (L8214-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8214-L8235)

```diff
-       attachIframe(VV, GV) {
-         var FV, kV;
-         this.mutationCb({
-           adds: [{
-             parentId: this.mirror.getId(VV),
-             nextId: null,
-             node: GV
-           }],
-           removes: [],
-           texts: [],
-           attributes: [],
-           isAttachIframe: !0
-         }), this.recordCrossOriginIframes && (null == (FV = VV.contentWindow) || FV.addEventListener("message", this.handleMessage.bind(this))), null == (kV = this.loadListener) || kV.call(this, VV), VV.contentDocument && VV.contentDocument.adoptedStyleSheets && VV.contentDocumen … [truncated]
-       }
-       handleMessage(VV) {
-         const GV = VV;
- ... (6 more removed lines; see GitHub link above)
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8237-L8311` → after: `L30200-L30201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30200-L30201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30200-L30201) · [Before (L8237-L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8237-L8311)

```diff
-       transformCrossOriginEvent(VV, GV) {
-         var FV;
-         switch (GV.type) {
-           case Cf.FullSnapshot: {
-             this.crossOriginIframeMirror.reset(VV), this.crossOriginIframeStyleMirror.reset(VV), this.replaceIdOnNode(GV.data.node, VV);
-             const FV = GV.data.node.id;
-             return this.crossOriginIframeRootIdMap.set(VV, FV), this.patchRootIdOnNode(GV.data.node, FV), {
-               timestamp: GV.timestamp,
-               type: Cf.IncrementalSnapshot,
-               data: {
-                 source: Uf.Mutation,
-                 adds: [{
-                   parentId: this.mirror.getId(VV),
-                   nextId: null,
-                   node: GV.data.node
-                 }],
- ... (59 more removed lines; see GitHub link above)
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = lU.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8313-L8315` → after: `L30203-L30204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30203-L30204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30203-L30204) · [Before (L8313-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8313-L8315)

```diff
-       replace(VV, GV, FV, kV) {
-         for (const iV of kV)(Array.isArray(GV[iV]) || "number" === typeof GV[iV]) && (Array.isArray(GV[iV]) ? GV[iV] = VV.getIds(FV, GV[iV]) : GV[iV] = VV.getId(FV, GV[iV]));
-         return GV
+       get renderingManager() {
+         return this._renderingManager
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8317-L8318` → after: `L30206-L30207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30206-L30207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30206-L30207) · [Before (L8317-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8317-L8318)

```diff
-       replaceIds(VV, GV, FV) {
-         return this.replace(this.crossOriginIframeMirror, VV, GV, FV)
+       get frustumPlanes() {
+         return this._frustumPlanes
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8320-L8321` → after: `L30209-L30213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30209-L30213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30209-L30213) · [Before (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8320-L8321)

```diff
-       replaceStyleIds(VV, GV, FV) {
-         return this.replace(this.crossOriginIframeStyleMirror, VV, GV, FV)
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const ii of this._transientComponents) ii.register();
+           this._transientComponents.length = 0
+         }
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8323-L8326` → after: `L30215-L30218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30215-L30218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30215-L30218) · [Before (L8323-L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8323-L8326)

```diff
-       replaceIdOnNode(VV, GV) {
-         this.replaceIds(VV, GV, ["id", "rootId"]), "childNodes" in VV && VV.childNodes.forEach((VV => {
-           this.replaceIdOnNode(VV, GV)
-         }))
+       _addComponent(ii) {
+         this._components.push(ii), this._transientComponents.push(ii);
+         const ui = ii;
+         ui.addFromContainer && ui.serialize && this._serializableComponents.push(ui)
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8328-L8331` → after: `L30220-L30223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30220-L30223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30220-L30223) · [Before (L8328-L8331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8328-L8331)

```diff
-       patchRootIdOnNode(VV, GV) {
-         VV.type === Wf.Document || VV.rootId || (VV.rootId = GV), "childNodes" in VV && VV.childNodes.forEach((VV => {
-           this.patchRootIdOnNode(VV, GV)
-         }))
+       _getComponent(ii) {
+         for (const ui of this._components)
+           if (ui.name === ii) return ui;
+         return null
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8333-L8362` → after: `L30225-L30226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30225-L30226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30225-L30226) · [Before (L8333-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8333-L8362)

```diff
-     }
-     class dK {
-       constructor(VV) {
-         lV(this, "shadowDoms", new WeakSet), lV(this, "mutationCb"), lV(this, "scrollCb"), lV(this, "bypassOptions"), lV(this, "mirror"), lV(this, "restoreHandlers", []), this.mutationCb = VV.mutationCb, this.scrollCb = VV.scrollCb, this.bypassOptions = VV.bypassOptions, this.mir … [truncated]
-       }
-       init() {
-         this.reset(), this.patchAttachShadow(Element, document)
-       }
-       addShadowRoot(VV, GV) {
-         if (!tV(VV)) return;
-         if (this.shadowDoms.has(VV)) return;
-         this.shadowDoms.add(VV);
-         const [FV] = bf({
-           ...this.bypassOptions,
-           doc: GV,
-           mutationCb: this.mutationCb,
- ... (14 more removed lines; see GitHub link above)
+       get uniqueId() {
+         return this._uniqueId
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8364-L8365` → after: `L30228-L30245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30228-L30245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30228-L30245) · [Before (L8364-L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8364-L8365)

```diff
-       observeAttachShadow(VV) {
-         VV.contentWindow && VV.contentDocument && this.patchAttachShadow(VV.contentWindow.Element, VV.contentDocument)
+       constructor(ii, ui) {
+         this._inputManager = new Ai(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new bi.d(.2, .2, .3, 1), this.onClearColorChangedObservable = new mi.b, … [truncated]
+           data: [],
+           length: 0
+         }, this._defaultSubMeshCandidates = {
+           data: [],
+           length: 0
+         }, this.onReadyTimeoutObservable = new mi.b, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         const Ui = {
+           useGeometryUniqueIdsMap: !0,
+           useMaterialMeshMap: !0,
+           useClonedMeshMap: !0,
+           virtual: !1,
+           defaultCameraLayerMask: 268435455,
+           defaultRenderableLayerMask: 268435455,
+           ...ui
+ ... (2 more added lines; see GitHub link above)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8367-L8375` → after: `L30247-L30248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30247-L30248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30247-L30248) · [Before (L8367-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8367-L8375)

```diff
-       patchAttachShadow(VV, GV) {
-         const FV = this;
-         this.restoreHandlers.push(Ql(VV.prototype, "attachShadow", (function(VV) {
-           return function(kV) {
-             const iV = VV.call(this, kV),
-               lV = Vf.shadowRoot(this);
-             return lV && Df(this) && FV.addShadowRoot(lV, GV), iV
-           }
-         })))
+       getClassName() {
+         return "Scene"
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8377-L8382` → after: `L30250-L30251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30250-L30251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30250-L30251) · [Before (L8377-L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8377-L8382)

```diff
-       reset() {
-         this.restoreHandlers.forEach((VV => {
-           try {
-             VV()
-           } catch (GV) {}
-         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
+       _getDefaultMeshCandidates() {
+         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8384-L8404` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30253-L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30253-L30254) · [Before (L8384-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8384-L8404)

```diff
-     }
-     for (var XK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", MK = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), LK = 0; LK < 64; LK++) MK[XK.charCodeAt(LK)] = LK;
-     const jK = new Map;
-     const RK = (VV, GV, FV) => {
-       if (!VV || !YK(VV, GV) && "object" !== typeof VV) return;
-       const kV = function(VV, GV) {
-         let FV = jK.get(VV);
-         return FV || (FV = new Map, jK.set(VV, FV)), FV.has(GV) || FV.set(GV, []), FV.get(GV)
-       }(FV, VV.constructor.name);
-       let iV = kV.indexOf(VV);
-       return -1 === iV && (iV = kV.length, kV.push(VV)), iV
-     };
- 
-     function eK(VV, GV, FV) {
-       if (VV instanceof Array) return VV.map((VV => eK(VV, GV, FV)));
-       if (null === VV) return VV;
- ... (5 more removed lines; see GitHub link above)
+       _getDefaultSubMeshCandidates(ii) {
+         return this._defaultSubMeshCandidates.data = ii.Mui, this._defaultSubMeshCandidates.length = ii.Mui.length, this._defaultSubMeshCandidates
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8406-L8416` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30256-L30257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30256-L30257) · [Before (L8406-L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8406-L8416)

```diff
-       if (VV instanceof ArrayBuffer) {
-         return {
-           rr_type: VV.constructor.name,
-           base64: function(VV) {
-             var GV, FV = new Uint8Array(VV),
-               kV = FV.length,
-               iV = "";
-             for (GV = 0; GV < kV; GV += 3) iV += XK[FV[GV] >> 2], iV += XK[(3 & FV[GV]) << 4 | FV[GV + 1] >> 4], iV += XK[(15 & FV[GV + 1]) << 2 | FV[GV + 2] >> 6], iV += XK[63 & FV[GV + 2]];
-             return kV % 3 === 2 ? iV = iV.substring(0, iV.length - 1) + "=" : kV % 3 === 1 && (iV = iV.substring(0, iV.length - 2) + "=="), iV
-           }(VV)
-         }
+       setDefaultCandidateProviders() {
+         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = ii => this._getDefaultSubMeshCandidates(ii), this.getIntersectingSubMeshCandidates = (ii, ui) => this._getDefaultSubMeshCandidates(ii), this.getCollidingSubMeshCandida … [truncated]
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8418-L8422` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30259-L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30259-L30260) · [Before (L8418-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8418-L8422)

```diff
-       if (VV instanceof DataView) {
-         return {
-           rr_type: VV.constructor.name,
-           args: [eK(VV.buffer, GV, FV), VV.byteOffset, VV.byteLength]
-         }
+       get meshUnderPointer() {
+         return this._inputManager.meshUnderPointer
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8424-L8432` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30262-L30263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30262-L30263) · [Before (L8424-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8424-L8432)

```diff
-       if (VV instanceof HTMLImageElement) {
-         const GV = VV.constructor.name,
-           {
-             src: FV
-           } = VV;
-         return {
-           rr_type: GV,
-           src: FV
-         }
+       get pointerX() {
+         return this._inputManager.pointerX
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8434-L8438` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30265-L30266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30265-L30266) · [Before (L8434-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8434-L8438)

```diff
-       if (VV instanceof HTMLCanvasElement) {
-         return {
-           rr_type: "HTMLImageElement",
-           src: VV.toDataURL()
-         }
+       set pointerX(ii) {
+         this._inputManager.pointerX = ii
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8440-L8444` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30268-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30268-L30269) · [Before (L8440-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8440-L8444)

```diff
-       if (VV instanceof ImageData) {
-         return {
-           rr_type: VV.constructor.name,
-           args: [eK(VV.data, GV, FV), VV.width, VV.height]
-         }
+       get pointerY() {
+         return this._inputManager.pointerY
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8446-L8450` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30271-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30271-L30272) · [Before (L8446-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8446-L8450)

```diff
-       if (YK(VV, GV) || "object" === typeof VV) {
-         return {
-           rr_type: VV.constructor.name,
-           index: RK(VV, GV, FV)
-         }
+       set pointerY(ii) {
+         this._inputManager.pointerY = ii
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8452-L8483` → after: `L30274-L30275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30274-L30275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30274-L30275) · [Before (L8452-L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8452-L8483)

```diff
-       return VV
-     }
-     const gK = (VV, GV, FV) => VV.map((VV => eK(VV, GV, FV))),
-       YK = (VV, GV) => {
-         const FV = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((VV => "function" ===  … [truncated]
-         return Boolean(FV.find((FV => VV instanceof GV[FV])))
-       };
- 
-     function wK(VV, GV, FV, kV) {
-       const iV = [];
-       try {
-         const lV = Ql(VV.HTMLCanvasElement.prototype, "getContext", (function(VV) {
-           return function(iV) {
-             for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
-             if (!Xf(this, GV, FV, !0)) {
-               const VV = function(VV) {
- ... (16 more removed lines; see GitHub link above)
+       getCachedMaterial() {
+         return this._cachedMaterial
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8485-L8486` → after: `L30277-L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30277-L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30277-L30278) · [Before (L8485-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8485-L8486)

```diff
-       return () => {
-         iV.forEach((VV => VV()))
+       getCachedEffect() {
+         return this._cachedEffect
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8488-L8548` → after: `L30280-L30281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30280-L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30280-L30281) · [Before (L8488-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8488-L8548)

```diff
-     }
- 
-     function oK(VV, GV, FV, kV, iV, lV) {
-       const fV = [],
-         KV = Object.getOwnPropertyNames(VV);
-       for (const yV of KV)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(yV)) try {
-           if ("function" !== typeof VV[yV]) continue;
-           const KV = Ql(VV, yV, (function(VV) {
-             return function() {
-               for (var fV = arguments.length, KV = new Array(fV), IV = 0; IV < fV; IV++) KV[IV] = arguments[IV];
-               const dV = VV.apply(this, KV);
-               if (RK(dV, lV, this), "tagName" in this.canvas && !Xf(this.canvas, kV, iV, !0)) {
-                 const VV = gK(KV, lV, this),
-                   kV = {
-                     type: GV,
- ... (45 more removed lines; see GitHub link above)
+       getCachedVisibility() {
+         return this._cachedVisibility
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8550-L8569` → after: `L30283-L30285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30283-L30285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30283-L30285) · [Before (L8550-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8550-L8569)

```diff
-     }
-     class AK {
-       constructor(VV) {
-         lV(this, "pendingCanvasMutations", new Map), lV(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), lV(this, "mirror"), lV(this, "mutationCb"), lV(this, "resetObservers"), lV(this, "frozen", !1), lV(this, "locked", !1), lV(this, "processMutation", ((VV, GV) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(VV) || this.pendingCanvasMutations.set(VV, []), this.pendingCanvasMutatio … [truncated]
-         }));
-         const {
-           sampling: GV = "all",
-           win: FV,
-           blockClass: kV,
-           blockSelector: iV,
-           recordCanvas: fV,
-           dataURLOptions: KV
- ... (4 more removed lines; see GitHub link above)
+       isCachedMaterialInvalid(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         return this._cachedEffect !== ui || this._cachedMaterial !== ii || this._cachedVisibility !== Ui
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8571-L8572` → after: `L30287-L30288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30287-L30288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30287-L30288) · [Before (L8571-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8571-L8572)

```diff
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
+       FX() {
+         return this._engine
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8574-L8575` → after: `L30290-L30291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30290-L30291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30290-L30291) · [Before (L8574-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8574-L8575)

```diff
-       freeze() {
-         this.frozen = !0
+       getTotalVertices() {
+         return this._totalVertices.current
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8577-L8578` → after: `L30293-L30294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30293-L30294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30293-L30294) · [Before (L8577-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8577-L8578)

```diff
-       unfreeze() {
-         this.frozen = !1
+       get totalVerticesPerfCounter() {
+         return this._totalVertices
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8580-L8581` → after: `L30296-L30297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30296-L30297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30296-L30297) · [Before (L8580-L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8580-L8581)

```diff
-       lock() {
-         this.locked = !0
+       getActiveIndices() {
+         return this._activeIndices.current
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8583-L8584` → after: `L30299-L30300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30299-L30300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30299-L30300) · [Before (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8583-L8584)

```diff
-       unlock() {
-         this.locked = !1
+       get totalActiveIndicesPerfCounter() {
+         return this._activeIndices
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8586-L8652` → after: `L30302-L30303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30302-L30303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30302-L30303) · [Before (L8586-L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8586-L8652)

```diff
-       initCanvasFPSObserver(VV, GV, FV, kV, iV) {
-         const lV = wK(GV, FV, kV, !0),
-           fV = new Map,
-           KV = new qK;
-         KV.onmessage = VV => {
-           const {
-             id: GV
-           } = VV.data;
-           if (fV.set(GV, !1), !("base64" in VV.data)) return;
-           const {
-             base64: FV,
-             type: kV,
-             width: iV,
-             height: lV
-           } = VV.data;
-           this.mutationCb({
- ... (51 more removed lines; see GitHub link above)
+       getActiveParticles() {
+         return this._activeParticles.current
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8654-L8701` → after: `L30305-L30306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30305-L30306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30305-L30306) · [Before (L8654-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8654-L8701)

```diff
-       initCanvasMutationObserver(VV, GV, FV) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const kV = wK(VV, GV, FV, !1),
-           iV = function(VV, GV, FV, kV) {
-             const iV = [],
-               lV = Object.getOwnPropertyNames(GV.CanvasRenderingContext2D.prototype);
-             for (const fV of lV) try {
-               if ("function" !== typeof GV.CanvasRenderingContext2D.prototype[fV]) continue;
-               const lV = Ql(GV.CanvasRenderingContext2D.prototype, fV, (function(iV) {
-                 return function() {
-                   for (var lV = arguments.length, KV = new Array(lV), yV = 0; yV < lV; yV++) KV[yV] = arguments[yV];
-                   return Xf(this.canvas, FV, kV, !0) || setTimeout((() => {
-                     const FV = gK(KV, GV, this);
-                     VV(this.canvas, {
-                       type: uf["2D"],
-                       property: fV,
- ... (32 more removed lines; see GitHub link above)
+       get activeParticlesPerfCounter() {
+         return this._activeParticles
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8703-L8704` → after: `L30308-L30309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30308-L30309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30308-L30309) · [Before (L8703-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8703-L8704)

```diff
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
+       getActiveBones() {
+         return this._activeBones.current
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8706-L8736` → after: `L30311-L30312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30311-L30312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30311-L30312) · [Before (L8706-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8706-L8736)

```diff
-       startRAFTimestamping() {
-         const VV = GV => {
-           this.rafStamps.latestId = GV, requestAnimationFrame(VV)
-         };
-         requestAnimationFrame(VV)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((VV, GV) => {
-           const FV = this.mirror.getId(GV);
-           this.flushPendingCanvasMutationFor(GV, FV)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       flushPendingCanvasMutationFor(VV, GV) {
-         if (this.frozen || this.locked) return;
-         const FV = this.pendingCanvasMutations.get(VV);
-         if (!FV || -1 === GV) return;
- ... (15 more removed lines; see GitHub link above)
+       get activeBonesPerfCounter() {
+         return this._activeBones
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8738-L8752` → after: `L30314-L30315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30314-L30315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30314-L30315) · [Before (L8738-L8752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8738-L8752)

```diff
-     }
-     class TK {
-       constructor(VV) {
-         lV(this, "trackedLinkElements", new WeakSet), lV(this, "mutationCb"), lV(this, "adoptedStyleSheetCb"), lV(this, "styleMirror", new pf), this.mutationCb = VV.mutationCb, this.adoptedStyleSheetCb = VV.adoptedStyleSheetCb
-       }
-       attachLinkElement(VV, GV) {
-         "_cssText" in GV.attributes && this.mutationCb({
-           adds: [],
-           removes: [],
-           texts: [],
-           attributes: [{
-             id: GV.id,
-             attributes: GV.attributes
-           }]
-         }), this.trackLinkElement(VV)
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8754-L8755` → after: `L30317-L30318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30317-L30318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30317-L30318) · [Before (L8754-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8754-L8755)

```diff
-       trackLinkElement(VV) {
-         this.trackedLinkElements.has(VV) || (this.trackedLinkElements.add(VV), this.trackStylesheetInLinkElement(VV))
+       getAnimationRatio() {
+         return void 0 !== this._animationRatio ? this._animationRatio : 1
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8757-L8774` → after: `L30320-L30321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30320-L30321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30320-L30321) · [Before (L8757-L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8757-L8774)

```diff
-       adoptStyleSheets(VV, GV) {
-         if (0 === VV.length) return;
-         const FV = {
-             id: GV,
-             styleIds: []
-           },
-           kV = [];
-         for (const iV of VV) {
-           let VV;
-           this.styleMirror.has(iV) ? VV = this.styleMirror.getId(iV) : (VV = this.styleMirror.add(iV), kV.push({
-             styleId: VV,
-             rules: Array.from(iV.rules || CSSRule, ((VV, GV) => ({
-               rule: AV(VV, iV.href),
-               index: GV
-             })))
-           })), FV.styleIds.push(VV)
- ... (2 more removed lines; see GitHub link above)
+       getRenderId() {
+         return this._renderId
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8776-L8777` → after: `L30323-L30324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30323-L30324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30323-L30324) · [Before (L8776-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8776-L8777)

```diff
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
+       getFrameId() {
+         return this._frameId
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8779-L8783` → after: `L30326-L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30326-L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30326-L30327) · [Before (L8779-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8779-L8783)

```diff
-       trackStylesheetInLinkElement(VV) {}
-     }
-     class cK {
-       constructor() {
-         lV(this, "nodeMap", new WeakMap), lV(this, "active", !1)
+       incrementRenderId() {
+         this._renderId++
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8785-L8787` → after: `L30329-L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30329-L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30329-L30330) · [Before (L8785-L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8785-L8787)

```diff
-       inOtherBuffer(VV, GV) {
-         const FV = this.nodeMap.get(VV);
-         return FV && Array.from(FV).some((VV => VV !== GV))
+       _createUbo() {
+         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8789-L8792` → after: `L30332-L30333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30332-L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30332-L30333) · [Before (L8789-L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8789-L8792)

```diff
-       add(VV, GV) {
-         this.active || (this.active = !0, requestAnimationFrame((() => {
-           this.nodeMap = new WeakMap, this.active = !1
-         }))), this.nodeMap.set(VV, (this.nodeMap.get(VV) || new Set).add(GV))
+       simulatePointerMove(ii, ui) {
+         return this._inputManager.simulatePointerMove(ii, ui), this
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8794-L8800` → after: `L30335-L30336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30335-L30336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30335-L30336) · [Before (L8794-L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8794-L8800)

```diff
-       destroy() {}
-     }
-     let pK, aK, BK, mK = !1;
-     try {
-       if (2 !== Array.from([1], (VV => 2 * VV))[0]) {
-         const VV = document.createElement("iframe");
-         document.body.appendChild(VV), Array.from = (null == (kV = VV.contentWindow) ? void 0 : kV.Array.from) || Array.from, document.body.removeChild(VV)
+       simulatePointerDown(ii, ui) {
+         return this._inputManager.simulatePointerDown(ii, ui), this
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8802-L8916` → after: `L30338-L30366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30338-L30366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30338-L30366) · [Before (L8802-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8802-L8916)

```diff
-     } catch (ey) {
-       console.debug("Unable to override Array.from", ey)
-     }
-     const DK = cV();
- 
-     function CK() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         emit: GV,
-         checkoutEveryNms: FV,
-         checkoutEveryNth: kV,
-         blockClass: iV = "rr-block",
-         blockSelector: lV = null,
-         ignoreClass: fV = "rr-ignore",
-         ignoreSelector: KV = null,
-         maskTextClass: yV = "rr-mask",
- ... (99 more removed lines; see GitHub link above)
+       simulatePointerUp(ii, ui, Ui) {
+         return this._inputManager.simulatePointerUp(ii, ui, Ui), this
+       }
+       isPointerCaptured() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._inputManager.isPointerCaptured(ii)
+       }
+       attachControl() {
+         let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._inputManager.attachControl(ii, ui, Ui)
+       }
+       detachControl() {
+         this._inputManager.detachControl()
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8918-L8923` → after: `L30368-L30370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30368-L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30368-L30370) · [Before (L8918-L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8918-L8923)

```diff
-         }),
-         PV = VV => pK({
-           type: Cf.IncrementalSnapshot,
-           data: {
-             source: Uf.CanvasMutation,
-             ...VV
+           const Wi = ei.hasThinInstances || "InstancedMesh" === ei.getClassName() || "InstancedLinesMesh" === ei.getClassName() || Ui.getCaps().instancedArrays && ei.instances.length > 0;
+           for (let ii = 0, ui = this._isReadyForMeshStage; ii < ui.length; ii++) {
+             ui[ii].action(ei, Wi) || (Ri = !1)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8925-L9222` → after: `L30372-L30383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30372-L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30372-L30383) · [Before (L8925-L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L8925-L9222)

```diff
-         }),
-         HV = new TK({
-           mutationCb: vV,
-           adoptedStyleSheetCb: VV => pK({
-             type: Cf.IncrementalSnapshot,
-             data: {
-               source: Uf.AdoptedStyleSheet,
-               ...VV
-             }
-           })
-         }),
-         nV = new IK({
-           mirror: DK,
-           mutationCb: vV,
-           stylesheetManager: HV,
-           recordCrossOriginIframes: qV,
- ... (282 more removed lines; see GitHub link above)
+           if (!ui) continue;
+           const mi = ei.material || this.defaultMaterial;
+           if (mi)
+             if (mi._storeEffectOnSubMeshes)
+               for (const ii of ei.Mui) {
+                 const ui = ii.lUi();
+                 ui && ui.hasRenderTargetTextures && null != ui.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(ui) && (this._processedMaterials.push(ui), this._materialsRenderTargets.concatWithNoDuplicate(ui.getRenderTargetTextures()))
+               } else mi.hasRenderTargetTextures && null != mi.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(mi) && (this._processedMaterials.push(mi), this._materialsRenderTargets.concatWithNoDuplicate(mi.getRenderTargetTextures()))
+         }
+         if (ui) {
+           for (ii = 0; ii < this._materialsRenderTargets.length; ++ii) {
+             this._materialsRenderTargets.data[ii].isReadyForRendering() || (Ri = !1)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9224` → after: `L30385-L30420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30385-L30420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30385-L30420) · [Before (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9224)

```diff
-         }));
+           for (ii = 0; ii < this.customRenderTargets.length; ++ii) {
+             this.customRenderTargets[ii].isReadyForRendering() || (Ri = !1)
+           }
+         }
+         for (ii = 0; ii < this.geometries.length; ii++) {
+           2 === this.geometries[ii].delayLoadState && (Ri = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const Wi of this.activeCameras) Wi.isReady(!0) || (Ri = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (Ri = !1));
+         for (const Wi of this.particleSystems) Wi.isReady() || (Ri = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const Wi of this.proceduralTextures) Wi.isReady() || (Ri = !1);
+         if (this.layers)
+           for (const Wi of this.layers) Wi.isReady() || (Ri = !1);
+         if (this.effectLayers)
+ ... (20 more added lines; see GitHub link above)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9226` → after: `L30422-L30424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30422-L30424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30422-L30424) · [Before (L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9226)

```diff
-           aK(), VV.push(GV(document)), mK = !0
+           ii(), setTimeout((() => {
+             this.unregisterBeforeRender(ui)
+           }))
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9228-L9248` → after: `L30426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30426) · [Before (L9228-L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9228-L9248)

```diff
-         return ["interactive", "complete"].includes(document.readyState) ? FV() : (VV.push(Gf("DOMContentLoaded", (() => {
-           pK({
-             type: Cf.DomContentLoaded,
-             data: {}
-           }), "DOMContentLoaded" === AV && FV()
-         }))), VV.push(Gf("load", (() => {
-           pK({
-             type: Cf.Load,
-             data: {}
-           }), "load" === AV && FV()
-         }), window))), () => {
-           VV.forEach((VV => {
-             try {
-               VV()
-             } catch (GV) {
-               String(GV).toLowerCase().includes("cross-origin") || console.warn(GV)
- ... (5 more removed lines; see GitHub link above)
+         this.registerBeforeRender(ui)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9250-L9268` → after: `L30428-L30480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30428-L30480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30428-L30480) · [Before (L9250-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9250-L9268)

```diff
-     }
- 
-     function UK() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in GV.documentElement.style && !0 !== VV.__forceSmoothScrollPolyfill__) return;
-       const FV = VV.HTMLElement || VV.Element,
-         kV = {
-           scroll: VV.scroll || VV.scrollTo,
-           scrollBy: VV.scrollBy,
-           elementScroll: FV.prototype.scroll || KV,
-           scrollIntoView: FV.prototype.scrollIntoView
-         },
-         iV = VV.performance && VV.performance.now ? VV.performance.now.bind(VV.performance) : Date.now;
-       const lV = (fV = VV.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(fV) ? 1 : 0);
-       var fV;
- ... (3 more removed lines; see GitHub link above)
+       executeOnceBeforeRender(ii, ui) {
+         void 0 !== ui ? setTimeout((() => {
+           this._executeOnceBeforeRender(ii)
+         }), ui) : this._executeOnceBeforeRender(ii)
+       }
+       addPendingData(ii) {
+         this._pendingData.push(ii)
+       }
+       removePendingData(ii) {
+         const ui = this.isLoading,
+           Ui = this._pendingData.indexOf(ii); - 1 !== Ui && this._pendingData.splice(Ui, 1), ui && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+       }
+       get isLoading() {
+ ... (37 more added lines; see GitHub link above)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9270-L9274` → after: `L30482-L30483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30482-L30483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30482-L30483) · [Before (L9270-L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9270-L9274)

```diff
- 
-       function yV(VV) {
-         if (null === VV || "object" !== typeof VV || void 0 === VV.behavior || "auto" === VV.behavior || "instant" === VV.behavior) return !0;
-         if ("object" === typeof VV && "smooth" === VV.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + VV.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       getViewMatrix() {
+         return this._viewMatrix
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9276-L9278` → after: `L30485-L30486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30485-L30486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30485-L30486) · [Before (L9276-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9276-L9278)

```diff
- 
-       function IV(VV, GV) {
-         return "Y" === GV ? VV.clientHeight + lV < VV.scrollHeight : "X" === GV ? VV.clientWidth + lV < VV.scrollWidth : void 0
+       getProjectionMatrix() {
+         return this._projectionMatrix
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9280-L9283` → after: `L30488-L30489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30488-L30489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30488-L30489) · [Before (L9280-L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9280-L9283)

```diff
- 
-       function dV(GV, FV) {
-         const kV = VV.getComputedStyle(GV, null)["overflow" + FV];
-         return "auto" === kV || "scroll" === kV
+       getInverseProjectionMatrix() {
+         return this._inverseProjectionMatrix
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9285-L9289` → after: `L30491-L30492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30491-L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30491-L30492) · [Before (L9285-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9285-L9289)

```diff
- 
-       function XV(VV) {
-         const GV = IV(VV, "Y") && dV(VV, "Y"),
-           FV = IV(VV, "X") && dV(VV, "X");
-         return GV || FV
+       getTransformMatrix() {
+         return this._transformMatrix
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9291-L9295` → after: `L30494-L30495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30494-L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30494-L30495) · [Before (L9291-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9291-L9295)

```diff
- 
-       function MV(GV) {
-         let FV, kV, lV, fV = (iV() - GV.startTime) / 468;
-         var KV;
-         fV = fV > 1 ? 1 : fV, KV = fV, FV = .5 * (1 - Math.cos(Math.PI * KV)), kV = GV.startX + (GV.x - GV.startX) * FV, lV = GV.startY + (GV.y - GV.startY) * FV, GV.method.call(GV.scrollable, kV, lV), kV === GV.x && lV === GV.y || VV.requestAnimationFrame(MV.bind(VV, GV))
+       setTransformMatrix(ii, ui, Ui, ei) {
+         this._multiviewSceneUboIsActive = !!(Ui && ei && this._multiviewSceneUbo), this._viewUpdateFlag === ii.updateFlag && this._projectionUpdateFlag === ui.updateFlag || (this._viewUpdateFlag = ii.updateFlag, this._projectionUpdateFlag = ui.updateFlag, this._viewMatrix = ii, t … [truncated]
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9297-L9309` → after: `L30497-L30498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30497-L30498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30497-L30498) · [Before (L9297-L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9297-L9309)

```diff
- 
-       function LV(FV, lV, fV) {
-         let yV, IV, dV, XV;
-         const LV = iV();
-         FV === GV.body ? (yV = VV, IV = VV.scrollX || VV.pageXOffset, dV = VV.scrollY || VV.pageYOffset, XV = kV.scroll) : (yV = FV, IV = FV.scrollLeft, dV = FV.scrollTop, XV = KV), MV({
-           scrollable: yV,
-           method: XV,
-           startTime: LV,
-           startX: IV,
-           startY: dV,
-           x: lV,
-           y: fV
-         })
+       getSceneUniformBuffer() {
+         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9311-L9346` → after: `L30500-L30503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30500-L30503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30500-L30503) · [Before (L9311-L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9311-L9346)

```diff
-       VV.scroll = VV.scrollTo = function() {
-         void 0 !== arguments[0] && (!0 !== yV(arguments[0]) ? LV.call(VV, GV.body, void 0 !== arguments[0].left ? ~~arguments[0].left : VV.scrollX || VV.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : VV.scrollY || VV.pageYOffset) : kV.scroll.call(VV, void 0 !== a … [truncated]
-       }, VV.scrollBy = function() {
-         void 0 !== arguments[0] && (yV(arguments[0]) ? kV.scrollBy.call(VV, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : LV.ca … [truncated]
-       }, FV.prototype.scroll = FV.prototype.scrollTo = function() {
-         if (void 0 === arguments[0]) return;
-         if (!0 === yV(arguments[0])) {
-           if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
-           return void kV.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop … [truncated]
-         }
-         const VV = arguments[0].left,
-           GV = arguments[0].top;
-         LV.call(this, this, "undefined" === typeof VV ? this.scrollLeft : ~~VV, "undefined" === typeof GV ? this.scrollTop : ~~GV)
-       }, FV.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== yV(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
- ... (20 more removed lines; see GitHub link above)
+       createSceneUniformBuffer(ii, ui) {
+         const Ui = "boolean" === typeof ui ? ui : ui?.trackUBOsInFrame,
+           ei = new Pi.c(this._engine, void 0, !1, ii ?? "OR", void 0, Ui);
+         return ei.addUniform("viewProjection", 16), ei.addUniform("view", 16), ei.addUniform("projection", 16), ei.addUniform("vEyePosition", 4), ei.addUniform("inverseProjection", 16), ei
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9348-L9368` → after: `L30505-L30506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30505-L30506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30505-L30506) · [Before (L9348-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9348-L9368)

```diff
-     }
-     CK.addCustomEvent = (VV, GV) => {
-       if (!mK) throw new Error("please add custom event after start recording");
-       pK({
-         type: Cf.Custom,
-         data: {
-           tag: VV,
-           payload: GV
-         }
-       })
-     }, CK.freezePage = () => {
-       Nf.forEach((VV => VV.freeze()))
-     }, CK.takeFullSnapshot = VV => {
-       if (!mK) throw new Error("please take full snapshot after start recording");
-       aK(VV)
-     }, CK.mirror = DK;
- ... (5 more removed lines; see GitHub link above)
+       setSceneUniformBuffer(ii) {
+         this._sceneUbo = ii, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9370-L9377` → after: `L30508-L30509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30508-L30509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30508-L30509) · [Before (L9370-L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9370-L9377)

```diff
-       addAction(VV) {
-         const GV = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= VV.delay) this.actions.push(VV);
-         else {
-           const GV = this.findActionIndex(VV);
-           this.actions.splice(GV, 0, VV)
-         }
-         GV && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+       get floatingOriginMode() {
+         return void 0 !== this._floatingOriginScene
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9379-L9380` → after: `L30511-L30512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30511-L30512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30511-L30512) · [Before (L9379-L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9379-L9380)

```diff
-       start() {
-         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       get floatingOriginOffset() {
+         return this.floatingOriginMode ? this._eyePosition : vi.p.ZeroReadOnly
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9382-L9383` → after: `L30514-L30515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30514-L30515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30514-L30515) · [Before (L9382-L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9382-L9383)

```diff
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
+       getUniqueId() {
+         return wi.UniqueId
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9385-L9390` → after: `L30517-L30523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30517-L30523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30517-L30523) · [Before (L9385-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9385-L9390)

```diff
-       rafCheck() {
-         const VV = performance.now();
-         for (this.timeOffset += (VV - this.lastTimestamp) * this.speed, this.lastTimestamp = VV; this.actions.length;) {
-           const VV = this.actions[0];
-           if (!(this.timeOffset >= VV.delay)) break;
-           this.actions.shift(), VV.doAction()
+       addMesh(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this._blockEntityCollection && (this.meshes.push(ii), ii._resyncLightSources(), ii.parent || ii._addToSceneRootNodes(), Ri.c.SetImmediate((() => {
+             this.onNewMeshAddedObservable.notifyObservers(ii)
+           })), ui)) {
+           const ui = ii.getChildMeshes();
+           for (const ii of ui) this.addMesh(ii)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9397-L9398` → after: `L30526-L30533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30526-L30533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30526-L30533) · [Before (L9397-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9397-L9398)

```diff
-       setSpeed(VV) {
-         this.speed = VV
+       removeMesh(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Ui = this.meshes.indexOf(ii);
+         if (-1 !== Ui && (this.meshes.splice(Ui, 1), ii.parent || ii._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(ii), this.onMeshRemovedObservable.notifyObservers(ii), ui) {
+           const ui = ii.getChildMeshes();
+           for (const ii of ui) this.removeMesh(ii)
+         }
+         return Ui
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9400-L9401` → after: `L30535-L30536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30535-L30536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30535-L30536) · [Before (L9400-L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       addTransformNode(ii) {
+         this._blockEntityCollection || ii.aui() === this && -1 !== ii._indexInSceneTransformNodesArray || (ii._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(ii), ii.parent || ii._addToSceneRootNodes(), this.onNewTransformNodeAddedObservabl … [truncated]
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9403-L9411` → after: `L30538-L30543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30538-L30543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30538-L30543) · [Before (L9403-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9403-L9411)

```diff
-       findActionIndex(VV) {
-         let GV = 0,
-           FV = this.actions.length - 1;
-         for (; GV <= FV;) {
-           const kV = Math.floor((GV + FV) / 2);
-           if (this.actions[kV].delay < VV.delay) GV = kV + 1;
-           else {
-             if (!(this.actions[kV].delay > VV.delay)) return kV + 1;
-             FV = kV - 1
+       removeTransformNode(ii) {
+         const ui = ii._indexInSceneTransformNodesArray;
+         if (-1 !== ui) {
+           if (ui !== this.transformNodes.length - 1) {
+             const ii = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[ui] = ii, ii._indexInSceneTransformNodesArray = ui
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9414` → after: `L30547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30547) · [Before (L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9414)

```diff
-         return GV
+         return this.onTransformNodeRemovedObservable.notifyObservers(ii), ui
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9416-L9422` → after: `L30549-L30551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30549-L30551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30549-L30551) · [Before (L9416-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9416-L9422)

```diff
-     }
- 
-     function EK(VV, GV) {
-       if (VV.type === Cf.IncrementalSnapshot && VV.data.source === Uf.MouseMove && VV.data.positions && VV.data.positions.length) {
-         const FV = VV.data.positions[0].timeOffset,
-           kV = VV.timestamp + FV;
-         return VV.delay = kV - GV, kV - GV
+       removeSkeleton(ii) {
+         const ui = this.skeletons.indexOf(ii);
+         return -1 !== ui && (this.skeletons.splice(ui, 1), this.onSkeletonRemovedObservable.notifyObservers(ii), this._executeActiveContainerCleanup(this._activeSkeletons)), ui
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9424-L9437` → after: `L30553-L30561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30553-L30561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30553-L30561) · [Before (L9424-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9424-L9437)

```diff
-       return VV.delay = VV.timestamp - GV, VV.delay
-     }
- 
-     function uK(VV, GV) {
-       var FV = "function" == typeof Symbol && VV[Symbol.iterator];
-       if (!FV) return VV;
-       var kV, iV, lV = FV.call(VV),
-         fV = [];
-       try {
-         for (;
-           (void 0 === GV || GV-- > 0) && !(kV = lV.next()).done;) fV.push(kV.value)
-       } catch (KV) {
-         iV = {
-           error: KV
+       removeMorphTargetManager(ii) {
+         const ui = this.morphTargetManagers.indexOf(ii);
+         return -1 !== ui && this.morphTargetManagers.splice(ui, 1), ui
+       }
+       removeLight(ii) {
+         const ui = this.lights.indexOf(ii);
+         if (-1 !== ui) {
+           for (const ui of this.meshes) ui._removeLightSource(ii, !1);
+           this.lights.splice(ui, 1), this.sortLightsByPriority(), ii.parent || ii._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(ii)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9439-L9443` → after: `L30563-L30568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30563-L30568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30563-L30568) · [Before (L9439-L9443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9439-L9443)

```diff
-       } finally {
-         try {
-           kV && !kV.done && (FV = lV.return) && FV.call(lV)
-         } finally {
-           if (iV) throw iV.error
+         return ui
+       }
+       removeCamera(ii) {
+         const ui = this.cameras.indexOf(ii);
+         if (-1 !== ui && (this.cameras.splice(ui, 1), ii.parent || ii._removeFromSceneRootNodes()), this.activeCameras) {
+           const ui = this.activeCameras.indexOf(ii); - 1 !== ui && this.activeCameras.splice(ui, 1)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9446-L9461` → after: `L30572-L30574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30572-L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30572-L30574) · [Before (L9446-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9446-L9461)

```diff
-       return fV
-     }
-     var rK, ZK;
-     (ZK = rK || (rK = {}))[ZK.NotStarted = 0] = "NotStarted", ZK[ZK.Running = 1] = "Running", ZK[ZK.Stopped = 2] = "Stopped";
-     var WK = {
-       type: "xstate.init"
-     };
- 
-     function vK(VV) {
-       return void 0 === VV ? [] : [].concat(VV)
-     }
- 
-     function SK(VV) {
-       return {
-         type: "xstate.assign",
-         assignment: VV
+       removeParticleSystem(ii) {
+         const ui = this.particleSystems.indexOf(ii);
+         return -1 !== ui && (this.particleSystems.splice(ui, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(ii), ui
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9463-L9476` → after: `L30576-L30578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30576-L30578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30576-L30578) · [Before (L9463-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9463-L9476)

```diff
-     }
- 
-     function PK(VV, GV) {
-       return "string" == typeof(VV = "string" == typeof VV && GV && GV[VV] ? GV[VV] : VV) ? {
-         type: VV
-       } : "function" == typeof VV ? {
-         type: VV.name,
-         exec: VV
-       } : VV
-     }
- 
-     function HK(VV) {
-       return function(GV) {
-         return VV === GV
+       removeAnimation(ii) {
+         const ui = this.animations.indexOf(ii);
+         return -1 !== ui && this.animations.splice(ui, 1), ui
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9478-L9492` → after: `L30580-L30583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30580-L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30580-L30583) · [Before (L9478-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9478-L9492)

```diff
-     }
- 
-     function nK(VV) {
-       return "string" == typeof VV ? {
-         type: VV
-       } : VV
-     }
- 
-     function xK(VV, GV) {
-       return {
-         value: VV,
-         context: GV,
-         actions: [],
-         changed: !1,
-         matches: HK(VV)
+       stopAnimation(ii, ui, Ui) {}
+       removeAnimationGroup(ii) {
+         const ui = this.animationGroups.indexOf(ii);
+         return -1 !== ui && this.animationGroups.splice(ui, 1), this.onAnimationGroupRemovedObservable.notifyObservers(ii), ui
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9494-L9719` → after: `L30585-L30594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30585-L30594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30585-L30594) · [Before (L9494-L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9494-L9719)

```diff
-     }
- 
-     function sK(VV, GV, FV) {
-       var kV = GV,
-         iV = !1;
-       return [VV.filter((function(VV) {
-         if ("xstate.assign" === VV.type) {
-           iV = !0;
-           var GV = Object.assign({}, kV);
-           return "function" == typeof VV.assignment ? GV = VV.assignment(kV, FV) : Object.keys(VV.assignment).forEach((function(iV) {
-             GV[iV] = "function" == typeof VV.assignment[iV] ? VV.assignment[iV](kV, FV) : VV.assignment[iV]
-           })), kV = GV, !1
-         }
-         return !0
-       })), kV, iV]
-     }
- ... (210 more removed lines; see GitHub link above)
+       removeMultiMaterial(ii) {
+         const ui = this.multiMaterials.indexOf(ii);
+         return -1 !== ui && this.multiMaterials.splice(ui, 1), this.onMultiMaterialRemovedObservable.notifyObservers(ii), ui
+       }
+       removeMaterial(ii) {
+         const ui = ii._indexInSceneMaterialArray;
+         if (-1 !== ui && ui < this.materials.length) {
+           if (ui !== this.materials.length - 1) {
+             const ii = this.materials[this.materials.length - 1];
+             this.materials[ui] = ii, ii._indexInSceneMaterialArray = ui
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9722-L9811` → after: `L30598-L30629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30598-L30629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30598-L30629) · [Before (L9722-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9722-L9811)

```diff
-       }, {
-         actions: {
-           castEvent: SK({
-             lastPlayedEvent: (VV, GV) => "CAST_EVENT" === GV.type ? GV.payload.event : VV.lastPlayedEvent
-           }),
-           recordTimeOffset: SK(((VV, GV) => {
-             let FV = VV.timeOffset;
-             return "payload" in GV && "timeOffset" in GV.payload && (FV = GV.payload.timeOffset), {
-               ...VV,
-               timeOffset: FV,
-               baselineTime: VV.events[0].timestamp + FV
-             }
-           })),
-           play(VV) {
-             var GV;
-             const {
- ... (74 more removed lines; see GitHub link above)
+         return this.onMaterialRemovedObservable.notifyObservers(ii), ui
+       }
+       removeActionManager(ii) {
+         const ui = this.actionManagers.indexOf(ii);
+         return -1 !== ui && this.actionManagers.splice(ui, 1), ui
+       }
+       removeTexture(ii) {
+         const ui = this.textures.indexOf(ii);
+         return -1 !== ui && this.textures.splice(ui, 1), this.onTextureRemovedObservable.notifyObservers(ii), ui
+       }
+       removeFrameGraph(ii) {
+         const ui = this.frameGraphs.indexOf(ii);
+         return -1 !== ui && this.frameGraphs.splice(ui, 1), this.onFrameGraphRemovedObservable.notifyObservers(ii), ui
+       }
+       removeObjectRenderer(ii) {
+         const ui = this.objectRenderers.indexOf(ii);
+ ... (16 more added lines; see GitHub link above)
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9814-L9867` → after: `L30632-L30726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30632-L30726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30632-L30726) · [Before (L9814-L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9814-L9867)

```diff
-       }))
-     }
-     const QK = new Map;
- 
-     function Vy(VV, GV) {
-       let FV = QK.get(VV);
-       return FV || (FV = new Map, QK.set(VV, FV)), FV.has(GV) || FV.set(GV, []), FV.get(GV)
-     }
- 
-     function Gy(VV, GV, FV) {
-       return async kV => {
-         if (kV && "object" === typeof kV && "rr_type" in kV) {
-           if (FV && (FV.isUnchanged = !1), "ImageBitmap" === kV.rr_type && "args" in kV) {
-             const iV = await Gy(VV, GV, FV)(kV.args);
-             return await createImageBitmap.apply(null, iV)
-           }
- ... (38 more removed lines; see GitHub link above)
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(Li.b.CompareLightsPriority)
+       }
+       addCamera(ii) {
+         this._blockEntityCollection || (this.cameras.push(ii), Ri.c.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(ii)
+         })), ii.parent || ii._addToSceneRootNodes())
+       }
+       addSkeleton(ii) {
+         this._blockEntityCollection || (this.skeletons.push(ii), Ri.c.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(ii)
+         })))
+       }
+       addParticleSystem(ii) {
+         this._blockEntityCollection || (this.particleSystems.push(ii), Ri.c.SetImmediate((() => {
+ ... (79 more added lines; see GitHub link above)
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9869-L9870` → after: `L30728-L30784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30728-L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30728-L30784) · [Before (L9869-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9869-L9870)

```diff
-         } else if (Array.isArray(kV)) {
-           return await Promise.all(kV.map(Gy(VV, GV, FV)))
+         return null
+       }
+       getMaterialByUniqueID(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(ii, ui)
+       }
+       getMaterialByUniqueId(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(ui, (ui => ui.uniqueId === ii))
+       }
+       getMaterialById(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(ui, (ui => ui.id === ii))
+       }
+       getMaterialByName(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (41 more added lines; see GitHub link above)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9872` → after: `L30786-L30804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30786-L30804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30786-L30804) · [Before (L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9872)

```diff
-         return kV
+         return null
+       }
+       getBoneByName(ii) {
+         for (let ui = 0; ui < this.skeletons.length; ui++) {
+           const Ui = this.skeletons[ui];
+           for (let ui = 0; ui < Ui.bones.length; ui++)
+             if (Ui.bones[ui].name === ii) return Ui.bones[ui]
+         }
+         return null
+       }
+       getLightByName(ii) {
+         for (let ui = 0; ui < this.lights.length; ui++)
+           if (this.lights[ui].name === ii) return this.lights[ui];
+         return null
+       }
+       getLightById(ii) {
+ ... (3 more added lines; see GitHub link above)
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9874-L9906` → after: `L30806-L30809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30806-L30809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30806-L30809) · [Before (L9874-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9874-L9906)

```diff
-     }
-     const Fy = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function ky(VV) {
-       let {
-         mutation: GV,
-         target: FV,
-         type: kV,
-         imageMap: iV,
-         errorHandler: lV
-       } = VV;
-       try {
-         const VV = function(VV, GV) {
-           try {
-             return GV === uf.WebGL ? VV.getContext("webgl") || VV.getContext("experimental-webgl") : VV.getContext("webgl2")
-           } catch (FV) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       getLightByUniqueId(ii) {
+         for (let ui = 0; ui < this.lights.length; ui++)
+           if (this.lights[ui].uniqueId === ii) return this.lights[ui];
+         return null
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9908-L9932` → after: `L30811-L30847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30811-L30847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30811-L30847) · [Before (L9908-L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9908-L9932)

```diff
-     }
-     async function iy(VV) {
-       let {
-         event: GV,
-         mutation: FV,
-         target: kV,
-         imageMap: iV,
-         canvasEventMap: lV,
-         errorHandler: fV
-       } = VV;
-       try {
-         const VV = lV.get(GV) || FV,
-           KV = "commands" in VV ? VV.commands : [VV];
-         if ([uf.WebGL, uf.WebGL2].includes(FV.type)) {
-           for (let VV = 0; VV < KV.length; VV++) {
-             const GV = KV[VV];
- ... (9 more removed lines; see GitHub link above)
+       getParticleSystemById(ii) {
+         for (let ui = 0; ui < this.particleSystems.length; ui++)
+           if (this.particleSystems[ui].id === ii) return this.particleSystems[ui];
+         return null
+       }
+       getGeometryById(ii) {
+         for (let ui = 0; ui < this.geometries.length; ui++)
+           if (this.geometries[ui].id === ii) return this.geometries[ui];
+         return null
+       }
+       _getGeometryByUniqueId(ii) {
+         if (this._geometriesByUniqueId) {
+           const ui = this._geometriesByUniqueId[ii];
+           if (void 0 !== ui) return this.geometries[ui]
+         } else
+           for (let ui = 0; ui < this.geometries.length; ui++)
+ ... (21 more added lines; see GitHub link above)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9934-L9963` → after: `L30849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30849) · [Before (L9934-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9934-L9963)

```diff
-         await async function(VV) {
-           let {
-             event: GV,
-             mutations: FV,
-             target: kV,
-             imageMap: iV,
-             errorHandler: lV
-           } = VV;
-           const fV = kV.getContext("2d");
-           if (!fV) return void lV(FV[0], new Error("Canvas context is null"));
-           const KV = FV.map((async VV => Promise.all(VV.args.map(Gy(iV, fV)))));
-           (await Promise.all(KV)).forEach(((VV, kV) => {
-             const KV = FV[kV];
-             try {
-               if (KV.setter) return void(fV[KV.property] = KV.args[0]);
-               const FV = fV[KV.property];
- ... (14 more removed lines; see GitHub link above)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[ii.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(ii), !0
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9965-L9969` → after: `L30851-L30861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30851-L30861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30851-L30861) · [Before (L9965-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9965-L9969)

```diff
-     }
-     class ly {
-       constructor(VV) {
-         lV(this, "mediaMap", new Map), lV(this, "warn"), lV(this, "service"), lV(this, "speedService"), lV(this, "emitter"), lV(this, "getCurrentTime"), lV(this, "metadataCallbackMap", new Map), this.warn = VV.warn, this.service = VV.service, this.speedService = VV.speedService,  … [truncated]
-           this.syncAllMediaElements()
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(ii) {
+         for (let ui = 0; ui < this.meshes.length; ui++)
+           if (this.meshes[ui].id === ii) return this.meshes[ui];
+         return null
+       }
+       getMeshesById(ii) {
+         return this.meshes.filter((function(ui) {
+           return ui.id === ii
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9972-L9977` → after: `L30864-L30876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30864-L30876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30864-L30876) · [Before (L9972-L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9972-L9977)

```diff
-       syncAllMediaElements() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((GV, FV) => {
-           this.syncTargetWithState(FV), VV.pause && FV.pause()
+       getTransformNodeById(ii) {
+         for (let ui = 0; ui < this.transformNodes.length; ui++)
+           if (this.transformNodes[ui].id === ii) return this.transformNodes[ui];
+         return null
+       }
+       getTransformNodeByUniqueId(ii) {
+         for (let ui = 0; ui < this.transformNodes.length; ui++)
+           if (this.transformNodes[ui].uniqueId === ii) return this.transformNodes[ui];
+         return null
+       }
+       getTransformNodesById(ii) {
+         return this.transformNodes.filter((function(ui) {
+           return ui.id === ii
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9980-L9981` → after: `L30879-L30882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30879-L30882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30879-L30882) · [Before (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9980-L9981)

```diff
-       start() {
-         this.syncAllMediaElements()
+       getMeshByUniqueId(ii) {
+         for (let ui = 0; ui < this.meshes.length; ui++)
+           if (this.meshes[ui].uniqueId === ii) return this.meshes[ui];
+         return null
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9983-L9986` → after: `L30884-L30887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30884-L30887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30884-L30887) · [Before (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9983-L9986)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       getLastMeshById(ii) {
+         for (let ui = this.meshes.length - 1; ui >= 0; ui--)
+           if (this.meshes[ui].id === ii) return this.meshes[ui];
+         return null
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L9988-L10016` → after: `L30889-L30892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30889-L30892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30889-L30892) · [Before (L9988-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L9988-L10016)

```diff
-       seekTo(VV) {
-         let {
-           time: GV,
-           target: FV,
-           mediaState: kV
-         } = VV;
-         if (kV.isPlaying) {
-           const VV = (GV - kV.lastInteractionTimeOffset) / 1e3 * kV.playbackRate,
-             iV = "duration" in FV && FV.duration;
-           if (Number.isNaN(iV)) return void this.waitForMetadata(FV);
-           let lV = kV.currentTimeAtLastInteraction + VV;
-           FV.loop && !1 !== iV && (lV %= iV), FV.currentTime = lV
-         } else FV.pause(), FV.currentTime = kV.currentTimeAtLastInteraction
-       }
-       waitForMetadata(VV) {
-         if (this.metadataCallbackMap.has(VV)) return;
- ... (13 more removed lines; see GitHub link above)
+       getLastTransformNodeById(ii) {
+         for (let ui = this.transformNodes.length - 1; ui >= 0; ui--)
+           if (this.transformNodes[ui].id === ii) return this.transformNodes[ui];
+         return null
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10018-L10040` → after: `L30894-L30907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30894-L30907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30894-L30907) · [Before (L10018-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10018-L10040)

```diff
-       getMediaStateFromMutation(VV) {
-         let {
-           target: GV,
-           timeOffset: FV,
-           mutation: kV
-         } = VV;
-         const iV = this.mediaMap.get(GV),
-           {
-             type: lV,
-             playbackRate: fV,
-             currentTime: KV,
-             muted: yV,
-             volume: IV,
-             loop: dV
-           } = kV;
-         return {
- ... (7 more removed lines; see GitHub link above)
+       getLastEntryById(ii) {
+         let ui;
+         for (ui = this.meshes.length - 1; ui >= 0; ui--)
+           if (this.meshes[ui].id === ii) return this.meshes[ui];
+         for (ui = this.transformNodes.length - 1; ui >= 0; ui--)
+           if (this.transformNodes[ui].id === ii) return this.transformNodes[ui];
+         for (ui = this.cameras.length - 1; ui >= 0; ui--)
+           if (this.cameras[ui].id === ii) return this.cameras[ui];
+         for (ui = this.lights.length - 1; ui >= 0; ui--)
+           if (this.lights[ui].id === ii) return this.lights[ui];
+         for (ui = this.skeletons.length - 1; ui >= 0; ui--) {
+           const Ui = this.skeletons[ui];
+           for (let ui = Ui.bones.length - 1; ui >= 0; ui--)
+             if (Ui.bones[ui].id === ii) return Ui.bones[ui]
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10043-L10059` → after: `L30911-L30976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30911-L30976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30911-L30976) · [Before (L10043-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10043-L10059)

```diff
-       syncTargetWithState(VV) {
-         const GV = this.mediaMap.get(VV);
-         if (!GV) return;
-         const {
-           muted: FV,
-           loop: kV,
-           volume: iV,
-           isPlaying: lV
-         } = GV, fV = this.service.state.matches("paused"), KV = GV.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: VV,
-             mediaState: GV
-           }), VV.volume !== iV && (VV.volume = iV), VV.muted = FV, VV.loop = kV, VV.playbackRate !== KV && (VV.playbackRate = KV), lV && !fV ? VV.play() : VV.pause()
-         } catch (yV) {
- ... (1 more removed lines; see GitHub link above)
+       getNodeById(ii) {
+         const ui = this.getMeshById(ii);
+         if (ui) return ui;
+         const Ui = this.getTransformNodeById(ii);
+         if (Ui) return Ui;
+         const ei = this.getLightById(ii);
+         if (ei) return ei;
+         const Ri = this.getCameraById(ii);
+         if (Ri) return Ri;
+         const Wi = this.getBoneById(ii);
+         return Wi || null
+       }
+       getNodeByName(ii) {
+         const ui = this.getMeshByName(ii);
+         if (ui) return ui;
+         const Ui = this.getTransformNodeByName(ii);
+ ... (50 more added lines; see GitHub link above)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10062-L10100` → after: `L30980-L30988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30980-L30988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30980-L30988) · [Before (L10062-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10062-L10100)

```diff
-       addMediaElements(VV, GV, FV) {
-         if (!["AUDIO", "VIDEO"].includes(VV.nodeName)) return;
-         const kV = VV,
-           iV = FV.getMeta(kV);
-         if (!iV || !("attributes" in iV)) return;
-         const lV = this.service.state.matches("paused"),
-           fV = iV.attributes;
-         let KV = !1;
-         KV = fV.rr_mediaState ? "played" === fV.rr_mediaState : null !== kV.getAttribute("autoplay"), KV && lV && kV.pause();
-         let yV = 1;
-         "number" === typeof fV.rr_mediaPlaybackRate && (yV = fV.rr_mediaPlaybackRate);
-         let IV = !1;
-         IV = "boolean" === typeof fV.rr_mediaMuted ? fV.rr_mediaMuted : null !== kV.getAttribute("muted");
-         let dV = !1;
-         dV = "boolean" === typeof fV.rr_mediaLoop ? fV.rr_mediaLoop : null !== kV.getAttribute("loop");
-         let XV = 1;
- ... (23 more removed lines; see GitHub link above)
+       getMorphTargetByName(ii) {
+         for (let ui = 0; ui < this.morphTargetManagers.length; ++ui) {
+           const Ui = this.morphTargetManagers[ui];
+           for (let ui = 0; ui < Ui.numTargets; ++ui) {
+             const ei = Ui.getTarget(ui);
+             if (ei.name === ii) return ei
+           }
+         }
+         return null
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10102-L10103` → after: `L30990-L30995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30990-L30995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30990-L30995) · [Before (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10102-L10103)

```diff
-       isSupportedMediaElement(VV) {
-         return ["AUDIO", "VIDEO"].includes(VV.nodeName)
+       getPostProcessByName(ii) {
+         for (let ui = 0; ui < this.postProcesses.length; ++ui) {
+           const Ui = this.postProcesses[ui];
+           if (Ui.name === ii) return Ui
+         }
+         return null
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10105-L10106` → after: `L30997-L30998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR30997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L30997-L30998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L30997-L30998) · [Before (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10105-L10106)

```diff
-       reset() {
-         this.mediaMap.clear()
+       isActiveMesh(ii) {
+         return -1 !== this._activeMeshes.indexOf(ii)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10108-L10143` → after: `L31000-L31018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31000-L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31000-L31018) · [Before (L10108-L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10108-L10143)

```diff
-     }
- 
-     function fy(VV, GV) {
-       if ("DIALOG" !== VV.nodeName || VV instanceof kl) return;
-       const FV = VV,
-         kV = FV.open,
-         iV = kV && FV.matches("dialog:modal"),
-         lV = FV.getAttribute("rr_open_mode"),
-         fV = "string" === typeof(null == GV ? void 0 : GV.attributes.open) || "string" === typeof FV.getAttribute("open"),
-         KV = "modal" === lV;
-       kV && !(iV && "non-modal" === lV || !iV && KV) || (FV.isConnected ? (kV && FV.close(), fV && (KV ? FV.showModal() : FV.show())) : console.warn("dialog is not attached to the dom", FV))
-     }
- 
-     function Ky(VV, GV) {
-       if ("DIALOG" !== VV.nodeName || VV instanceof kl) return;
-       const FV = VV;
- ... (20 more removed lines; see GitHub link above)
+       get uid() {
+         return this._uid || (this._uid = ei.f.RandomId()), this._uid
+       }
+       addExternalData(ii, ui) {
+         return this._externalData || (this._externalData = new Gi), this._externalData.add(ii, ui)
+       }
+       getExternalData(ii) {
+         return this._externalData ? this._externalData.get(ii) : null
+       }
+       getOrAddExternalDataWithFactory(ii, ui) {
+         return this._externalData || (this._externalData = new Gi), this._externalData.getOrAddWithFactory(ii, ui)
+       }
+       removeExternalData(ii) {
+         return this._externalData.remove(ii)
+       }
+       _evaluateSubMesh(ii, ui, Ui, ei) {
+ ... (3 more added lines; see GitHub link above)
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10146-L10221` → after: `L31023-L31078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31023-L31078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31023-L31078) · [Before (L10146-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10146-L10221)

```diff
-       },
-       Iy = "[replayer]",
-       dy = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function Xy(VV) {
-       return VV.type == Cf.IncrementalSnapshot && (VV.data.source == Uf.TouchMove || VV.data.source == Uf.MouseInteraction && VV.data.type == Jf.TouchStart)
-     }
-     class My {
-       constructor(VV, GV) {
-         var FV = this;
-         if (lV(this, "wrapper"), lV(this, "iframe"), lV(this, "UNSAFE_replayCanvas", !1), lV(this, "service"), lV(this, "speedService"), lV(this, "config"), lV(this, "usingVirtualDom", !1), lV(this, "virtualDom", new Tl), lV(this, "mouse"), lV(this, "mouseTail", null), lV(this, " … [truncated]
- ... (60 more removed lines; see GitHub link above)
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(ii) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== ii && (ii && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = ii)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let ii = 0; ii < this.activeCameras.length; ii++) {
+             const ui = this.activeCameras[ii];
+             ui && ui._activeMeshes && ui._activeMeshes.dispose()
+           }
+ ... (40 more added lines; see GitHub link above)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10223-L10240` → after: `L31080-L31139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31080-L31139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31080-L31139) · [Before (L10223-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10223-L10240)

```diff
-             return () => {
-               GV && GV();
-               for (const GV of FV.config.plugins || []) GV.handler && GV.handler(VV, kV, {
-                 replayer: FV
-               });
-               FV.service.send({
-                 type: "CAST_EVENT",
-                 payload: {
-                   event: VV
-                 }
-               });
-               const iV = FV.service.state.context.events.length - 1;
-               if (!FV.config.liveMode && VV === FV.service.state.context.events[iV]) {
-                 const GV = () => {
-                   iV < FV.service.state.context.events.length - 1 || (FV.backToNormal(), FV.service.send("END"), FV.emitter.emit(Zf.Finish))
-                 };
- ... (2 more removed lines; see GitHub link above)
+           })), this
+         }
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Wi, this._skipEvaluateActiveMeshesCompletely = ii, ei)
+               for (let ii = 0; ii < this._activeMeshes.length; ii++) this._activeMeshes.data[ii]._freeze();
+             ui && ui()
+           } else Ui && Ui("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let ii = 0; ii < this.meshes.length; ii++) {
+           const ui = this.meshes[ii];
+           ui._internalAbstractMeshDataInfo && (ui._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+ ... (44 more added lines; see GitHub link above)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10242` → after: `L31141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31141) · [Before (L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10242)

```diff
-               FV.emitter.emit(Zf.EventCast, VV)
+               ui._activate(this._renderId, !1) && (ui.isAnInstance ? ui._internalAbstractMeshDataInfo._actAsRegularMesh && (li = ui) : li._internalAbstractMeshDataInfo._onlyForInstances = !1, li._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(ui, li)), ui._postActi … [truncated]
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10244-L10291` → after: `L31143-L31221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31143-L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31143-L31221) · [Before (L10244-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10244-L10291)

```diff
-           })), !(null == GV ? void 0 : GV.liveMode) && VV.length < 2) throw new Error("Replayer need at least 2 events.");
-         const kV = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
-           skipInactive: !1,
-           inactivePeriodThreshold: 1e4,
-           showWarning: !0,
-           showDebug: !1,
-           blockClass: "rr-block",
-           liveMode: !1,
-           insertStyleRules: [],
-           triggerFocus: !0,
-           UNSAFE_replayCanvas: !1,
-           pauseAnimation: !0,
- ... (32 more removed lines; see GitHub link above)
+           }
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let ii = 0; ii < this.particleSystems.length; ii++) {
+             const ui = this.particleSystems[ii];
+             if (!ui.isStarted() || !ui.emitter) continue;
+             const Ui = ui.emitter;
+             Ui.position && !Ui.isEnabled() || (this._activeParticleSystems.push(ui), ui.animate(), this._renderingManager.dispatchParticles(ui))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(ii) {
+         this._skeletonsEnabled && ii.skeleton && (this._activeSkeletons.pushNoDuplicate(ii.skeleton) && (ii.skeleton.prepare(), this._activeBones.addCount(ii.skeleton.bones.length, !1)), ii.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(ii) && this.frameG … [truncated]
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10299-L10305` → after: `L31224-L31279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31224-L31279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31224-L31279) · [Before (L10299-L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10299-L10305)

```diff
-             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
-               for (const VV in this.legacy_missingNodeRetryMap) try {
-                 const GV = this.legacy_missingNodeRetryMap[VV],
-                   kV = tl(GV.node, this.mirror, this.virtualDom.mirror);
-                 ol(kV, GV.node, FV, this.virtualDom.mirror), GV.node = kV
-               } catch (GV) {
-                 this.warn(GV)
+             ui && ii && (ui.renderList.data = ii, ui.renderList.length = ii.length), ei.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const ui = this.getBoundingBoxRenderer?.();
+             ui && !ii && (ii = ui.renderList.length > 0 ? ui.renderList.data.slice() : [], ii.length = ui.renderList.length);
+             for (let ii = 0, Ui = this._cameraDrawRenderTargetStage; ii < Ui.length; ii++) {
+               Wi = Ui[ii].action(this.activeCamera) || Wi
+             }
+             ui && ii && (ui.renderList.data = ii, ui.renderList.length = ii.length)
+           }
+           this._intermediateRendering = !1
+         }
+         Wi && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || ii._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let ei = 0, li = this._beforeCameraDrawStage; ei < li.length; ei++) {
+           li[ei].action(this.activeCamera)
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10307-L10311` → after: `L31281-L31308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31281-L31308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31281-L31308) · [Before (L10307-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10307-L10311)

```diff
-             this.constructedStyleMutations.forEach((VV => {
-               this.applyStyleSheetMutation(VV)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((VV => {
-               this.applyAdoptedStyleSheet(VV)
-             })), this.adoptedStyleSheets = []
+             }
+         }
+       }
+       _advancePhysicsEngineStep(ii) {}
+       _animate(ii) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let ii = Math.max(lU.MinDeltaTime, Math.min(this._engine.getDeltaTime(), lU.MaxDeltaTime)) + this._timeAccumulator;
+           const ui = this._engine.getTimeStep(),
+             Ui = 1e3 / ui / 1e3;
+           let ei = 0;
+           const Ri = this._engine.getLockstepMaxSteps();
+           let Wi = Math.floor(ii / ui);
+           for (Wi = Math.min(Wi, Ri); ii > 0 && ei < Wi;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = ui * Ui, this._animate(ui), this.onAfterAnimationsObservable.notifyObservers(this), this.SUi && this._advancePhysicsEngineStep(ui), this.onAfterStep … [truncated]
+           this._timeAccumulator = ii < 0 ? 0 : ii
+         } else {
+ ... (12 more added lines; see GitHub link above)
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10313-L10315` → after: `L31310-L31337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31310-L31337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31310-L31337) · [Before (L10313-L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10313-L10315)

```diff
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [VV, GV] = this.lastMouseDownEvent;
-             VV.dispatchEvent(GV)
+       }
+       resetDrawCache(ii) {
+         if (this.meshes)
+           for (const ui of this.meshes) ui.resetDrawCache(ii)
+       }
+       _renderWithFrameGraph() {
+         let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, ii)
+           for (const Ui of this.cameras)
+             if (Ui.update(), 0 !== Ui.cameraRigMode)
+               for (let ii = 0; ii < Ui._rigCameras.length; ii++) Ui._rigCameras[ii].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(ui)
+         } finally {
+ ... (12 more added lines; see GitHub link above)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10317-L10355` → after: `L31339-L31353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31339-L31353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31339-L31353) · [Before (L10317-L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10317-L10355)

```diff
-           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
-         })), this.emitter.on(Zf.PlayBack, (() => {
-           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
-         }));
-         const iV = new JK([], {
-           speed: this.config.speed
-         });
-         this.service = hK({
-           events: VV.map((VV => GV && GV.unpackFn ? GV.unpackFn(VV) : VV)).sort(((VV, GV) => VV.timestamp - GV.timestamp)),
-           timer: iV,
-           timeOffset: 0,
-           baselineTime: 0,
-           lastPlayedEvent: null
-         }, {
-           getCastFn: this.getCastFn,
-           applyEventsSynchronously: this.applyEventsSynchronously,
- ... (23 more removed lines; see GitHub link above)
+           ei.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Ui = 0, ei = this._beforeClearStage; Ui < ei.length; Ui++) {
+           ei[Ui].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const ui = this.getActiveMeshCandidates(),
+             Ui = ui.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let ii = 0; ii < Ui; ii++) {
+                 const Ui = ui.data[ii];
+                 Ui._internalAbstractMeshDataInfo._wasActiveLastFrame && Ui.computeWorldMatrix()
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10357-L10367` → after: `L31355-L31370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31355-L31370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31355-L31370) · [Before (L10357-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10357-L10367)

```diff
-             },
-             skipping: {
-               on: {
-                 BACK_TO_NORMAL: {
-                   target: "normal",
-                   actions: ["restoreSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
+             if (this.particlesEnabled) {
+               const ii = this._activeParticleSystems.length;
+               for (let ui = 0; ui < ii; ui++) this._activeParticleSystems.data[ui].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let ei = 0; ei < Ui; ei++) {
+               const Ui = ui.data[ei];
+               Ui._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Ui.isBlocked || (this._totalVertices.addCount(Ui.getTotalVertices(), !1), Ui.isReady() && Ui.isEnabled() && !Ui.cS.hasAZeroComponent && (Ui.computeWorldMatrix(ii), Ui.actionManager && Ui.actionManager.hasSpe … [truncated]
+             }
+             if (this.particlesEnabled)
+               for (let ii = 0; ii < this.particleSystems.length; ii++) {
+                 const ui = this.particleSystems[ii];
+                 if (!ui.isStarted() || !ui.emitter) continue;
+                 const Ui = ui.emitter;
+                 Ui.position && !Ui.isEnabled() || (this._activeParticleSystems.push(ui), ui.animate())
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10371-L10380` → after: `L31424-L31488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31424-L31488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31424-L31488) · [Before (L10371-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10371-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (VV, GV) => {
-               "payload" in GV && VV.timer.setSpeed(GV.payload.speed)
-             },
-             recordSpeed: SK({
-               normalSpeed: VV => VV.timer.speed
-             }),
-             restoreSpeed: VV => {
-               VV.timer.setSpeed(VV.normalSpeed)
+           this._engine.currentRenderPassId = ii?.renderPassId ?? 0, this.activeCamera = ii, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let ui = 0, Ui = this._beforeClearStage; ui < Ui.length; ui++) {
+             Ui[ui].action()
+           }
+           this._clearFrameBuffer(this.activeCamera);
+           for (let ui = 0, Ui = this._gatherRenderTargetsStage; ui < Ui.length; ui++) {
+             Ui[ui].action(this._renderTargets)
+           }
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let ui = 0; ui < this.activeCameras.length; ui++) this._processSubCameras(this.activeCameras[ui], ui > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+ ... (49 more added lines; see GitHub link above)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10408-L10411` → after: `L31493-L31513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31493-L31513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31493-L31513) · [Before (L10408-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10408-L10411)

```diff
-         KV && setTimeout((() => {
-           var VV;
-           this.firstFullSnapshot || (this.firstFullSnapshot = KV, this.rebuildFullSnapshot(KV), null == (VV = this.iframe.contentWindow) || VV.scrollTo(KV.data.initialOffset))
-         }), 1), this.service.state.context.events.find(Xy) && this.mouse.classList.add("touch-device")
+         ei = this._engine._virtualScenes.indexOf(this), ei > -1 && this._engine._virtualScenes.splice(ei, 1), this._engine.wipeCaches(!0), this.Aui.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
+       }
+       _disposeList(ii, ui) {
+         const Ui = ii.slice(0);
+         ui = ui ?? (ii => ii.dispose());
+         for (const ei of Ui) ui(ei);
+         ii.length = 0
+       }
+       get Jui() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let ii = 0; ii < this.meshes.length; ii++) {
+           const ui = this.meshes[ii].geometry;
+           ui && ui.clearCachedData()
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10413-L10414` → after: `L31515-L31533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31515-L31533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31515-L31533) · [Before (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10413-L10414)

```diff
-       get timer() {
-         return this.service.state.context.timer
+       getWorldExtends(ii) {
+         const ui = new vi.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Ui = new vi.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         ii = ii || (() => !0);
+         const ei = this.meshes.filter(ii);
+         for (const Ri of ei) {
+           if (Ri.computeWorldMatrix(!0), !Ri.Mui || 0 === Ri.Mui.length || Ri.infiniteDistance) continue;
+           const ii = Ri.getBoundingInfo(),
+             ei = ii.boundingBox.minimumWorld,
+             Wi = ii.boundingBox.maximumWorld;
+           vi.p.CheckExtends(ei, ui, Ui), vi.p.CheckExtends(Wi, ui, Ui)
+         }
+         return ui.x === Number.MAX_VALUE ? {
+           min: vi.p.Zero(),
+           max: vi.p.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10416-L10417` → after: `L31535-L31536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31535-L31536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31535-L31536) · [Before (L10416-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10416-L10417)

```diff
-       on(VV, GV) {
-         return this.emitter.on(VV, GV), this
+       createPickingRay(ii, ui, Ui, ei) {
+         throw (0, Oi.j)("Ray")
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10419-L10420` → after: `L31538-L31539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31538-L31539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31538-L31539) · [Before (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10419-L10420)

```diff
-       off(VV, GV) {
-         return this.emitter.off(VV, GV), this
+       createPickingRayToRef(ii, ui, Ui, ei, Ri) {
+         throw (0, Oi.j)("Ray")
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10422-L10430` → after: `L31541-L31542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31541-L31542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31541-L31542) · [Before (L10422-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10422-L10430)

```diff
-       setConfig(VV) {
-         Object.keys(VV).forEach((GV => {
-           VV[GV], this.config[GV] = VV[GV]
-         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof VV.speed && this.speedService.send({
-           type: "SET_SPEED",
-           payload: {
-             speed: VV.speed
-           }
-         }), "undefined" !== typeof VV.mouseTail && (!1 === VV.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
+       createPickingRayInCameraSpace(ii, ui, Ui) {
+         throw (0, Oi.j)("Ray")
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10432-L10439` → after: `L31544-L31545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31544-L31545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31544-L31545) · [Before (L10432-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10432-L10439)

```diff
-       getMetaData() {
-         const VV = this.service.state.context.events[0],
-           GV = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: VV.timestamp,
-           endTime: GV.timestamp,
-           totalTime: GV.timestamp - VV.timestamp
-         }
+       createPickingRayInCameraSpaceToRef(ii, ui, Ui, ei) {
+         throw (0, Oi.j)("Ray")
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10441-L10442` → after: `L31547-L31549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31547-L31549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31547-L31549) · [Before (L10441-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10441-L10442)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       wD(ii, ui, Ui, ei, Ri, Wi) {
+         const mi = (0, Oi.j)("Ray", !0);
+         return mi && UU.d.Warn(mi), new Di.b
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10444-L10449` → after: `L31551-L31553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31551-L31553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31551-L31553) · [Before (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10444-L10449)

```diff
-       getTimeOffset() {
-         const {
-           baselineTime: VV,
-           events: GV
-         } = this.service.state.context;
-         return VV - GV[0].timestamp
+       pickWithBoundingInfo(ii, ui, Ui, ei, Ri) {
+         const Wi = (0, Oi.j)("Ray", !0);
+         return Wi && UU.d.Warn(Wi), new Di.b
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10451-L10452` → after: `L31555-L31556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31555-L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31555-L31556) · [Before (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10451-L10452)

```diff
-       getMirror() {
-         return this.mirror
+       pickWithRay(ii, ui, Ui, ei) {
+         throw (0, Oi.j)("Ray")
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10454-L10464` → after: `L31558-L31559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31558-L31559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31558-L31559) · [Before (L10454-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10454-L10464)

```diff
-       play() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var GV, FV;
-         this.service.state.matches("paused") || this.service.send({
-           type: "PAUSE"
-         }), this.service.send({
-           type: "PLAY",
-           payload: {
-             timeOffset: VV
-           }
-         }), null == (FV = null == (GV = this.iframe.contentDocument) ? void 0 : GV.getElementsByTagName("html")[0]) || FV.classList.remove("rrweb-paused"), this.emitter.emit(Zf.Start)
+       multiPick(ii, ui, Ui, ei, Ri) {
+         throw (0, Oi.j)("Ray")
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10466-L10472` → after: `L31561-L31562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31561-L31562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31561-L31562) · [Before (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10466-L10472)

```diff
-       pause(VV) {
-         var GV, FV;
-         void 0 === VV && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof VV && (this.play(VV), this.service.send({
-           type: "PAUSE"
-         })), null == (FV = null == (GV = this.iframe.contentDocument) ? void 0 : GV.getElementsByTagName("html")[0]) || FV.classList.add("rrweb-paused"), this.emitter.emit(Zf.Pause)
+       multiPickWithRay(ii, ui, Ui) {
+         throw (0, Oi.j)("Ray")
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10474-L10476` → after: `L31564-L31565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31564-L31565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31564-L31565) · [Before (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10474-L10476)

```diff
-       resume() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(VV), this.emitter.emit(Zf.Resume)
+       setPointerOverMesh(ii, ui, Ui) {
+         this._inputManager.setPointerOverMesh(ii, ui, Ui)
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10478-L10479` → after: `L31567-L31568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31567-L31568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31567-L31568) · [Before (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10478-L10479)

```diff
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Zf.Destroy)
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10481-L10487` → after: `L31570-L31577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31570-L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31570-L31577) · [Before (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10481-L10487)

```diff
-       startLive(VV) {
-         this.service.send({
-           type: "TO_LIVE",
-           payload: {
-             baselineTime: VV
-           }
-         })
+       _rebuildGeometries() {
+         for (const ii of this.geometries) ii._rebuild();
+         for (const ii of this.meshes) ii._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const ii of this._components) ii.rebuild();
+         for (const ii of this.particleSystems) ii.rebuild();
+         if (this.spriteManagers)
+           for (const ii of this.spriteManagers) ii.rebuild()
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10489-L10496` → after: `L31579-L31581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31579-L31581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31579-L31581) · [Before (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10489-L10496)

```diff
-       addEvent(VV) {
-         const GV = this.config.unpackFn ? this.config.unpackFn(VV) : VV;
-         Xy(GV) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: GV
-           }
-         })))
+       _rebuildTextures() {
+         for (const ii of this.textures) ii._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10498-L10499` → after: `L31583-L31590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31583-L31590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31583-L31590) · [Before (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10498-L10499)

```diff
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
+       _getByTags(ii, ui, Ui) {
+         if (void 0 === ui) return ii;
+         const ei = [];
+         for (const Ri in ii) {
+           const Wi = ii[Ri];
+           Ii.c && Ii.c.MatchesQuery(Wi, ui) && (!Ui || Ui(Wi)) && ei.push(Wi)
+         }
+         return ei
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10501-L10502` → after: `L31592-L31593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31592-L31593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31592-L31593) · [Before (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10501-L10502)

```diff
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
+       getMeshesByTags(ii, ui) {
+         return this._getByTags(this.meshes, ii, ui)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10504-L10505` → after: `L31595-L31596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31595-L31596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31595-L31596) · [Before (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10504-L10505)

```diff
-       resetCache() {
-         this.cache = bF()
+       getCamerasByTags(ii, ui) {
+         return this._getByTags(this.cameras, ii, ui)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10507-L10555` → after: `L31598-L31599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31598-L31599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31598-L31599) · [Before (L10507-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10507-L10555)

```diff
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var GV;
-           if (!VV.root.isConnected) throw new Error(hF);
-           const FV = VV.root.ownerDocument.createElement("iframe");
-           for (const [iV, lV] of Object.entries(VV.iframeAttributes || {})) "sandbox" !== iV && FV.setAttribute(iV, lV);
-           FV.setAttribute("sandbox", "allow-same-origin"), VV.root.appendChild(FV);
-           const kV = FV.contentDocument;
-           if (!kV || !FV.contentWindow) throw null == (GV = FV.parentNode) || GV.removeChild(FV), new Error(hF);
-           return QF.add(kV), FV
-         }({
-           root: this.wrapper
-         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (UK(this.iframe.contentWindow, this.iframe.contentDocument), ef(this.iframe.contentWindow))
-       }
-       rebuildFullSnapshot(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (33 more removed lines; see GitHub link above)
+       getLightsByTags(ii, ui) {
+         return this._getByTags(this.lights, ii, ui)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10557-L10575` → after: `L31601-L31602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31601-L31602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31601-L31602) · [Before (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10557-L10575)

```diff
-       insertStyleRules(VV, GV) {
-         var FV;
-         const kV = (iV = this.config.blockClass, [`.${iV} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var iV;
-         if (this.config.pauseAnimation && kV.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), kV.length)
-           if (this.usingVirtualDom) {
-             const FV = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(FV, Wl(FV, this.virtualDom.unserializedId)), VV.insertBefore(FV, GV), FV.rules.push({
-               source: Uf.StyleSheetRule,
-               adds: kV.map(((VV, GV) => ({
-                 rule: VV,
-                 index: GV
-               })))
-             })
-           } else {
-             const iV = document.createElement("style");
- ... (3 more removed lines; see GitHub link above)
+       getMaterialByTags(ii, ui) {
+         return this._getByTags(this.materials, ii, ui).concat(this._getByTags(this.multiMaterials, ii, ui))
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10577-L10619` → after: `L31604-L31605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31604-L31605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31604-L31605) · [Before (L10577-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10577-L10619)

```diff
-       attachDocumentToIframe(VV, GV) {
-         const FV = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           kV = [],
-           iV = new Set,
-           lV = (VV, lV) => {
-             "DIALOG" === VV.nodeName && iV.add(VV), this.collectIframeAndAttachDocument(kV, VV);
-             const fV = FV.getMeta(VV);
-             if ((null == fV ? void 0 : fV.type) === Wf.Element && "HTML" === (null == fV ? void 0 : fV.tagName.toUpperCase())) {
-               const {
-                 documentElement: VV,
-                 head: FV
-               } = GV.contentDocument;
-               this.insertStyleRules(VV, FV)
-             }
-             if (!this.usingVirtualDom)
-               for (const GV of this.config.plugins || []) GV.onBuild && GV.onBuild(VV, {
- ... (27 more removed lines; see GitHub link above)
+       getTransformNodesByTags(ii, ui) {
+         return this._getByTags(this.transformNodes, ii, ui)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10621-L10653` → after: `L31607-L31611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31607-L31611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31607-L31611) · [Before (L10621-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10621-L10653)

```diff
-       waitForStylesheetLoad() {
-         var VV;
-         const GV = null == (VV = this.iframe.contentDocument) ? void 0 : VV.head;
-         if (GV) {
-           const VV = new Set;
-           let FV, kV = this.service.state;
-           const iV = () => {
-             kV = this.service.state
-           };
-           this.emitter.on(Zf.Start, iV), this.emitter.on(Zf.Pause, iV);
-           const lV = () => {
-             this.emitter.off(Zf.Start, iV), this.emitter.off(Zf.Pause, iV)
-           };
-           GV.querySelectorAll('link[rel="stylesheet"]').forEach((GV => {
-             GV.sheet || (VV.add(GV), GV.addEventListener("load", (() => {
-               VV.delete(GV), 0 === VV.size && -1 !== FV && (kV.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Zf.LoadStylesheetEnd), FV && clearTimeout(FV), lV())
- ... (17 more removed lines; see GitHub link above)
+       setRenderingOrder(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(ii, ui, Ui, ei)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10655-L10661` → after: `L31613-L31616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31613-L31616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31613-L31616) · [Before (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10655-L10661)

```diff
-       preloadImages(VV, GV) {
-         if ("drawImage" === VV.property && "string" === typeof VV.args[0] && !this.imageMap.has(GV)) {
-           const VV = document.createElement("canvas"),
-             GV = VV.getContext("2d"),
-             FV = null == GV ? void 0 : GV.createImageData(VV.width, VV.height);
-           null == GV || GV.putImageData(FV, 0, 0)
-         }
+       setRenderingAutoClearDepthStencil(ii, ui) {
+         let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           ei = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(ii, ui, Ui, ei)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10663-L10687` → after: `L31618-L31619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31618-L31619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31618-L31619) · [Before (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(VV, GV) {
-         if (!this.canvasEventMap.has(GV)) {
-           const FV = {
-             isUnchanged: !0
-           };
-           if ("commands" in VV) {
-             const kV = await Promise.all(VV.commands.map((async VV => {
-               const GV = await Promise.all(VV.args.map(Gy(this.imageMap, null, FV)));
-               return {
-                 ...VV,
-                 args: GV
-               }
-             })));
-             !1 === FV.isUnchanged && this.canvasEventMap.set(GV, {
-               ...VV,
-               commands: kV
- ... (9 more removed lines; see GitHub link above)
+       getAutoClearDepthStencilSetup(ii) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(ii)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10689-L10833` → after: `L31621-L31656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31621-L31656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31621-L31656) · [Before (L10689-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10689-L10833)

```diff
-       applyIncremental(VV, GV) {
-         var FV, kV, iV;
-         const {
-           data: lV
-         } = VV;
-         switch (lV.source) {
-           case Uf.Mutation:
-             try {
-               this.applyMutation(lV, GV)
-             } catch (fV) {
-               this.warn(`Exception in mutation ${fV.message||fV}`, lV)
-             }
-             break;
-           case Uf.Drag:
-           case Uf.TouchMove:
-           case Uf.MouseMove:
- ... (129 more removed lines; see GitHub link above)
+       _forceBlockMaterialDirtyMechanism(ii) {
+         this._blockMaterialDirtyMechanism = ii
+       }
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
+       }
+       set blockMaterialDirtyMechanism(ii) {
+         this._blockMaterialDirtyMechanism !== ii && (this._blockMaterialDirtyMechanism = ii, ii || this.markAllMaterialsAsDirty(127))
+       }
+       markAllMaterialsAsDirty(ii, ui) {
+         if (!this._blockMaterialDirtyMechanism)
+           for (const Ui of this.materials) ui && !ui(Ui) || Ui.markAsDirty(ii)
+       }
+       _loadFile(ii, ui, Ui, ei, Ri, Wi, mi) {
+         const li = (0, Bi.i)(ii, ui, Ui, ei ? this.offlineProvider : void 0, Ri, Wi, mi);
+         return this._activeRequests.push(li), li.onCompleteObservable.add((ii => {
+ ... (20 more added lines; see GitHub link above)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10835-L10849` → after: `L31658-L31661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31658-L31661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31658-L31661) · [Before (L10835-L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10835-L10849)

```diff
-               const VV = new FontFace(lV.family, lV.buffer ? new Uint8Array(JSON.parse(lV.fontSource)) : lV.fontSource, lV.descriptors);
-               null == (iV = this.iframe.contentDocument) || iV.fonts.add(VV)
-             } catch (fV) {
-               this.warn(fV)
-             }
-             break;
-           case Uf.Selection:
-             if (GV) {
-               this.lastSelectionData = lV;
-               break
-             }
-             this.applySelection(lV);
-             break;
-           case Uf.AdoptedStyleSheet:
-             this.usingVirtualDom ? this.adoptedStyleSheets.push(lV) : this.applyAdoptedStyleSheet(lV)
+               await Wi
+             } catch {}
+             this._delayedFileRequests?.delete(ei)
+           })(), this._delayedFileRequests.set(ei, Ri)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L10852-L11020` → after: `L31665-L31669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31665-L31669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31665-L31669) · [Before (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L10852-L11020)

```diff
-       applyMutation(VV, GV) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && GV && (this.usingVirtualDom = !0, rl(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const yV in this.legacy_missingNodeRetryMap) try {
-             const VV = this.legacy_missingNodeRetryMap[yV],
-               GV = ul(VV.node, this.virtualDom, this.mirror);
-             GV && (VV.node = GV)
-           } catch (KV) {
-             this.warn(KV)
-           }
-         const FV = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         VV.removes = VV.removes.filter((GV => !!FV.QJ(GV.id) || (this.warnNodeNotFound(VV, GV.id), !1))), VV.removes.forEach((GV => {
-           var kV;
-           const iV = FV.QJ(GV.id);
-           if (!iV) return;
-           let lV = FV.QJ(GV.parentId);
-           if (!lV) return this.warnNodeNotFound(VV, GV.parentId);
- ... (153 more removed lines; see GitHub link above)
+       _requestFile(ii, ui, Ui, ei, Ri, Wi, mi) {
+         const li = (0, Bi.s)(ii, ui, Ui, ei ? this.offlineProvider : void 0, Ri, Wi, mi);
+         return this._activeRequests.push(li), li.onCompleteObservable.add((ii => {
+           this._activeRequests.splice(this._activeRequests.indexOf(ii), 1)
+         })), li
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11022-L11043` → after: `L31671-L31678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31671-L31678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31671-L31678) · [Before (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11022-L11043)

```diff
-       applyScroll(VV, GV) {
-         var FV, kV;
-         const iV = this.mirror.QJ(VV.id);
-         if (!iV) return this.debugNodeNotFound(VV, VV.id);
-         const lV = this.mirror.getMeta(iV);
-         if (iV === this.iframe.contentDocument) null == (FV = this.iframe.contentWindow) || FV.scrollTo({
-           top: VV.y,
-           left: VV.x,
-           behavior: GV ? "auto" : "smooth"
-         });
-         else if ((null == lV ? void 0 : lV.type) === Wf.Document) null == (kV = iV.defaultView) || kV.scrollTo({
-           top: VV.y,
-           left: VV.x,
-           behavior: GV ? "auto" : "smooth"
-         });
-         else try {
- ... (6 more removed lines; see GitHub link above)
+       async _requestFileAsync(ii, ui, Ui, ei, Ri) {
+         return await new Promise(((Wi, mi) => {
+           this._requestFile(ii, (ii => {
+             Wi(ii)
+           }), ui, Ui, ei, (ii => {
+             mi(ii)
+           }), Ri)
+         }))
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11045-L11050` → after: `L31680-L31684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31680-L31684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31680-L31684) · [Before (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11045-L11050)

```diff
-       applyInput(VV) {
-         const GV = this.mirror.QJ(VV.id);
-         if (!GV) return this.debugNodeNotFound(VV, VV.id);
-         try {
-           GV.checked = VV.isChecked, GV.value = VV.text
-         } catch (FV) {}
+       _readFile(ii, ui, Ui, ei, Ri) {
+         const Wi = (0, Bi.m)(ii, ui, Ui, ei, Ri);
+         return this._activeRequests.push(Wi), Wi.onCompleteObservable.add((ii => {
+           this._activeRequests.splice(this._activeRequests.indexOf(ii), 1)
+         })), Wi
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11052-L11076` → after: `L31686-L31691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31686-L31691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31686-L31691) · [Before (L11052-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11052-L11076)

```diff
-       applySelection(VV) {
-         try {
-           const GV = new Set,
-             FV = VV.ranges.map((VV => {
-               let {
-                 start: FV,
-                 startOffset: kV,
-                 end: iV,
-                 endOffset: lV
-               } = VV;
-               const fV = this.mirror.QJ(FV),
-                 KV = this.mirror.QJ(iV);
-               if (!fV || !KV) return;
-               const yV = new Range;
-               yV.setStart(fV, kV), yV.setEnd(KV, lV);
-               const IV = fV.ownerDocument,
- ... (9 more removed lines; see GitHub link above)
+       async _readFileAsync(ii, ui, Ui) {
+         return await new Promise(((ei, Ri) => {
+           this._readFile(ii, (ii => {
+             ei(ii)
+           }), ui, Ui, (ii => {
+             Ri(ii)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11078` → after: `L31693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31693) · [Before (L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11078)

```diff
-         } catch (GV) {}
+         }))
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11080-L11122` → after: `L31695-L31696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31695-L31696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31695-L31696) · [Before (L11080-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11080-L11122)

```diff
-       applyStyleSheetMutation(VV) {
-         var GV;
-         let FV = null;
-         VV.styleId ? FV = this.styleMirror.getStyle(VV.styleId) : VV.id && (FV = (null == (GV = this.mirror.QJ(VV.id)) ? void 0 : GV.sheet) || null), FV && (VV.source === Uf.StyleSheetRule ? this.applyStyleSheetRule(VV, FV) : VV.source === Uf.StyleDeclaration && this.applyStyleDe … [truncated]
-       }
-       applyStyleSheetRule(VV, GV) {
-         var FV, kV, iV, lV;
-         if (null == (FV = VV.adds) || FV.forEach((VV => {
-             let {
-               rule: FV,
-               index: kV
-             } = VV;
-             try {
-               if (Array.isArray(kV)) {
-                 const {
-                   positions: VV,
- ... (27 more removed lines; see GitHub link above)
+       getPerfCollector() {
+         throw (0, Oi.j)("performanceViewerSceneExtension")
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11124-L11132` → after: `L31698-L31699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31698-L31699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31698-L31699) · [Before (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11124-L11132)

```diff
-       applyStyleDeclaration(VV, GV) {
-         if (VV.set) {
-           const FV = qf(GV.rules, VV.index);
-           (null == FV ? void 0 : FV.style) && FV.style.setProperty(VV.set.property, VV.set.value, VV.set.priority)
-         }
-         if (VV.remove) {
-           const FV = qf(GV.rules, VV.index);
-           (null == FV ? void 0 : FV.style) && FV.style.removeProperty(VV.remove.property)
-         }
+       setActiveCameraByID(ii) {
+         return this.setActiveCameraById(ii)
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11134-L11154` → after: `L31701-L31702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31701-L31702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31701-L31702) · [Before (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11134-L11154)

```diff
-       applyAdoptedStyleSheet(VV) {
-         var GV;
-         const FV = this.mirror.QJ(VV.id);
-         if (!FV) return;
-         null == (GV = VV.styles) || GV.forEach((VV => {
-           var GV;
-           let kV = null,
-             iV = null;
-           if (tf(FV) ? iV = (null == (GV = FV.ownerDocument) ? void 0 : GV.defaultView) || null : "#document" === FV.nodeName && (iV = FV.defaultView), iV) try {
-             kV = new iV.CSSStyleSheet, this.styleMirror.add(kV, VV.styleId), this.applyStyleSheetRule({
-               source: Uf.StyleSheetRule,
-               adds: VV.rules
-             }, kV)
-           } catch (lV) {}
-         }));
-         let kV = 0;
- ... (5 more removed lines; see GitHub link above)
+       getMaterialByID(ii) {
+         return this.getMaterialById(ii)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11156-L11201` → after: `L31704-L31705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31704-L31705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31704-L31705) · [Before (L11156-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11156-L11201)

```diff
-       legacy_resolveMissingNode(VV, GV, FV, kV) {
-         const {
-           previousId: iV,
-           nextId: lV
-         } = kV, fV = iV && VV[iV], KV = lV && VV[lV];
-         if (fV) {
-           const {
-             node: kV,
-             mutation: iV
-           } = fV;
-           GV.insertBefore(kV, FV), delete VV[iV.node.id], delete this.legacy_missingNodeRetryMap[iV.node.id], (iV.previousId || iV.nextId) && this.legacy_resolveMissingNode(VV, GV, kV, iV)
-         }
-         if (KV) {
-           const {
-             node: kV,
-             mutation: iV
- ... (30 more removed lines; see GitHub link above)
+       getLastMaterialByID(ii) {
+         return this.getLastMaterialById(ii)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11203-L11209` → after: `L31707-L31708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31707-L31708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31707-L31708) · [Before (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11203-L11209)

```diff
-       hoverElements(VV) {
-         var GV;
-         null == (GV = this.lastHoveredRootNode || this.iframe.contentDocument) || GV.querySelectorAll(".\\:hover").forEach((VV => {
-           VV.classList.remove(":hover")
-         })), this.lastHoveredRootNode = VV.getRootNode();
-         let FV = VV;
-         for (; FV;) FV.classList && FV.classList.add(":hover"), FV = FV.parentElement
+       getTextureByUniqueID(ii) {
+         return this.getTextureByUniqueId(ii)
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11211-L11212` → after: `L31710-L31711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31710-L31711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31710-L31711) · [Before (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11211-L11212)

```diff
-       isUserInteraction(VV) {
-         return VV.type === Cf.IncrementalSnapshot && (VV.data.source > Uf.Mutation && VV.data.source <= Uf.Input)
+       getCameraByID(ii) {
+         return this.getCameraById(ii)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11214-L11219` → after: `L31713-L31714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31713-L31714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31713-L31714) · [Before (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11214-L11219)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(Zf.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       getCameraByUniqueID(ii) {
+         return this.getCameraByUniqueId(ii)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11221-L11222` → after: `L31716-L31717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31716-L31717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31716-L31717) · [Before (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11221-L11222)

```diff
-       warnNodeNotFound(VV, GV) {
-         this.warn(`Node with id '${GV}' not found. `, VV)
+       getBoneByID(ii) {
+         return this.getBoneById(ii)
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11224-L11225` → after: `L31719-L31720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31719-L31720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31719-L31720) · [Before (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11224-L11225)

```diff
-       warnCanvasMutationFailed(VV, GV) {
-         this.warn("Has error on canvas update", GV, "canvas mutation:", VV)
+       getLightByID(ii) {
+         return this.getLightById(ii)
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11227-L11228` → after: `L31722-L31723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31722-L31723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31722-L31723) · [Before (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11227-L11228)

```diff
-       debugNodeNotFound(VV, GV) {
-         this.debug(`Node with id '${GV}' not found. `, VV)
+       getLightByUniqueID(ii) {
+         return this.getLightByUniqueId(ii)
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11230-L11234` → after: `L31725-L31726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31725-L31726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31725-L31726) · [Before (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11230-L11234)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
-           this.config.logger.warn(Iy, ...GV)
-         }
+       getParticleSystemByID(ii) {
+         return this.getParticleSystemById(ii)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11236-L11239` → after: `L31728-L31786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31728-L31786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31728-L31786) · [Before (L11236-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11236-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
-           this.config.logger.log(Iy, ...GV)
+       getGeometryByID(ii) {
+         return this.getGeometryById(ii)
+       }
+       getMeshByID(ii) {
+         return this.getMeshById(ii)
+       }
+       getMeshByUniqueID(ii) {
+         return this.getMeshByUniqueId(ii)
+       }
+       getLastMeshByID(ii) {
+         return this.getLastMeshById(ii)
+       }
+       getMeshesByID(ii) {
+         return this.getMeshesById(ii)
+       }
+       getTransformNodeByID(ii) {
+ ... (43 more added lines; see GitHub link above)
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11243-L11249` → after: `L31852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR31852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/335.js#L31852) · [Before (L11243-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/335.js#L11243-L11249)

```diff
-     const {
-       addCustomEvent: Ly
-     } = CK, {
-       freezePage: jy
-     } = CK, {
-       takeFullSnapshot: Ry
-     } = CK
+     "function" === typeof SuppressedError && SuppressedError
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/336.js#L4)

```diff
-   43870: (VV, GV, FV) => {
+   43821: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/336.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/336.js#L6)

```diff
-       PRESET_SOURCES: () => kV
+       default: () => oU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L9-L15` → after: `L1150-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1150-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/336.js#L1150-L1161) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/336.js#L9-L15)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
+         }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L17-L26` → after: `L1163-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1163-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/336.js#L1163-L1167) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/336.js#L17-L26)

```diff
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       Ku = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L28-L37` → after: `L1169-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1169-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/336.js#L1169-L2613) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/336.js#L28-L37)

```diff
-       ultra: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       cu = "(min-width: 0px)",
+       ou = "(not (min-width: 0px))",
+       Fu = /@media\b[^{;]*/gi,
+       xu = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       au = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       Au = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function Mu(ii) {
+       const ui = ii.attributes,
+         Ui = null === ui || void 0 === ui ? void 0 : ui.rel,
+         ei = null === ui || void 0 === ui ? void 0 : ui.href;
+       return "link" === ii.tagName && "string" === typeof Ui && Ui.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof ei ? ei : null
+     }
+ 
+     function bu(ii) {
+       const ui = new Map;
+ ... (1429 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/337.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/337.js#L1)

```diff
- /*! For license information please see teh2lt.337.36226aec.chunk.js.LICENSE.txt */
+ /*! For license information please see 4rici8.337.c6599d24.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/337.js#L5-L10) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/337.js#L5-L24)

```diff
-   43882: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       FirebaseError: () => kV.b,
-       SDK_VERSION: () => kV.f,
-       _DEFAULT_ENTRY_NAME: () => kV.h,
-       _addComponent: () => kV.k,
-       _addOrOverwriteComponent: () => kV.m,
-       _apps: () => kV.q,
-       _clearComponents: () => kV.t,
-       _components: () => kV.v,
-       _getProvider: () => kV.x,
-       _registerComponent: () => kV.B,
-       _removeServiceInstance: () => kV.E,
-       deleteApp: () => kV.F,
-       getApp: () => kV.M,
-       getApps: () => kV.I,
- ... (4 more removed lines; see GitHub link above)
+   43825: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => nm,
+       h: () => Vm,
+       l: () => Hm,
+       n: () => vG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L26-L27` → after: `L12-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L12-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/337.js#L12-L11249) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/337.js#L26-L27)

```diff
-     var kV = FV(43889);
-     (0, kV.W)("firebase", "9.23.0", "app")
+     var ei, Ri = Object.defineProperty,
+       Wi = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? Ri(ii, ui, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Ui
+       }) : ii[ui] = Ui)(ii, "symbol" !== typeof ui ? ui + "" : ui, Ui),
+       mi = Object.defineProperty,
+       li = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? mi(ii, ui, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Ui
+       }) : ii[ui] = Ui)(ii, "symbol" !== typeof ui ? ui + "" : ui, Ui),
+       Gi = (ii => (ii[ii.Document = 0] = "Document", ii[ii.DocumentType = 1] = "DocumentType", ii[ii.Element = 2] = "Element", ii[ii.Text = 3] = "Text", ii[ii.CDATA = 4] = "CDATA", ii[ii.Comment = 5] = "Comment", ii))(Gi || {});
+     const Ii = {
+ ... (11222 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/338.js#L5-L30)

```diff
-   43900: (VV, GV, FV) => {
-     FV.d(GV, {
-       $: () => gV,
-       A: () => XV,
-       B: () => dV,
-       D: () => MV,
-       H: () => WV,
-       L: () => jV,
-       P: () => eV,
-       T: () => TV,
-       U: () => YV,
-       Y: () => wV,
-       Z: () => RV,
-       cb: () => BV,
-       e: () => LV,
-       f: () => qV,
- ... (10 more removed lines; see GitHub link above)
+   43861: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       PRESET_SOURCES: () => ei
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L651-L1231` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/338.js#L9-L37) · [Before (L651-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/338.js#L651-L1231)

```diff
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
-       IG = new lV.f("app", "Firebase", yG);
-     class dG {
-       constructor(VV, GV, FV) {
-         this._isDeleted = !1, this._options = Object.assign({}, VV), this._config = Object.assign({}, GV), this._name = GV.name, this._automaticDataCollectionEnabled = GV.automaticDataCollectionEnabled, this._container = FV, this.container.BFV(new kV.f("app", (() => this), "PUBLI … [truncated]
- ... (565 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see teh2lt.339.cb394a16.chunk.js.LICENSE.txt */
+ /*! For license information please see 4rici8.339.8c955194.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/339.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/339.js#L5)

```diff
-   43918: (VV, GV, FV) => {
+   43874: (ii, ui, Ui) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/339.js#L7-L24) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/339.js#L7-L18)

```diff
-       getAnalytics: () => xG,
-       getGoogleAnalyticsClientId: () => bG,
-       initializeAnalytics: () => sG,
-       isSupported: () => NG,
-       logEvent: () => FF,
-       setAnalyticsCollectionEnabled: () => VF,
-       setConsent: () => kF,
-       setCurrentScreen: () => zG,
-       setDefaultEventParameters: () => GF,
-       setUserId: () => hG,
-       setUserProperties: () => QG,
-       settings: () => HG
+       FirebaseError: () => ei.b,
+       SDK_VERSION: () => ei.d,
+       _DEFAULT_ENTRY_NAME: () => ei.g,
+       _addComponent: () => ei.j,
+       _addOrOverwriteComponent: () => ei.l,
+       _apps: () => ei.n,
+       _clearComponents: () => ei.q,
+       _components: () => ei.t,
+       _getProvider: () => ei.u,
+       _registerComponent: () => ei.y,
+       _removeServiceInstance: () => ei.C,
+       deleteApp: () => ei.F,
+       getApp: () => ei.I,
+       getApps: () => ei.H,
+       initializeApp: () => ei.J,
+       onLog: () => ei.N,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/339.js#L26-L27) · [Before (L20-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/339.js#L20-L1039)

```diff
-     var kV = FV(43889),
-       iV = FV(43909),
-       lV = FV(43900),
-       fV = FV(43897);
-     let KV, yV;
-     const IV = new WeakMap,
-       dV = new WeakMap,
-       XV = new WeakMap,
-       MV = new WeakMap,
-       LV = new WeakMap;
-     let jV = {
-       get(VV, GV, FV) {
-         if (VV instanceof IDBTransaction) {
-           if ("done" === GV) return dV.get(VV);
-           if ("objectStoreNames" === GV) return VV.objectStoreNames || XV.get(VV);
-           if ("store" === GV) return FV.objectStoreNames[1] ? void 0 : FV.objectStore(FV.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var ei = Ui(43879);
+     (0, ei.P)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see teh2lt.340.ebdc8532.chunk.js.LICENSE.txt */
+ /*! For license information please see 4rici8.340.69c861a5.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L3059` → after: `L5-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L93) · [Before (L5-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L3059)

```diff
-     43925: (VV, GV, FV) => {
-         FV.r(GV), FV.d(GV, {
-           ActionCodeOperation: () => MV,
-           ActionCodeURL: () => bG,
-           AuthCredential: () => rG,
-           AuthErrorCodes: () => gV,
-           EmailAuthCredential: () => nG,
-           EmailAuthProvider: () => QG,
-           FacebookAuthProvider: () => kF,
-           FactorId: () => yV,
-           GithubAuthProvider: () => lF,
-           GoogleAuthProvider: () => iF,
-           OAuthCredential: () => sG,
-           OAuthProvider: () => FF,
-           OperationType: () => XV,
-           PhoneAuthCredential: () => zG,
- ... (3039 more removed lines; see GitHub link above)
+   43890: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       $: () => ji,
+       B: () => vi,
+       F: () => Pi,
+       H: () => Fi,
+       J: () => Zi,
+       N: () => Qi,
+       Q: () => gi,
+       R: () => Yi,
+       T: () => di,
+       V: () => Xi,
+       Y: () => zi,
+       Z: () => ni,
+       ab: () => si,
+       b: () => Di,
+ ... (73 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3147-L3173` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L96-L116) · [Before (L3147-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3147-L3173)

```diff
-           }
-           async _set(VV, GV) {
-             return this._withPendingWrite((async () => (await this._withRetries((FV => Jk(FV, VV, GV))), this.localCache[VV] = GV, this.notifyServiceWorker(VV))))
-           }
-           async _get(VV) {
-             const GV = await this._withRetries((GV => async function(VV, GV) {
-               const FV = Ck(VV, !1).get(GV),
-                 kV = await new Dk(FV).toPromise();
-               return void 0 === kV ? null : kV.value
-             }(GV, VV)));
-             return this.localCache[VV] = GV, GV
-           }
-           async _remove(VV) {
-             return this._withPendingWrite((async () => (await this._withRetries((GV => Ek(GV, VV))), delete this.localCache[VV], this.notifyServiceWorker(VV))))
-           }
-           async _poll() {
- ... (11 more removed lines; see GitHub link above)
+             return ui.join("")
+           }(this.decodeStringToByteArray(ii, ui))
+         },
+         decodeStringToByteArray(ii, ui) {
+           this.init_();
+           const Ui = ui ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             ei = [];
+           for (let Ri = 0; Ri < ii.length;) {
+             const ui = Ui[ii.charAt(Ri++)],
+               mi = Ri < ii.length ? Ui[ii.charAt(Ri)] : 0;
+             ++Ri;
+             const li = Ri < ii.length ? Ui[ii.charAt(Ri)] : 64;
+             ++Ri;
+             const Gi = Ri < ii.length ? Ui[ii.charAt(Ri)] : 64;
+             if (++Ri, null == ui || null == mi || null == li || null == Gi) throw new Wi;
+             const Ii = ui << 2 | mi >> 4;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3175-L3335` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L118) · [Before (L3175-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3175-L3335)

```diff
-               of VV) FV.add(kV), JSON.stringify(this.localCache[kV]) !== JSON.stringify(iV) && (this.notifyListeners(kV, iV), GV.push(kV));
-             for (const kV of Object.keys(this.localCache)) this.localCache[kV] && !FV.has(kV) && (this.notifyListeners(kV, null), GV.push(kV));
-             return GV
-           }
-           notifyListeners(VV, GV) {
-             this.localCache[VV] = GV;
-             const FV = this.listeners[VV];
-             if (FV)
-               for (const kV of Array.from(FV)) kV(GV)
-           }
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
-           }
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
-           }
- ... (145 more removed lines; see GitHub link above)
+             }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3337` → after: `L120-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L120-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L120-L160) · [Before (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3337)

```diff
-           render() {
+           return ei
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let ii = 0; ii < this.ENCODED_VALS.length; ii++) this.byteToCharMap_[ii] = this.ENCODED_VALS.charAt(ii), this.charToByteMap_[this.byteToCharMap_[ii]] = ii, this.byteToCharMapWebSafe_[ii] = this.ENCODED_VALS_WEBSAFE.charAt(ii), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class Wi extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const mi = function(ii) {
+         return function(ii) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3339` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L162) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3339)

```diff
-               this.assertNotDestroyed()
+               ii = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3341` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L164) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3341)

```diff
-               return Promise.reject(VV)
+               return
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3343-L3352` → after: `L166-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L166-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L166-L267) · [Before (L3343-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3343-L3352)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((VV => {
-               throw this.renderPromise = null, VV
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((VV => {
-               this.container.removeChild(VV)
+             const ui = ii && li(ii[1]);
+             return ui && JSON.parse(ui)
+           })()
+         } catch (ii) {
+           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${ii}`)
+         }
+       },
+       vi = ii => {
+         var ui, Ui;
+         return null === (Ui = null === (ui = Ii()) || void 0 === ui ? void 0 : ui.emulatorHosts) || void 0 === Ui ? void 0 : Ui[ii]
+       },
+       Si = () => {
+         var ii;
+         return null === (ii = Ii()) || void 0 === ii ? void 0 : ii.config
+       },
+       Pi = ii => {
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3354-L3427` → after: `L269-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L269-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L269-L369) · [Before (L3354-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3354-L3427)

```diff
-           }
-           validateStartingState() {
-             TV(!this.parameters.sitekey, this.auth, "argument-error"), TV(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), TV("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(VV) {
-             return GV => {
-               if (this.tokenChangeListeners.forEach((VV => VV(GV))), "function" === typeof VV) VV(GV);
-               else if ("string" === typeof VV) {
-                 const FV = ck()[VV];
-                 "function" === typeof FV && FV(GV)
-               }
-             }
-           }
-           assertNotDestroyed() {
-             TV(!this.destroyed, this.auth, "internal-error")
-           }
- ... (58 more removed lines; see GitHub link above)
+           }(ei, ui) : "Error",
+           Wi = `${this.serviceName}: ${Ri} (${Ui}).`;
+         return new ti(Ui, Wi, ui)
+       }
+     }
+     const qi = /\{\$([^}]+)}/g;
+ 
+     function gi(ii) {
+       for (const ui in ii)
+         if (Object.prototype.hasOwnProperty.call(ii, ui)) return !1;
+       return !0
+     }
+ 
+     function ri(ii, ui) {
+       if (ii === ui) return !0;
+       const Ui = Object.keys(ii),
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3429-L3536` → after: `L371-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L371-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L371-L483) · [Before (L3429-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3429-L3536)

```diff
-             let lV;
-             if (TV("string" === typeof iV, VV, "argument-error"), TV(FV.type === xk, VV, "argument-error"), lV = "string" === typeof GV ? {
-                 phoneNumber: GV
-               } : GV, "session" in lV) {
-               const GV = lV.session;
-               if ("phoneNumber" in lV) {
-                 TV("enroll" === GV.type, VV, "internal-error");
-                 const FV = await
-                 function(VV, GV) {
-                   return rV(VV, "POST", "/v2/accounts/mfaEnrollment:start", uV(VV, GV))
-                 }(VV, {
-                   idToken: GV.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: lV.phoneNumber,
-                     recaptchaToken: iV
-                   }
- ... (92 more removed lines; see GitHub link above)
+             this.finalError ? ei.error(this.finalError) : ei.complete()
+           } catch (ii) {}
+         })), this.observers.push(ei), Ri
+       }
+       unsubscribeOne(ii) {
+         void 0 !== this.observers && void 0 !== this.observers[ii] && (delete this.observers[ii], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(ii) {
+         if (!this.finalized)
+           for (let ui = 0; ui < this.observers.length; ui++) this.sendOne(ui, ii)
+       }
+       sendOne(ii, ui) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[ii]) try {
+             ui(this.observers[ii])
+           } catch (Ui) {
+ ... (97 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3538-L3595` → after: `L485-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L485-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L485-L502) · [Before (L3538-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3538-L3595)

```diff
-             return VV && (GV.idToken = VV), GV
-           }
-         }
- 
-         function li(VV) {
-           return oF(VV.auth, new ii(VV), VV.bypassAuthState)
-         }
- 
-         function fi(VV) {
-           const {
-             auth: GV,
-             user: FV
-           } = VV;
-           return TV(FV, GV, "internal-error"), wF(FV, new ii(VV), VV.bypassAuthState)
-         }
-         async function Ki(VV) {
- ... (42 more removed lines; see GitHub link above)
+           ii.addEventListener("complete", Ri), ii.addEventListener("error", Wi), ii.addEventListener("abort", Wi)
+         }));
+         Ii.set(ii, ui)
+       }(ii), ui = ii, (mi || (mi = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ii => ui instanceof ii)) ? new Proxy(ii, Di) : ii);
+       var ui
+     }
+ 
+     function Qi(ii) {
+       if (ii instanceof IDBRequest) return function(ii) {
+         const ui = new Promise(((ui, Ui) => {
+           const ei = () => {
+               ii.removeEventListener("success", Ri), ii.removeEventListener("error", Wi)
+             },
+             Ri = () => {
+               ui(Qi(ii.result)), ei()
+             },
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3597-L3600` → after: `L504-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L504-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L504-L860) · [Before (L3597-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3597-L3600)

```diff
-             try {
-               this.resolve(await this.getIdpTask(fV)(KV))
-             } catch (yV) {
-               this.reject(yV)
+           ii.addEventListener("success", Ri), ii.addEventListener("error", Wi)
+         }));
+         return ui.then((ui => {
+           ui instanceof IDBCursor && Gi.set(ui, ii)
+         })).catch((() => {})), Pi.set(ui, ii), ui
+       }(ii);
+       if (Si.has(ii)) return Si.get(ii);
+       const ui = Xi(ii);
+       return ui !== ii && (Si.set(ii, ui), Pi.set(ui, ii)), ui
+     }
+     const zi = ii => Pi.get(ii);
+     const Yi = ["get", "getKey", "getAll", "getAllKeys", "count"],
+       di = ["put", "add", "delete", "clear"],
+       si = new Map;
+ 
+     function Oi(ii, ui) {
+ ... (341 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3602-L3618` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L862-L864) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3602-L3618)

```diff
-           }
-           onError(VV) {
-             this.reject(VV)
-           }
-           getIdpTask(VV) {
-             switch (VV) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return li;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return Ki;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return fi;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             return {
+               heartbeatsToSend: Ui,
+               unsentEntries: ei
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3620-L3707` → after: `L866-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L866-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L866-L897) · [Before (L3620-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3620-L3707)

```diff
-           }
-           resolve(VV) {
-             pV(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(VV), this.unregisterAndCleanUp()
-           }
-           reject(VV) {
-             pV(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(VV), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const Ii = new DV(2e3, 1e4);
-         async function di(VV, GV, FV) {
-           const kV = DG(VV);
-           qV(VV, GV, VF);
-           const iV = ki(kV, FV);
- ... (72 more removed lines; see GitHub link above)
+           }(this._heartbeatsCache.heartbeats),
+           ei = (0, Wi.l)(JSON.stringify({
+             version: 2,
+             heartbeats: ui
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = ii, Ui.length > 0 ? (this._heartbeatsCache.heartbeats = Ui, await this.UUi.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.UUi.overwrite(this._heartbeatsCache)), ei
+       }
+     }
+ 
+     function ru() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class ku {
+       constructor(ii) {
+         this.app = ii, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3711` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L900-L901) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3711)

```diff
-             return this.bypassAuthState || Ri.set(this.auth._key(), (() => Promise.resolve(null))), VV()
+           }(this.app) || {
+             heartbeats: []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3775-L3831` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L904-L905) · [Before (L3775-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3775-L3831)

```diff
-         async function Ti(VV, GV) {
-           let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const kV = DG(VV),
-             iV = ki(kV, GV),
-             lV = new ei(kV, iV, FV),
-             fV = await lV.execute();
-           return fV && !FV && (delete fV.user._redirectEventId, await kV._persistUserIfCurrent(fV.user), await kV._setRedirectUser(null, GV)), fV
-         }
-         async function ci(VV) {
-           const GV = Ak(`${VV.uid}:::`);
-           return VV._redirectEventId = GV, await VV.auth._setRedirectUser(VV), await VV.auth._persistUserIfCurrent(VV), GV
-         }
-         class ai {
-           constructor(VV) {
-             this.auth = VV, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
-           }
- ... (41 more removed lines; see GitHub link above)
+         return {
+           heartbeats: []
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3833-L3835` → after: `L907-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L907-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L907-L915) · [Before (L3833-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3833-L3835)

```diff
- 
-         function Bi(VV) {
-           return [VV.type, VV.eventId, VV.sessionId, VV.tenantId].filter((VV => VV)).join("-")
+       }
+       async overwrite(ii) {
+         var ui;
+         if (await this._canUseIndexedDBPromise) {
+           const Ui = await this.read();
+           return qu(this.app, {
+             lastSentHeartbeatDate: null !== (ui = ii.lastSentHeartbeatDate) && void 0 !== ui ? ui : Ui.lastSentHeartbeatDate,
+             heartbeats: ii.heartbeats
+           })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3837-L3843` → after: `L917-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L917-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L917-L925) · [Before (L3837-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3837-L3843)

```diff
- 
-         function mi(VV) {
-           let {
-             type: GV,
-             error: FV
-           } = VV;
-           return "unknown" === GV && "auth/no-auth-event" === (null === FV || void 0 === FV ? void 0 : FV.code)
+       }
+       async add(ii) {
+         var ui;
+         if (await this._canUseIndexedDBPromise) {
+           const Ui = await this.read();
+           return qu(this.app, {
+             lastSentHeartbeatDate: null !== (ui = ii.lastSentHeartbeatDate) && void 0 !== ui ? ui : Ui.lastSentHeartbeatDate,
+             heartbeats: [...Ui.heartbeats, ...ii.heartbeats]
+           })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3845-L3855` → after: `L927-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L927-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L927-L975) · [Before (L3845-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3845-L3855)

```diff
-         const Di = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           Ci = /^https?/;
-         async function Ui(VV) {
-           if (VV.config.emulator) return;
-           const {
-             authorizedDomains: GV
-           } = await async function(VV) {
-             return rV(VV, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(VV);
-           for (const kV of GV) try {
-             if (Ji(kV)) return
+       }
+     }
+ 
+     function ju(ii) {
+       return (0, Wi.l)(JSON.stringify({
+         version: 2,
+         heartbeats: ii
+       })).length
+     }
+     var nu;
+     nu = "", mu(new ei.h("platform-logger", (ii => new ti(ii)), "PRIVATE")), mu(new ei.h("heartbeat", (ii => new gu(ii)), "PRIVATE")), Yu(Ti, qi, nu), Yu(Ti, qi, "esm2017"), Yu("fire-js", "")
+   },
+   43888: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => li,
+       h: () => Ri
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3917-L3960` → after: `L978-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L978-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L978-L1017) · [Before (L3917-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3917-L3960)

```diff
-         const Wi = new DV(5e3, 15e3),
-           vi = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           Si = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- ... (28 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(ui).promise
+       }
+       getImmediate(ii) {
+         var ui;
+         const Ui = this.normalizeInstanceIdentifier(null === ii || void 0 === ii ? void 0 : ii.identifier),
+           ei = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.optional) && void 0 !== ui && ui;
+         if (!this.isInitialized(Ui) && !this.shouldAutoInitialize()) {
+           if (ei) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: Ui
+           })
+         } catch (Ri) {
+           if (ei) return null;
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3964-L3995` → after: `L1021-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1021-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L1021-L1071) · [Before (L3964-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3964-L3995)

```diff
- 
-         function xi(VV, GV, FV) {
-           let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const fV = Math.max((window.screen.availHeight - lV) / 2, 0).toString(),
-             KV = Math.max((window.screen.availWidth - iV) / 2, 0).toString();
-           let yV = "";
-           const IV = Object.assign(Object.assign({}, Hi), {
-               width: iV.toString(),
-               height: lV.toString(),
-               top: fV,
-               left: KV
-             }),
-             dV = (0, kV.L)().toLowerCase();
-           FV && (yV = LG(dV) ? "_blank" : FV), XG(dV) && (GV = GV || "http://localhost", IV.scrollbars = "yes");
-           const XV = Object.entries(IV).reduce(((VV, GV) => {
- ... (16 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wi;
+         this.instancesDeferred.delete(ii), this.instancesOptions.delete(ii), this.instances.delete(ii)
+       }
+       async delete() {
+         const ii = Array.from(this.instances.values());
+         await Promise.all([...ii.filter((ii => "INTERNAL" in ii)).map((ii => ii.INTERNAL.delete())), ...ii.filter((ii => "_delete" in ii)).map((ii => ii._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wi;
+         return this.instances.has(ii)
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3997-L4018` → after: `L1073-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1073-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L1073-L1222) · [Before (L3997-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L3997-L4018)

```diff
-           return new ni(MV)
-         }
-         const si = "__/auth/handler",
-           Ni = "emulator/auth/handler",
-           zi = encodeURIComponent("fac");
-         async function bi(VV, GV, FV, lV, fV, KV) {
-             TV(VV.config.authDomain, VV, "auth-domain-config-required"), TV(VV.config.apiKey, VV, "invalid-api-key");
-             const yV = {
-               apiKey: VV.config.apiKey,
-               appName: VV.name,
-               authType: FV,
-               redirectUrl: lV,
-               v: iV.f,
-               eventId: fV
-             };
-             if (GV instanceof VF) {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getOrInitializeService(ii) {
+         let {
+           instanceIdentifier: ui,
+           options: Ui = {}
+         } = ii, ei = this.instances.get(ui);
+         if (!ei && this.component && (ei = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (Ri = ui, Ri === Wi ? void 0 : Ri),
+             options: Ui
+           }), this.instances.set(ui, ei), this.instancesOptions.set(ui, Ui), this.invokeOnInitCallbacks(ei, ui), this.component.onInstanceCreated)) try {
+           this.component.onInstanceCreated(this.container, ui, ei)
+         } catch (mi) {}
+         var Ri;
+         return ei || null
+       }
+       normalizeInstanceIdentifier() {
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4020-L4026` → after: `L1224-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1224-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/340.js#L1224-L1237) · [Before (L4020-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/340.js#L4020-L4026)

```diff
-             VV.tenantId && (yV.tid = VV.tenantId);
-             const IV = yV;
-             for (const kV of Object.keys(IV)) void 0 === IV[kV] && delete IV[kV];
-             const dV = await VV._getAppCheckToken(),
-               XV = dV ? `#${zi}=${encodeURIComponent(dV)}` : "";
-             return `${function(VV){let{config:GV}=VV;if(!GV.emulator)return`
-             https: //${GV.authDomain}/${si}`;return CV(GV,Ni)}(VV)}?${(0,kV.fb)(IV).slice(1)}${XV}`}const Qi="webStorageSupport";const Vl=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=tk,this._completeRedirect … [truncated]
+           })).filter((ii => ii)).join(" ");
+           Ui >= (null !== ei && void 0 !== ei ? ei : ui.logLevel) && ii({
+             level: Ri[Ui].toLowerCase(),
+             message: Gi,
+             args: mi,
+             type: ui.name
+           })
+         }
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const ii in modules) Object.freeze(modules[ii]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L4)

```diff
-   43932: (VV, GV, FV) => {
+   43903: (ii, ui, Ui) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L6-L9` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L7-L18) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => XV,
-       hashEmailForVenatus: () => dV,
-       normaliseEmailForVenatus: () => IV,
-       startVenatusHashedEmailId: () => MV
+       getAnalytics: () => wu,
+       getGoogleAnalyticsClientId: () => Cu,
+       initializeAnalytics: () => Bu,
+       isSupported: () => pu,
+       logEvent: () => RU,
+       setAnalyticsCollectionEnabled: () => UU,
+       setConsent: () => WU,
+       setCurrentScreen: () => Lu,
+       setDefaultEventParameters: () => eU,
+       setUserId: () => iU,
+       setUserProperties: () => uU,
+       settings: () => bu
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L11-L21` → after: `L20-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L20-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L20-L188) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L11-L21)

```diff
-     var kV = FV(1103),
-       iV = FV(1227),
-       lV = FV(1832),
-       fV = FV(6223),
-       KV = FV(27),
-       yV = FV(1475);
- 
-     function IV(VV) {
-       const GV = VV.trim().toLowerCase(),
-         FV = GV.lastIndexOf("@");
-       return "gmail.com" !== GV.slice(FV + 1) ? GV : `${GV.slice(0,FV).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     var ei = Ui(43879),
+       Ri = Ui(43897),
+       Wi = Ui(43890),
+       mi = Ui(43888);
+     let li, Gi;
+     const Ii = new WeakMap,
+       vi = new WeakMap,
+       Si = new WeakMap,
+       Pi = new WeakMap,
+       Di = new WeakMap;
+     let Zi = {
+       get(ii, ui, Ui) {
+         if (ii instanceof IDBTransaction) {
+           if ("done" === ui) return vi.get(ii);
+           if ("objectStoreNames" === ui) return ii.objectStoreNames || Si.get(ii);
+           if ("store" === ui) return Ui.objectStoreNames[1] ? void 0 : Ui.objectStore(Ui.objectStoreNames[0])
+ ... (153 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L24-L25` → after: `L191-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L191-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L191-L803) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L24-L25)

```diff
-       const GV = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(IV(VV)));
-       return (0, fV.f)(new Uint8Array(GV))
+       const ui = await ii();
+       return ui.status >= 500 && ui.status < 600 ? ii() : ui
+     }
+ 
+     function oi(ii) {
+       return new Promise((ui => {
+         setTimeout(ui, ii)
+       }))
+     }
+     const Fi = /^[cdef][\w-]{21}$/;
+ 
+     function xi() {
+       try {
+         const ii = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(ii), ii[0] = 112 + ii[0] % 16;
+         const ui = function(ii) {
+ ... (597 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L28-L41` → after: `L806-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L806-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L806-L914) · [Before (L28-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L28-L41)

```diff
-       constructor(VV, GV, FV) {
-         this.firebaseSdk = VV, this.setHashedEmail = GV, this.clearHashedEmail = FV, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(VV) {
-         const GV = ++this.latestUpdate,
-           FV = (0, kV.h)(iV.j, VV) ? await this.emailOf(VV) : null,
-           lV = null === FV ? null : await dV(FV);
-         GV === this.latestUpdate && lV !== this.sentHash && (this.sentHash = lV, null === lV ? this.clearHashedEmail() : this.setHashedEmail(lV))
-       }
-       async emailOf(VV) {
-         var GV, FV;
-         const kV = null !== (GV = await (null === (FV = await this.firebaseSdk()) || void 0 === FV ? void 0 : FV.getCurrentUserEmail(VV))) && void 0 !== GV ? GV : null;
-         return null === kV && console.warn(`AD: The ${VV} login has no email to hash for Venatus`), kV
-       }
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(ii) {
+         this.listeners.push(ii)
+       }
+       abort() {
+         this.listeners.forEach((ii => ii()))
+       }
+     }
+     let Vu, Hu;
+ 
+     function Eu(ii) {
+       Hu = ii
+     }
+ 
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L45-L47` → after: `L918-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L918-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L918-L963) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L45-L47)

```diff
-       const VV = new XV((() => lV.bloxdSdkManager.firebase()), (VV => {
-           window.__VM.push(((GV, FV) => {
-             FV.Instances.userIdentityManager.setUserHashedUserEmail(VV), console.log("AD: Gave Venatus the hashed email ID", VV)
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ei.I)();
+       ii = (0, Wi.H)(ii);
+       const ui = (0, ei.u)(ii, zu);
+       return ui.isInitialized() ? ui.getImmediate() : Bu(ii)
+     }
+ 
+     function Bu(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Ui = (0, ei.u)(ii, zu);
+       if (Ui.isInitialized()) {
+         const ii = Ui.getImmediate();
+         if ((0, Wi.s)(ui, Ui.getOptions())) return ii;
+         throw Ou.create("already-initialized")
+       }
+       return Ui.initialize({
+         options: ui
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L49-L51` → after: `L965-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L965-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L965-L1012) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((VV, GV) => {
-             GV.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }))
+       }(xu, Ku[ii.app.options.appId])
+     }
+ 
+     function iU(ii, ui, Ui) {
+       ii = (0, Wi.H)(ii), async function(ii, ui, Ui, ei) {
+         if (ei && ei.global) return ii("set", {
+           user_id: Ui
+         }), Promise.resolve();
+         ii("config", await ui, {
+           update: !0,
+           user_id: Ui
+         })
+       }(xu, Ku[ii.app.options.appId], ui, Ui).catch((ii => du.error(ii)))
+     }
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L53-L61` → after: `L1014-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1014-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/341.js#L1014-L1039) · [Before (L53-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/341.js#L53-L61)

```diff
-         })),
-         GV = GV => {
-           VV.onLogin(GV.type).catch((VV => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", VV)
-           }))
-         },
-         FV = yV.userContextManager.peekCurrentUserContext();
-       null !== FV && GV(FV), KV.i.subscribe("userContextUpdated", GV)
-     }
+         }
+       }(xu, Ku[ii.app.options.appId], ui, Ui, ei).catch((ii => du.error(ii)))
+     }
+ 
+     function WU(ii) {
+       xu ? xu("consent", "update", ii) : Eu(ii)
+     }
+     const mU = "@firebase/analytics",
+       lU = "0.10.0";
+     (0, ei.y)(new mi.h(zu, ((ii, ui) => {
+       let {
+         options: Ui
+       } = ui;
+       return Ju(ii.getProvider("app").getImmediate(), ii.getProvider("installations-internal").getImmediate(), Ui)
+     }), "PUBLIC")), (0, ei.y)(new mi.h("analytics-internal", (function(ii) {
+       try {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L1435` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L4026) · [Before (L4-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L1435)

```diff
-   43945: (VV, GV, FV) => {
-     FV.d(GV, {
-       $c: () => RV,
-       $e: () => WF,
-       Ab: () => ZV,
-       Ac: () => kG,
-       Ad: () => nG,
-       Ae: () => CF,
-       B: () => HV,
-       Bb: () => FF,
-       Bf: () => Kk,
-       Bg: () => nF,
-       Cb: () => GF,
-       Df: () => Fk,
-       Ec: () => XG,
-       Ed: () => WV,
- ... (1416 more removed lines; see GitHub link above)
+     43907: (ii, ui, Ui) => {
+         Ui.r(ui), Ui.d(ui, {
+           ActionCodeOperation: () => Pi,
+           ActionCodeURL: () => Cu,
+           AuthCredential: () => ou,
+           AuthErrorCodes: () => zi,
+           EmailAuthCredential: () => Ju,
+           EmailAuthProvider: () => uU,
+           FacebookAuthProvider: () => WU,
+           FactorId: () => Gi,
+           GithubAuthProvider: () => lU,
+           GoogleAuthProvider: () => mU,
+           OAuthCredential: () => Bu,
+           OAuthProvider: () => RU,
+           OperationType: () => Si,
+           PhoneAuthCredential: () => Lu,
+ ... (4006 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L8)

```diff
-   43970: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => KV,
-       i: () => fV
+   43909: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       VenatusHashedEmailId: () => Si,
+       hashEmailForVenatus: () => vi,
+       normaliseEmailForVenatus: () => Ii,
+       startVenatusHashedEmailId: () => Pi
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L10-L12` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/343.js#L11-L16) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/343.js#L10-L12)

```diff
-     var kV = FV(43974),
-       iV = FV(7861),
-       lV = FV(43977);
+     var ei = Ui(1073),
+       Ri = Ui(1182),
+       Wi = Ui(1755),
+       mi = Ui(6521),
+       li = Ui(31),
+       Gi = Ui(1399);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L15` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/343.js#L19-L21) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/343.js#L15)

```diff
-       return VV.payloadKind === iV.vc.Msgpack ? (0, kV.e)(VV.payload) : void 0
+       const ui = ii.trim().toLowerCase(),
+         Ui = ui.lastIndexOf("@");
+       return "gmail.com" !== ui.slice(Ui + 1) ? ui : `${ui.slice(0,Ui).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L17-L19` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/343.js#L23-L25) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/343.js#L17-L19)

```diff
- 
-     function KV(VV, GV) {
-       if (GV.payloadKind === iV.vc.Bytes || GV.payloadKind === iV.vc.MsgpackBin) return (0, lV.b)(VV, GV.payload)
+     async function vi(ii) {
+       const ui = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Ii(ii)));
+       return (0, mi.g)(new Uint8Array(ui))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L21-L45` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/343.js#L27-L40) · [Before (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/343.js#L21-L45)

```diff
- 
-     function yV(VV) {
-       return null !== VV && "object" === typeof VV
-     }
-   },
-   43980: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => XV,
-       i: () => MV,
-       l: () => LV,
-       o: () => dV,
-       s: () => eV
-     });
-     var kV = FV(7861),
-       iV = FV(41782);
-     const lV = new Map,
- ... (9 more removed lines; see GitHub link above)
+     class Si {
+       constructor(ii, ui, Ui) {
+         this.firebaseSdk = ii, this.setHashedEmail = ui, this.clearHashedEmail = Ui, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(ii) {
+         const ui = ++this.latestUpdate,
+           Ui = (0, ei.j)(Ri.n, ii) ? await this.emailOf(ii) : null,
+           Wi = null === Ui ? null : await vi(Ui);
+         ui === this.latestUpdate && Wi !== this.sentHash && (this.sentHash = Wi, null === Wi ? this.clearHashedEmail() : this.setHashedEmail(Wi))
+       }
+       async emailOf(ii) {
+         var ui, Ui;
+         const ei = null !== (ui = await (null === (Ui = await this.firebaseSdk()) || void 0 === Ui ? void 0 : Ui.getCurrentUserEmail(ii))) && void 0 !== ui ? ui : null;
+         return null === ei && console.warn(`AD: The ${ii} login has no email to hash for Venatus`), ei
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L50-L1122` → after: `L45-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/chunks/js/343.js#L45-L60) · [Before (L50-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/chunks/js/343.js#L50-L1122)

```diff
-       return 0 !== yV
-     }
- 
-     function MV(VV) {
-       return fV.add(VV), () => {
-         fV.delete(VV)
-       }
-     }
- 
-     function LV(VV) {
-       return KV.add(VV), () => {
-         KV.delete(VV)
-       }
-     }
-     const jV = "A raw message listener threw";
- 
- ... (1057 more removed lines; see GitHub link above)
+       const ii = new Si((() => Wi.bloxdSdkManager.firebase()), (ii => {
+           window.__VM.push(((ui, Ui) => {
+             Ui.Instances.userIdentityManager.setUserHashedUserEmail(ii), console.log("AD: Gave Venatus the hashed email ID", ii)
+           }))
+         }), (() => {
+           window.__VM.push(((ii, ui) => {
+             ui.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         ui = ui => {
+           ii.onLogin(ui.type).catch((ii => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", ii)
+           }))
+         },
+         Ui = Gi.userContextManager.peekCurrentUserContext();
+       null !== Ui && ui(Ui), li.h.subscribe("userContextUpdated", ui)
```
