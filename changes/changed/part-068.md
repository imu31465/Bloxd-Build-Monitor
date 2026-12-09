# Changed — Bundle Modifications Report (Part 068 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `68 / 127` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (223 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 88. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2049-L2081` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L798) · [Before (L2049-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2049-L2081)

```diff
-           return this.markDirty(), this
-         }
-         push(ee) {
-           return ee.parent = this, this.proxyOf.nodes.push(ee), this
-         }
-         removeAll() {
-           for (let ee of this.proxyOf.nodes) ee.parent = void 0;
-           return this.proxyOf.nodes = [], this.markDirty(), this
-         }
-         removeChild(ee) {
-           let Qe;
-           ee = this.index(ee), this.proxyOf.nodes[ee].parent = void 0, this.proxyOf.nodes.splice(ee, 1);
-           for (let je in this.indexes) Qe = this.indexes[je], Qe >= ee && (this.indexes[je] = Qe - 1);
-           return this.markDirty(), this
-         }
-         replaceValues(ee, Qe, je) {
- ... (17 more removed lines; see GitHub link above)
+           return this._scene.forceWireframe
```

#### 89. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2083-L2095` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L800-L801) · [Before (L2083-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2083-L2095)

```diff
-         walkAtRules(ee, Qe) {
-           return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
-             if ("atrule" === je.type && ee.test(je.name)) return Qe(je, le)
-           })) : this.walk(((je, le) => {
-             if ("atrule" === je.type && je.name === ee) return Qe(je, le)
-           })) : (Qe = ee, this.walk(((ee, je) => {
-             if ("atrule" === ee.type) return Qe(ee, je)
-           })))
-         }
-         walkComments(ee) {
-           return this.walk(((Qe, je) => {
-             if ("comment" === Qe.type) return ee(Qe, je)
-           }))
+         set wireframe(pt) {
+           this.fillMode = pt ? tt.WireFrameFillMode : tt.TriangleFillMode
```

#### 90. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2097-L2177` → after: `L803-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L803-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L803-L807) · [Before (L2097-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2097-L2177)

```diff
-         walkDecls(ee, Qe) {
-           return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
-             if ("decl" === je.type && ee.test(je.prop)) return Qe(je, le)
-           })) : this.walk(((je, le) => {
-             if ("decl" === je.type && je.prop === ee) return Qe(je, le)
-           })) : (Qe = ee, this.walk(((ee, je) => {
-             if ("decl" === ee.type) return Qe(ee, je)
-           })))
-         }
-         walkRules(ee, Qe) {
-           return Qe ? ee instanceof RegExp ? this.walk(((je, le) => {
-             if ("rule" === je.type && ee.test(je.selector)) return Qe(je, le)
-           })) : this.walk(((je, le) => {
-             if ("rule" === je.type && je.selector === ee) return Qe(je, le)
-           })) : (Qe = ee, this.walk(((ee, je) => {
-             if ("rule" === ee.type) return Qe(ee, je)
- ... (65 more removed lines; see GitHub link above)
+         get pointsCloud() {
+           switch (this._fillMode) {
+             case tt.PointFillMode:
+             case tt.PointListDrawMode:
+               return !0
```

#### 91. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2179` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L809) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2179)

```diff
-           for (let je in Qe) this[je] = Qe[je]
+           return this._scene.forcePointsCloud
```

#### 92. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2181-L2186` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L811-L812) · [Before (L2181-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2181-L2186)

```diff
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
-           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
+         set pointsCloud(pt) {
+           this.fillMode = pt ? tt.PointFillMode : tt.TriangleFillMode
```

#### 93. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2188-L2198` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L814-L815) · [Before (L2188-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2188-L2198)

```diff
-       }
-       return xQ = ee, ee.default = ee, xQ
-     }
- 
-     function yj() {
-       if (uQ) return VQ;
-       uQ = 1;
-       let ee = Cj();
-       class Qe {
-         constructor(ee, Qe, je) {
-           this.processor = ee, this.messages = [], this.root = Qe, this.opts = je, this.css = void 0, this.map = void 0
+         get fillMode() {
+           return this._fillMode
```

#### 94. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2200-L2201` → after: `L817-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L817-L818) · [Before (L2200-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         set fillMode(pt) {
+           this._fillMode !== pt && (this._fillMode = pt, this.TAt(tt.MiscDirtyFlag))
```

#### 95. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2203-L2207` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L820-L821) · [Before (L2203-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2203-L2207)

```diff
-         warn(Qe) {
-           let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           je.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (je.plugin = this.lastPlugin.postcssPlugin);
-           let le = new ee(Qe, je);
-           return this.messages.push(le), le
+         get useLogarithmicDepth() {
+           return this._useLogarithmicDepth
```

#### 96. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2209-L2210` → after: `L823-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L823-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L823-L825) · [Before (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((ee => "warning" === ee.type))
+         set useLogarithmicDepth(tt) {
+           const pt = this.bJ().Vr().getCaps().fragmentDepthSupported;
+           tt && !pt && kt.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = tt && pt, this._markAllSubMeshesAsMiscDirty()
```

#### 97. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2212-L2213` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L827-L828) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         get isVertexOutputInvariant() {
+           return this._isVertexOutputInvariant
```

#### 98. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2215-L2225` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L830-L831) · [Before (L2215-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2215-L2225)

```diff
-       }
-       return VQ = Qe, Qe.default = Qe, VQ
-     }
- 
-     function Ij() {
-       if (Qj) return ej;
-       Qj = 1;
-       let ee = qj();
-       class Qe extends ee {
-         constructor(ee) {
-           super(ee), this.type = "atrule"
+         set isVertexOutputInvariant(tt) {
+           this._isVertexOutputInvariant !== tt && (this._isVertexOutputInvariant = tt, this._markAllSubMeshesAsMiscDirty())
```

#### 99. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2227-L2228` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L833-L834) · [Before (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2227-L2228)

```diff
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         _getDrawWrapper() {
+           return this._drawWrapper
```

#### 100. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2230-L2231` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L836-L837) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2230-L2231)

```diff
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         _setDrawWrapper(tt) {
+           this._drawWrapper = tt
```

#### 101. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2233-L2251` → after: `L839-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L839-L843) · [Before (L2233-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2233-L2251)

```diff
-       }
-       return ej = Qe, Qe.default = Qe, ee.registerAtRule(Qe), ej
-     }
- 
-     function Hj() {
-       if (lj) return jj;
-       lj = 1;
-       let ee, Qe, je = qj();
-       class le extends je {
-         constructor(ee) {
-           super(ee), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(ee, Qe, je) {
-           let le = super.normalize(ee);
-           if (Qe)
-             if ("prepend" === je) this.nodes.length > 1 ? Qe.raws.before = this.nodes[1].raws.before : delete Qe.raws.before;
- ... (3 more removed lines; see GitHub link above)
+         constructor(pt, ht, Rt) {
+           let Gt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           this.customShaderNameResolve = (0, Lt.l)(this, Ht), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Lt.l)(this, Vt, void 0), this.uniqueId = ((0, Lt.l)(this, ct) … [truncated]
+           const kt = ht || Ut.d.LastCreatedScene;
+           kt && (this._scene = kt, this._dirtyCallbacks = {}, this._forceGLSL = Gt, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2253-L2255` → after: `L845-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L845-L847) · [Before (L2253-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2253-L2255)

```diff
-         removeChild(ee, Qe) {
-           let je = this.index(ee);
-           return !Qe && 0 === je && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[je].raws.before), super.removeChild(ee)
+         _createUniformBuffer() {
+           const tt = this.bJ().Vr();
+           this._uniformBuffer?.dispose(), tt.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new et.e(tt, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new et.e(this._scene.Vr(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
```

#### 103. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2257-L2259` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L849-L850) · [Before (L2257-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2257-L2259)

```diff
-         toResult() {
-           let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new ee(new Qe, this, je).stringify()
+         toString(tt) {
+           return "Name: " + this.name
```

#### 104. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2261-L2284` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L852-L853) · [Before (L2261-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2261-L2284)

```diff
-       }
-       return le.registerLazyResult = Qe => {
-         ee = Qe
-       }, le.registerProcessor = ee => {
-         Qe = ee
-       }, jj = le, le.default = le, je.registerRoot(le), jj
-     }
- 
-     function sj() {
-       if (aj) return Mj;
-       aj = 1;
-       let ee = {
-         comma: Qe => ee.split(Qe, [","], !0),
-         space: Qe => ee.split(Qe, [" ", "\n", "\t"]),
-         split(ee, Qe, je) {
-           let le = [],
- ... (8 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Material"
```

#### 105. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2286-L2297` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L855-L856) · [Before (L2286-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2286-L2297)

```diff
-       };
-       return Mj = ee, ee.default = ee, Mj
-     }
- 
-     function bj() {
-       if (nj) return Rj;
-       nj = 1;
-       let ee = qj(),
-         Qe = sj();
-       class je extends ee {
-         constructor(ee) {
-           super(ee), this.type = "rule", this.nodes || (this.nodes = [])
+         get _isMaterial() {
+           return !0
```

#### 106. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2299-L2300` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L858-L859) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2299-L2300)

```diff
-         get selectors() {
-           return Qe.comma(this.selector)
+         get isFrozen() {
+           return this.checkReadyOnlyOnce
```

#### 107. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2302-L2305` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L861-L862) · [Before (L2302-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2302-L2305)

```diff
-         set selectors(ee) {
-           let Qe = this.selector ? this.selector.match(/,\s*/) : null,
-             je = Qe ? Qe[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = ee.join(je)
+         freeze() {
+           this.markDirty(), this.checkReadyOnlyOnce = !0
```

#### 108. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2307-L2457` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L864-L865) · [Before (L2307-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2307-L2457)

```diff
-       }
-       return Rj = je, je.default = je, ee.registerRule(je), Rj
-     }
- 
-     function dj() {
-       if (rj) return Yj;
-       rj = 1;
-       let ee = tj(),
-         Qe = function() {
-           if (DQ) return ZQ;
-           DQ = 1;
-           const ee = "'".charCodeAt(0),
-             Qe = '"'.charCodeAt(0),
-             je = "\\".charCodeAt(0),
-             le = "/".charCodeAt(0),
-             Me = "\n".charCodeAt(0),
- ... (135 more removed lines; see GitHub link above)
+         unfreeze() {
+           this.markDirty(), this.checkReadyOnlyOnce = !1
```

#### 109. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2459-L2512` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L867-L868) · [Before (L2459-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2459-L2512)

```diff
-         atrule(ee) {
-           let Qe, je, Me, ae = new le;
-           ae.name = ee[1].slice(1), "" === ae.name && this.unnamedAtrule(ae, ee), this.init(ae, ee[2]);
-           let Re = !1,
-             ne = !1,
-             Ye = [],
-             re = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (Qe = (ee = this.tokenizer.nextToken())[0], "(" === Qe || "[" === Qe ? re.push("(" === Qe ? ")" : "]") : "{" === Qe && re.length > 0 ? re.push("}") : Qe === re[re.length - 1] && re.pop(), 0 === re.length) {
-               if (";" === Qe) {
-                 ae.source.end = this.nG(ee[2]), ae.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === Qe) {
-                 ne = !0;
-                 break
- ... (38 more removed lines; see GitHub link above)
+         isReady(tt, pt) {
+           return !0
```

#### 110. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2514-L2522` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L870-L872) · [Before (L2514-L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2514-L2522)

```diff
-         comment(ee) {
-           let Qe = new je;
-           this.init(Qe, ee[2]), Qe.source.end = this.nG(ee[3] || ee[2]), Qe.source.end.offset++;
-           let le = ee[1].slice(2, -2);
-           if (/^\s*$/.test(le)) Qe.text = "", Qe.raws.left = le, Qe.raws.right = "";
-           else {
-             let ee = le.match(/^(\s*)([^]*\S)(\s*)$/);
-             Qe.text = ee[2], Qe.raws.left = ee[1], Qe.raws.right = ee[3]
-           }
+         isReadyForSubMesh(tt, pt, ht) {
+           const Lt = pt.materialDefines;
+           return !!Lt && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Lt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
```

#### 111. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2524-L2574` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L874-L875) · [Before (L2524-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2524-L2574)

```diff
-         createTokenizer() {
-           this.tokenizer = Qe(this.input)
-         }
-         decl(Qe, je) {
-           let le = new ee;
-           this.init(le, Qe[0][2]);
-           let Me, ae = Qe[Qe.length - 1];
-           for (";" === ae[0] && (this.semicolon = !0, Qe.pop()), le.source.end = this.nG(ae[3] || ae[2] || function(ee) {
-               for (let Qe = ee.length - 1; Qe >= 0; Qe--) {
-                 let je = ee[Qe],
-                   le = je[3] || je[2];
-                 if (le) return le
-               }
-             }(Qe)), le.source.end.offset++;
-             "word" !== Qe[0][0];) 1 === Qe.length && this.unknownWord(Qe), le.raws.before += Qe.shift()[1];
-           for (le.source.start = this.nG(Qe[0][2]), le.prop = ""; Qe.length;) {
- ... (35 more removed lines; see GitHub link above)
+         getEffect() {
+           return this._drawWrapper.effect
```

#### 112. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2576-L2581` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L877-L878) · [Before (L2576-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2576-L2581)

```diff
-         doubleColon(ee) {
-           throw this.input.error("Double colon", {
-             offset: ee[2]
-           }, {
-             offset: ee[2] + ee[1].length
-           })
+         bJ() {
+           return this._scene
```

#### 113. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2583-L2585` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L880-L881) · [Before (L2583-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2583-L2585)

```diff
-         emptyRule(ee) {
-           let Qe = new ae;
-           this.init(Qe, ee[2]), Qe.selector = "", Qe.raws.between = "", this.current = Qe
+         _getEffectiveOrientation(tt) {
+           return null !== this.sideOrientation ? this.sideOrientation : tt.sideOrientation
```

#### 114. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2587-L2588` → after: `L883-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L883-L884) · [Before (L2587-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2587-L2588)

```diff
-         end(ee) {
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.nG(ee … [truncated]
+         get transparencyMode() {
+           return this._transparencyMode
```

#### 115. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2590-L2591` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L886-L887) · [Before (L2590-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2590-L2591)

```diff
-         endFile() {
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.nG(this.tokenizer.positio … [truncated]
+         set transparencyMode(tt) {
+           this._transparencyMode = tt
```

#### 116. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2593-L2597` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L889-L890) · [Before (L2593-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2593-L2597)

```diff
-         freeSemicolon(ee) {
-           if (this.spaces += ee[1], this.current.nodes) {
-             let ee = this.current.nodes[this.current.nodes.length - 1];
-             ee && "rule" === ee.type && !ee.raws.ownSemicolon && (ee.raws.ownSemicolon = this.spaces, this.spaces = "")
-           }
+         get _hasTransparencyMode() {
+           return null != this._transparencyMode
```

#### 117. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2599-L2605` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L892-L893) · [Before (L2599-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2599-L2605)

```diff
-         nG(ee) {
-           let Qe = this.input.fromOffset(ee);
-           return {
-             column: Qe.col,
-             line: Qe.line,
-             offset: ee
-           }
+         get _transparencyModeIsBlend() {
+           return this._transparencyMode === tt.MATERIAL_ALPHABLEND || this._transparencyMode === tt.MATERIAL_ALPHATESTANDBLEND
```

#### 118. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2607-L2669` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L895-L896) · [Before (L2607-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2607-L2669)

```diff
-         init(ee, Qe) {
-           this.current.push(ee), ee.source = {
-             input: this.input,
-             start: this.nG(Qe)
-           }, ee.raws.before = this.spaces, this.spaces = "", "comment" !== ee.type && (this.semicolon = !1)
-         }
-         other(ee) {
-           let Qe = !1,
-             je = null,
-             le = !1,
-             Me = null,
-             ae = [],
-             Re = ee[1].startsWith("--"),
-             ne = [],
-             Ye = ee;
-           for (; Ye;) {
- ... (47 more removed lines; see GitHub link above)
+         get _transparencyModeIsTest() {
+           return this._transparencyMode === tt.MATERIAL_ALPHATEST || this._transparencyMode === tt.MATERIAL_ALPHATESTANDBLEND
```

#### 119. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2671-L2684` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L898-L899) · [Before (L2671-L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2671-L2684)

```diff
-         precheckMissedSemicolon() {}
-         raw(ee, Qe, je, le) {
-           let Me, ae, ne, Ye, re = je.length,
-             oe = "",
-             Ke = !0;
-           for (let ie = 0; ie < re; ie += 1) Me = je[ie], ae = Me[0], "space" !== ae || ie !== re - 1 || le ? "comment" === ae ? (Ye = je[ie - 1] ? je[ie - 1][0] : "empty", ne = je[ie + 1] ? je[ie + 1][0] : "empty", Re[Ye] || Re[ne] || "," === oe.slice(-1) ? Ke = !1 : oe += Me[1] … [truncated]
-           if (!Ke) {
-             let le = je.reduce(((ee, Qe) => ee + Qe[1]), "");
-             ee.raws[Qe] = {
-               raw: le,
-               value: oe
-             }
-           }
-           ee[Qe] = oe
+         get _disableAlphaBlending() {
+           return this._transparencyMode === tt.MATERIAL_OPAQUE || this._transparencyMode === tt.MATERIAL_ALPHATEST
```

#### 120. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2686-L2689` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L901-L902) · [Before (L2686-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2686-L2689)

```diff
-         rule(ee) {
-           ee.pop();
-           let Qe = new ae;
-           this.init(Qe, ee[0][2]), Qe.raws.between = this.spacesAndCommentsFromEnd(ee), this.raw(Qe, "selector", ee), this.current = Qe
+         needAlphaBlending() {
+           return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
```

#### 121. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2691-L2694` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L904-L905) · [Before (L2691-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(ee) {
-           let Qe, je = "";
-           for (; ee.length && (Qe = ee[ee.length - 1][0], "space" === Qe || "comment" === Qe);) je = ee.pop()[1] + je;
-           return je
+         needAlphaBlendingForMesh(tt) {
+           return this._hasTransparencyMode ? this._transparencyModeIsBlend : tt.visibility < 1 || !this._disableAlphaBlending && (tt.hasVertexAlpha || this.needAlphaBlending())
```

#### 122. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2696-L2699` → after: `L907-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L907-L908) · [Before (L2696-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2696-L2699)

```diff
-         spacesAndCommentsFromStart(ee) {
-           let Qe, je = "";
-           for (; ee.length && (Qe = ee[0][0], "space" === Qe || "comment" === Qe);) je += ee.shift()[1];
-           return je
+         needAlphaTesting() {
+           return !!this._hasTransparencyMode && this._transparencyModeIsTest
```

#### 123. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2701-L2704` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L910-L911) · [Before (L2701-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2701-L2704)

```diff
-         spacesFromEnd(ee) {
-           let Qe, je = "";
-           for (; ee.length && (Qe = ee[ee.length - 1][0], "space" === Qe);) je = ee.pop()[1] + je;
-           return je
+         needAlphaTestingForMesh(tt) {
+           return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(tt) && this.needAlphaTesting()
```

#### 124. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2706-L2709` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L913-L914) · [Before (L2706-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2706-L2709)

```diff
-         stringFrom(ee, Qe) {
-           let je = "";
-           for (let le = Qe; le < ee.length; le++) je += ee[le][1];
-           return ee.splice(Qe, ee.length - Qe), je
+         getAlphaTestTexture() {
+           return null
```

#### 125. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2711-L2713` → after: `L916-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L916-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L916-L924) · [Before (L2711-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2711-L2713)

```diff
-         unclosedBlock() {
-           let ee = this.current.source.start;
-           throw this.input.error("Unclosed block", ee.line, ee.column)
+         markDirty() {
+           let pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           const ht = this.bJ().meshes;
+           for (const tt of ht)
+             if (tt.FX)
+               for (const ht of tt.FX)
+                 if (ht.Jr() === this)
+                   for (const tt of ht._drawWrappers) tt && this._materialContext === tt.materialContext && (tt._wasPreviouslyReady = !1, tt._wasPreviouslyUsingInstances = null, tt._forceRebindOnNextCall = pt);
+           pt && this.TAt(tt.AllDirtyFlag)
```

#### 126. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2715-L2720` → after: `L926-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L926-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L926-L931) · [Before (L2715-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2715-L2720)

```diff
-         unclosedBracket(ee) {
-           throw this.input.error("Unclosed bracket", {
-             offset: ee[2]
-           }, {
-             offset: ee[2] + 1
-           })
+         _preBind(pt) {
+           let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const Lt = this._scene.Vr(),
+             Rt = (null == ht ? this.sideOrientation : ht) === tt.ClockWiseSideOrientation,
+             At = pt || this._getDrawWrapper();
+           return (0, Kt.b)(At) && At.materialContext && (At.materialContext.useVertexPulling = this.useVertexPulling), Lt.enableEffect(At), Lt.setState(this.backFaceCulling, this.zOffset, !1, Rt, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2722-L2727` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L933-L936) · [Before (L2722-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2722-L2727)

```diff
-         unexpectedClose(ee) {
-           throw this.input.error("Unexpected }", {
-             offset: ee[2]
-           }, {
-             offset: ee[2] + 1
-           })
+         bind(tt, pt) {}
+         buildUniformLayout() {
+           const tt = this._uniformBuffer;
+           this._eventInfo.ubo = tt, this._callbackPluginEventGeneric(8, this._eventInfo), tt.create(), this._uniformBufferLayoutBuilt = !0
```

#### 128. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2729-L2734` → after: `L938-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L938-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L938-L940) · [Before (L2729-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2729-L2734)

```diff
-         unknownWord(ee) {
-           throw this.input.error("Unknown word", {
-             offset: ee[0][2]
-           }, {
-             offset: ee[0][2] + ee[0][1].length
-           })
+         bindForSubMesh(tt, pt, ht) {
+           const Lt = ht._drawWrapper;
+           this._eventInfo.subMesh = ht, this._callbackPluginEventBindForSubMesh(this._eventInfo), Lt._forceRebindOnNextCall = !1
```

#### 129. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2736-L2741` → after: `L942-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L942-L944) · [Before (L2736-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2736-L2741)

```diff
-         unnamedAtrule(ee, Qe) {
-           throw this.input.error("At-rule without name", {
-             offset: Qe[2]
-           }, {
-             offset: Qe[2] + Qe[1].length
-           })
+         bindOnlyWorldMatrix(tt) {}
+         bindView(tt) {
+           this._useUBO ? this._needToBindSceneUbo = !0 : tt.setMatrix("view", this.bJ().getViewMatrix())
```

#### 130. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2743-L2759` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L946-L947) · [Before (L2743-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2743-L2759)

```diff
-       }
-     }
- 
-     function kj() {
-       if (Kj) return oj;
-       Kj = 1;
-       let ee = qj(),
-         Qe = dj(),
-         je = Lj();
- 
-       function le(ee, le) {
-         let Me = new je(ee, le),
-           ae = new Qe(Me);
-         try {
-           ae.parse()
-         } catch (Re) {
- ... (1 more removed lines; see GitHub link above)
+         bindViewProjection(tt) {
+           this._useUBO ? this._needToBindSceneUbo = !0 : (tt.setMatrix("viewProjection", this.bJ().getTransformMatrix()), tt.setMatrix("projection", this.bJ().getProjectionMatrix()), tt.setMatrix("inverseProjection", this.bJ().getInverseProjectionMatrix()))
```

#### 131. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2761-L2823` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L949-L950) · [Before (L2761-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2761-L2823)

```diff
-         return ae.root
-       }
-       return oj = le, le.default = le, ee.registerParse(le), oj
-     }
- 
-     function Oj() {
-       if (Aj) return ij;
-       Aj = 1;
-       let {
-         isClean: ee,
-         my: Qe
-       } = hj(), je = Tj(), le = Fj(), Me = qj(), ae = Jj(), Re = (Wj(), yj()), ne = kj(), Ye = Hj();
-       const re = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (47 more removed lines; see GitHub link above)
+         bindEyePosition(tt, pt) {
+           this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(tt, pt)
```

#### 132. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2825-L2871` → after: `L952-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L952-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L952-L956) · [Before (L2825-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2825-L2871)

```diff
-       }
- 
-       function fe(Qe) {
-         return Qe[ee] = !1, Qe.nodes && Qe.nodes.forEach((ee => fe(ee))), Qe
-       }
-       let Ne = {};
-       class Pe {
-         constructor(ee, je, le) {
-           let ae;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof je || null === je || "root" !== je.type && "document" !== je.type)
-             if (je instanceof Pe || je instanceof Re) ae = fe(je.root), je.map && ("undefined" === typeof le.map && (le.map = {}), le.map.inline || (le.map.inline = !1), le.map.prev = je.map);
-             else {
-               let ee = ne;
-               le.syntax && (ee = le.syntax.parse), le.parser && (ee = le.parser), ee.parse && (ee = ee.parse);
-               try {
-                 ae = ee(je, le)
- ... (31 more removed lines; see GitHub link above)
+         _afterBind(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && pt && (this._needToBindSceneUbo = !1, (0, ft.v)(pt, this.bJ().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = tt ? tt.visibility : 1, this._onBindObservable && … [truncated]
+             const tt = this._scene.Vr();
+             this._cachedDepthWriteState = tt.getDepthWrite(), tt.setDepthWrite(!1)
```

#### 133. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2873-L2900` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L958-L960) · [Before (L2873-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2873-L2900)

```diff
-           return ee
-         }
-         prepareVisitors() {
-           this.listeners = {};
-           let ee = (ee, Qe, je) => {
-             this.listeners[Qe] || (this.listeners[Qe] = []), this.listeners[Qe].push([ee, je])
-           };
-           for (let Qe of this.plugins)
-             if ("object" === typeof Qe)
-               for (let je in Qe) {
-                 if (!oe[je] && /^[A-Z]/.test(je)) throw new Error(`Unknown event ${je} in ${Qe.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!Ke[je])
-                   if ("object" === typeof Qe[je])
-                     for (let le in Qe[je]) ee(Qe, "*" === le ? je : je + "-" + le.toLowerCase(), Qe[je][le]);
-                   else "function" === typeof Qe[je] && ee(Qe, je, Qe[je])
-               }
- ... (12 more removed lines; see GitHub link above)
+           if (this.disableColorWrite) {
+             const tt = this._scene.Vr();
+             this._cachedColorWriteState = tt.getColorWrite(), tt.setColorWrite(!1)
```

#### 134. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2902-L2928` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L962-L964) · [Before (L2902-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2902-L2928)

```diff
-           if (this.prepareVisitors(), this.hasListener) {
-             let Qe = this.result.root;
-             for (; !Qe[ee];) {
-               Qe[ee] = !0;
-               let le = [we(Qe)];
-               for (; le.length > 0;) {
-                 let ee = this.visitTick(le);
-                 if (ie(ee)) try {
-                   await ee
-                 } catch (je) {
-                   let ee = le[le.length - 1].node;
-                   throw this.handleError(je, ee)
-                 }
-               }
-             }
-             if (this.listeners.OnceExit)
- ... (11 more removed lines; see GitHub link above)
+           if (0 !== this.depthFunction) {
+             const tt = this._scene.Vr();
+             this._cachedDepthFunctionState = tt.getDepthFunction() || 0, tt.setDepthFunction(this.depthFunction)
```

#### 135. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2932-L2944` → after: `L967-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L967-L969) · [Before (L2932-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2932-L2944)

```diff
-         runOnRoot(ee) {
-           this.result.lastPlugin = ee;
-           try {
-             if ("object" === typeof ee && ee.Once) {
-               if ("document" === this.result.root.type) {
-                 let Qe = this.result.root.nodes.map((Qe => ee.Once(Qe, this.helpers)));
-                 return ie(Qe[0]) ? Promise.all(Qe) : Qe
-               }
-               return ee.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof ee) return ee(this.result.root, this.result)
-           } catch (Qe) {
-             throw this.handleError(Qe)
+         unbind() {
+           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
+             this._scene.Vr().setDepthFunction(this._cachedDepthFunctionState)
```

#### 136. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2946-L2962` → after: `L971-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L971-L972) · [Before (L2946-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2946-L2962)

```diff
-         }
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let ee = this.result.opts,
-             Qe = le;
-           ee.syntax && (Qe = ee.syntax.stringify), ee.stringifier && (Qe = ee.stringifier), Qe.stringify && (Qe = Qe.stringify);
-           let Me = new je(Qe, this.result.root, this.result.opts).generate();
-           return this.result.css = Me[0], this.result.map = Me[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let ee of this.plugins) {
- ... (1 more removed lines; see GitHub link above)
+           if (this.disableDepthWrite) {
+             this._scene.Vr().setDepthWrite(this._cachedDepthWriteState)
```

#### 137. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2964-L2970` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L974-L975) · [Before (L2964-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2964-L2970)

```diff
-           if (this.prepareVisitors(), this.hasListener) {
-             let Qe = this.result.root;
-             for (; !Qe[ee];) Qe[ee] = !0, this.walkSync(Qe);
-             if (this.listeners.OnceExit)
-               if ("document" === Qe.type)
-                 for (let ee of Qe.nodes) this.visitSync(this.listeners.OnceExit, ee);
-               else this.visitSync(this.listeners.OnceExit, Qe)
+           if (this.disableColorWrite) {
+             this._scene.Vr().setColorWrite(this._cachedColorWriteState)
```

#### 138. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2972-L2987` → after: `L977-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L977-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L977-L995) · [Before (L2972-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2972-L2987)

```diff
-           return this.result
-         }
-         then(ee, Qe) {
-           return this.async().then(ee, Qe)
-         }
-         toString() {
-           return this.css
-         }
-         visitSync(ee, Qe) {
-           for (let [le, Me] of ee) {
-             let ee;
-             this.result.lastPlugin = le;
-             try {
-               ee = Me(Qe, this.helpers)
-             } catch (je) {
-               throw this.handleError(je, Qe.proxyOf)
+         }
+         getAnimatables() {
+           return this._eventInfo.animatables = [], this._callbackPluginEventGeneric(256, this._eventInfo), this._eventInfo.animatables
+         }
+         getActiveTextures() {
+           return this._eventInfo.activeTextures = [], this._callbackPluginEventGeneric(512, this._eventInfo), this._eventInfo.activeTextures
+         }
+         hasTexture(tt) {
+           return this._eventInfo.hasTexture = !1, this._eventInfo.texture = tt, this._callbackPluginEventGeneric(1024, this._eventInfo), this._eventInfo.hasTexture
+         }
+         clone(tt) {
+           return null
+         }
+         _clonePlugins(pt, ht) {
+           const Lt = {};
+           if (this._serializePlugins(Lt), tt._ParsePlugins(Lt, pt, this._scene, ht), this.pluginManager)
+ ... (3 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2993-L3006` → after: `L998-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L998-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L998-L1003) · [Before (L2993-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L2993-L3006)

```diff
-         visitTick(Qe) {
-           let je = Qe[Qe.length - 1],
-             {
-               node: le,
-               visitors: Me
-             } = je;
-           if ("root" !== le.type && "document" !== le.type && !le.parent) return void Qe.pop();
-           if (Me.length > 0 && je.visitorIndex < Me.length) {
-             let [ee, Qe] = Me[je.visitorIndex];
-             je.visitorIndex += 1, je.visitorIndex === Me.length && (je.visitors = [], je.visitorIndex = 0), this.result.lastPlugin = ee;
-             try {
-               return Qe(le.toProxy(), this.helpers)
-             } catch (Re) {
-               throw this.handleError(Re, le)
+         getBindedMeshes() {
+           if (this.meshMap) {
+             const tt = [];
+             for (const pt in this.meshMap) {
+               const ht = this.meshMap[pt];
+               ht && tt.push(ht)
```

#### 140. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3009-L3033` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1007) · [Before (L3009-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3009-L3033)

```diff
-           if (0 !== je.iterator) {
-             let Me, ae = je.iterator;
-             for (; Me = le.nodes[le.indexes[ae]];)
-               if (le.indexes[ae] += 1, !Me[ee]) return Me[ee] = !0, void Qe.push(we(Me));
-             je.iterator = 0, delete le.indexes[ae]
-           }
-           let ae = je.events;
-           for (; je.eventIndex < ae.length;) {
-             let Qe = ae[je.eventIndex];
-             if (je.eventIndex += 1, 0 === Qe) return void(le.nodes && le.nodes.length && (le[ee] = !0, je.iterator = le.getIterator()));
-             if (this.listeners[Qe]) return void(je.visitors = this.listeners[Qe])
-           }
-           Qe.pop()
-         }
-         walkSync(Qe) {
-           Qe[ee] = !0;
- ... (9 more removed lines; see GitHub link above)
+           return this._scene.meshes.filter((tt => tt.material === this))
```

#### 141. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3035-L3036` → after: `L1009-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1009-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1009-L1032) · [Before (L3035-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3035-L3036)

```diff
-         warnings() {
-           return this.sync().warnings()
+         forceCompilation(tt, pt, ht, Lt) {
+           const Rt = {
+               clipPlane: !1,
+               useInstances: !1,
+               ...ht
+             },
+             At = this.bJ(),
+             bt = this.allowShaderHotSwapping;
+           this.allowShaderHotSwapping = !1;
+           const Ut = () => {
+             if (!this._scene || !this._scene.Vr()) return;
+             const ht = At.clipPlane;
+             if (Rt.clipPlane && (At.clipPlane = new mt.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
+               let ht = !0,
+                 At = null;
+               if (tt.FX) {
+ ... (8 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3038-L3039` → after: `L1034-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1034-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1034-L1041) · [Before (L3038-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3038-L3039)

```diff
-         get content() {
-           return this.stringify().content
+         async forceCompilationAsync(tt, pt) {
+           return await new Promise(((ht, Lt) => {
+             this.forceCompilation(tt, (() => {
+               ht()
+             }), pt, (tt => {
+               Lt(tt)
+             }))
+           }))
```

#### 143. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3041-L3042` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1043-L1044) · [Before (L3041-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3041-L3042)

```diff
-         get css() {
-           return this.stringify().css
+         TAt(pt) {
+           this.bJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (tt._DirtyCallbackArray.length = 0, pt & tt.ImageProcessingDirtyFlag && tt._DirtyCallbackArray.push(tt._ImageProcessingDirtyCallBack), pt & tt.TextureDirtyFlag && tt._DirtyCallbackArray.push(tt._Textu … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3044-L3045` → after: `L1046-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1046-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1046-L1050) · [Before (L3044-L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3044-L3045)

```diff
-         get map() {
-           return this.stringify().map
+         resetDrawCache() {
+           const tt = this.bJ().meshes;
+           for (const pt of tt)
+             if (pt.FX)
+               for (const tt of pt.FX) tt.Jr() === this && tt.resetDrawCache()
```

#### 145. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3047-L3048` → after: `L1052-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1052-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1052-L1061) · [Before (L3047-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3047-L3048)

```diff
-         get messages() {
-           return this.sync().messages
+         _markAllSubMeshesAsDirty(tt) {
+           const pt = this.bJ();
+           if (pt.blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const ht = pt.meshes;
+           for (const Lt of ht)
+             if (Lt.FX)
+               for (const ht of Lt.FX) {
+                 if ((ht.Jr() || (pt._hasDefaultMaterial ? pt.defaultMaterial : null)) === this)
+                   for (const pt of ht._drawWrappers) pt && pt.defines && pt.defines.markAllAsDirty && this._materialContext === pt.materialContext && tt(pt.defines)
+               }
```

#### 146. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3050-L3051` → after: `L1063-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1063-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1063-L1066) · [Before (L3050-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3050-L3051)

```diff
-         get opts() {
-           return this.result.opts
+         _markScenePrePassDirty() {
+           if (this.bJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const tt = this.bJ().enablePrePassRenderer();
+           tt && tt.TAt()
```

#### 147. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3053-L3054` → after: `L1068-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1068-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1068-L1069) · [Before (L3053-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3053-L3054)

```diff
-         get processor() {
-           return this.result.processor
+         _markAllSubMeshesAsAllDirty() {
+           this._markAllSubMeshesAsDirty(tt._AllDirtyCallBack)
```

#### 148. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3056-L3057` → after: `L1071-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1071-L1072) · [Before (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3056-L3057)

```diff
-         get root() {
-           return this.sync().root
+         _markAllSubMeshesAsImageProcessingDirty() {
+           this._markAllSubMeshesAsDirty(tt._ImageProcessingDirtyCallBack)
```

#### 149. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3059-L3060` → after: `L1074-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1074-L1075) · [Before (L3059-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3059-L3060)

```diff
-         get[Symbol.toStringTag]() {
-           return "LazyResult"
+         _markAllSubMeshesAsTexturesDirty() {
+           this._markAllSubMeshesAsDirty(tt._TextureDirtyCallBack)
```

#### 150. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3062-L3092` → after: `L1077-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1077-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1077-L1279) · [Before (L3062-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3062-L3092)

```diff
-       }
-       return Pe.registerPostcss = ee => {
-         Ne = ee
-       }, ij = Pe, Pe.default = Pe, Ye.registerLazyResult(Pe), ae.registerLazyResult(Pe), ij
-     }
- 
-     function Xj() {
-       if (Pj) return Nj;
-       Pj = 1;
-       let ee = function() {
-           if (fj) return wj;
-           fj = 1;
-           let ee = Tj(),
-             Qe = Fj(),
-             je = (Wj(), kj());
-           const le = yj();
- ... (15 more removed lines; see GitHub link above)
+         _markAllSubMeshesAsFresnelDirty() {
+           this._markAllSubMeshesAsDirty(tt._FresnelDirtyCallBack)
+         }
+         _markAllSubMeshesAsFresnelAndMiscDirty() {
+           this._markAllSubMeshesAsDirty(tt._FresnelAndMiscDirtyCallBack)
+         }
+         _markAllSubMeshesAsLightsDirty() {
+           this._markAllSubMeshesAsDirty(tt._LightsDirtyCallBack)
+         }
+         _markAllSubMeshesAsAttributesDirty() {
+           this._markAllSubMeshesAsDirty(tt._AttributeDirtyCallBack)
+         }
+         _markAllSubMeshesAsMiscDirty() {
+           this._markAllSubMeshesAsDirty(tt._MiscDirtyCallBack)
+         }
+         _markAllSubMeshesAsPrePassDirty() {
+ ... (187 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3094-L3099` → after: `L1281-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1281-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1281-L1292) · [Before (L3094-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3094-L3099)

```diff
-             async () {
-               return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
-             } catch (ee) {
-               return this.async().catch(ee)
-             } finally(ee) {
-               return this.async().then(ee, ee)
+           },
+           metadata: At
+         }, hp, Lp), (0, Lt.h)(null, null, It, {
+           kind: "field",
+           name: "checkReadyOnlyOnce",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "checkReadyOnlyOnce" in tt,
+             get: tt => tt.checkReadyOnlyOnce,
+             set: (tt, pt) => {
+               tt.checkReadyOnlyOnce = pt
```

#### 152. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3101-L3103` → after: `L1294-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1294-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1294-L1305) · [Before (L3101-L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3101-L3103)

```diff
-             sync() {
-               if (this.error) throw this.error;
-               return this.result
+           },
+           metadata: At
+         }, Rp, Ap), (0, Lt.h)(null, null, Qt, {
+           kind: "field",
+           name: "state",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "state" in tt,
+             get: tt => tt.state,
+             set: (tt, pt) => {
+               tt.state = pt
```

#### 153. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3105-L3106` → after: `L1307-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1307-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1307-L1318) · [Before (L3105-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3105-L3106)

```diff
-             then(ee, Qe) {
-               return this.async().then(ee, Qe)
+           },
+           metadata: At
+         }, bp, Up), (0, Lt.h)(null, null, Yt, {
+           kind: "field",
+           name: "_alpha",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "_alpha" in tt,
+             get: tt => tt._alpha,
+             set: (tt, pt) => {
+               tt._alpha = pt
```

#### 154. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3108-L3109` → after: `L1320-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1320-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1320-L1331) · [Before (L3108-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3108-L3109)

```diff
-             toString() {
-               return this._css
+           },
+           metadata: At
+         }, Gp, ep), (0, Lt.h)(null, null, Bt, {
+           kind: "field",
+           name: "_backFaceCulling",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "_backFaceCulling" in tt,
+             get: tt => tt._backFaceCulling,
+             set: (tt, pt) => {
+               tt._backFaceCulling = pt
```

#### 155. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3111-L3112` → after: `L1333-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1333-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1333-L1344) · [Before (L3111-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3111-L3112)

```diff
-             warnings() {
-               return []
+           },
+           metadata: At
+         }, kp, mp), (0, Lt.h)(null, null, Dt, {
+           kind: "field",
+           name: "_textureRepetitionMode",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "_textureRepetitionMode" in tt,
+             get: tt => tt._textureRepetitionMode,
+             set: (tt, pt) => {
+               tt._textureRepetitionMode = pt
```

#### 156. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3114-L3115` → after: `L1346-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1346-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1346-L1357) · [Before (L3114-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3114-L3115)

```diff
-             get content() {
-               return this.result.css
+           },
+           metadata: At
+         }, Tp, Op), (0, Lt.h)(null, null, Mt, {
+           kind: "field",
+           name: "textureRepetitionHexTilingParams",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "textureRepetitionHexTilingParams" in tt,
+             get: tt => tt.textureRepetitionHexTilingParams,
+             set: (tt, pt) => {
+               tt.textureRepetitionHexTilingParams = pt
```

#### 157. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3117-L3118` → after: `L1359-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1359-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1359-L1370) · [Before (L3117-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3117-L3118)

```diff
-             get css() {
-               return this.result.css
+           },
+           metadata: At
+         }, rp, fp), (0, Lt.h)(null, null, Ct, {
+           kind: "field",
+           name: "_cullBackFaces",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "_cullBackFaces" in tt,
+             get: tt => tt._cullBackFaces,
+             set: (tt, pt) => {
+               tt._cullBackFaces = pt
```

#### 158. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3120-L3121` → after: `L1372-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1372-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1372-L1383) · [Before (L3120-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3120-L3121)

```diff
-             get map() {
-               return this.result.map
+           },
+           metadata: At
+         }, Kp, ip), (0, Lt.h)(null, null, jt, {
+           kind: "field",
+           name: "sideOrientation",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "sideOrientation" in tt,
+             get: tt => tt.sideOrientation,
+             set: (tt, pt) => {
+               tt.sideOrientation = pt
```

#### 159. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3123-L3124` → after: `L1385-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1385-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1385-L1396) · [Before (L3123-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3123-L3124)

```diff
-             get messages() {
-               return []
+           },
+           metadata: At
+         }, qp, op), (0, Lt.h)(null, null, lt, {
+           kind: "field",
+           name: "_alphaMode",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "_alphaMode" in tt,
+             get: tt => tt._alphaMode,
+             set: (tt, pt) => {
+               tt._alphaMode = pt
```

#### 160. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3126-L3127` → after: `L1398-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1398-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1398-L1409) · [Before (L3126-L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3126-L3127)

```diff
-             get opts() {
-               return this.result.opts
+           },
+           metadata: At
+         }, Ip, Qp), (0, Lt.h)(null, null, Xt, {
+           kind: "field",
+           name: "_needDepthPrePass",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "_needDepthPrePass" in tt,
+             get: tt => tt._needDepthPrePass,
+             set: (tt, pt) => {
+               tt._needDepthPrePass = pt
```

#### 161. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3129-L3130` → after: `L1411-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1411-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1411-L1422) · [Before (L3129-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3129-L3130)

```diff
-             get processor() {
-               return this.result.processor
+           },
+           metadata: At
+         }, Yp, Bp), (0, Lt.h)(null, null, st, {
+           kind: "field",
+           name: "disableDepthWrite",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "disableDepthWrite" in tt,
+             get: tt => tt.disableDepthWrite,
+             set: (tt, pt) => {
+               tt.disableDepthWrite = pt
```

#### 162. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3132-L3141` → after: `L1424-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1424-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1424-L1435) · [Before (L3132-L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3132-L3141)

```diff
-             get root() {
-               if (this._root) return this._root;
-               let ee, Qe = je;
-               try {
-                 ee = Qe(this._css, this._opts)
-               } catch (le) {
-                 this.error = le
-               }
-               if (this.error) throw this.error;
-               return this._root = ee, ee
+           },
+           metadata: At
+         }, Dp, Mp), (0, Lt.h)(null, null, dt, {
+           kind: "field",
+           name: "disableColorWrite",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "disableColorWrite" in tt,
+             get: tt => tt.disableColorWrite,
+             set: (tt, pt) => {
+               tt.disableColorWrite = pt
```

#### 163. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3143-L3144` → after: `L1437-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1437-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1437-L1448) · [Before (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3143-L3144)

```diff
-             get[Symbol.toStringTag]() {
-               return "NoWorkResult"
+           },
+           metadata: At
+         }, Cp, jp), (0, Lt.h)(null, null, Wt, {
+           kind: "field",
+           name: "forceDepthWrite",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "forceDepthWrite" in tt,
+             get: tt => tt.forceDepthWrite,
+             set: (tt, pt) => {
+               tt.forceDepthWrite = pt
```

#### 164. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3146-L3215` → after: `L1450-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1450-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1450-L1461) · [Before (L3146-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3146-L3215)

```diff
-           }
-           return wj = Me, Me.default = Me, wj
-         }(),
-         Qe = Oj(),
-         je = Jj(),
-         le = Hj();
-       class Me {
-         constructor() {
-           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           this.version = "8.4.38", this.plugins = this.normalize(ee)
-         }
-         normalize(ee) {
-           let Qe = [];
-           for (let je of ee)
-             if (!0 === je.postcss ? je = je() : je.postcss && (je = je.postcss), "object" === typeof je && Array.isArray(je.plugins)) Qe = Qe.concat(je.plugins);
-             else if ("object" === typeof je && je.postcssPlugin) Qe.push(je);
- ... (54 more removed lines; see GitHub link above)
+           },
+           metadata: At
+         }, lp, Xp), (0, Lt.h)(null, null, ut, {
+           kind: "field",
+           name: "depthFunction",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "depthFunction" in tt,
+             get: tt => tt.depthFunction,
+             set: (tt, pt) => {
+               tt.depthFunction = pt
```

#### 165. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3217-L3222` → after: `L1463-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1463-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1463-L1474) · [Before (L3217-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3217-L3222)

```diff
-             if (Ke.nodes && (Ke.nodes = Ye.nodes.map((ee => ne(ee, re)))), Ke.source) {
-               let {
-                 inputId: ee,
-                 ...Qe
-               } = Ke.source;
-               Ke.source = Qe, null != ee && (Ke.source.input = re[ee])
+           },
+           metadata: At
+         }, sp, dp), (0, Lt.h)(null, null, Pt, {
+           kind: "field",
+           name: "separateCullingPass",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "separateCullingPass" in tt,
+             get: tt => tt.separateCullingPass,
+             set: (tt, pt) => {
+               tt.separateCullingPass = pt
```

#### 166. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3224-L3247` → after: `L1476-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1476-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1476-L1713) · [Before (L3224-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3224-L3247)

```diff
-             if ("root" === Ke.type) return new ae(Ke);
-             if ("decl" === Ke.type) return new ee(Ke);
-             if ("rule" === Ke.type) return new Re(Ke);
-             if ("comment" === Ke.type) return new je(Ke);
-             if ("atrule" === Ke.type) return new le(Ke);
-             throw new Error("Unknown node type: " + Ye.type)
-           }
-           return mj = ne, ne.default = ne, mj
-         }(),
-         ne = Jj(),
-         Ye = Cj(),
-         re = Uj(),
-         oe = Ij(),
-         Ke = yj(),
-         ie = Lj(),
-         Ae = kj(),
- ... (8 more removed lines; see GitHub link above)
+           },
+           metadata: At
+         }, Wp, Pp), (0, Lt.h)(null, null, gt, {
+           kind: "field",
+           name: "_fogEnabled",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "_fogEnabled" in tt,
+             get: tt => tt._fogEnabled,
+             set: (tt, pt) => {
+               tt._fogEnabled = pt
+             }
+           },
+           metadata: At
+         }, gp, Fp), (0, Lt.h)(null, null, Ft, {
+ ... (222 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3333-L3335` → after: `L1756-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1756-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1756-L1759) · [Before (L3333-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3333-L3335)

```diff
-     function uj() {
-       return {
-         stylesWithHoverClass: new Map
+     function Gt(tt, pt, ht) {
+       if (!tt || tt.LOGARITHMICDEPTH || tt.indexOf && tt.indexOf("LOGARITHMICDEPTH") >= 0) {
+         const tt = ht.activeCamera;
+         1 === tt.mode && Lt.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), pt.setFloat("logarithmicDepthConstant", 2 / (Math.log(tt.maxZ + 1) / Math.LN2))
```

#### 168. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3338-L3339` → after: `L1762-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1762-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1762-L1774) · [Before (L3338-L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3338-L3339)

```diff
-     const Zj = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       Dj = new WeakSet;
+     const et = {
+         r: 0,
+         g: 0,
+         b: 0
+       },
+       kt = {
+         NUM_MORPH_INFLUENCERS: 0,
+         NORMAL: !1,
+         TANGENT: !1,
+         UV: !1,
+         UV2: !1,
+         COLOR: !1
+       };
```

#### 169. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3341-L3349` → after: `L1776-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1776-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1776-L1778) · [Before (L3341-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3341-L3349)

```diff
-     function el(ee) {
-       if (ee.UNSAFE_allowUnprotectedRebuild) return;
-       const Qe = ee.doc.defaultView;
-       if (Qe && (!Dj.has(ee.doc) || ! function(ee) {
-           if (!ee || "IFRAME" !== ee.tagName) return !1;
-           if (!("sandbox" in ee)) return !1;
-           const Qe = Array.from(ee.sandbox);
-           return 1 === Qe.length && "allow-same-origin" === Qe[0]
-         }(Qe.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
+     function mt(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       ht && tt.fogEnabled && (!pt || pt.applyFog) && 0 !== tt.fogMode && (ht.setFloat4("vFogInfos", tt.fogMode, tt.fogStart, tt.fogEnd, tt.fogDensity), Lt ? (tt.fogColor.toLinearSpaceToRef(et, tt.Vr().useExactSrgbConversions), ht.setColor3("vFogColor", et)) : ht.setColor3("vFogCo … [truncated]
```

#### 170. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3352-L3387` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1781-L1783) · [Before (L3352-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3352-L3387)

```diff
-     function Ql(ee, Qe, je, le) {
-       const {
-         doc: Me,
-         hackCss: ae,
-         cache: Re
-       } = le;
-       ee.childNodes.length ? function(ee, Qe, je, le) {
-         const Me = [];
-         for (const oe of ee.childNodes) oe.type === Ye.Text && Me.push(oe);
-         const ae = Qe.split("/* rr_split */");
-         for (; ae.length > 1 && ae.length > Me.length;) ae.splice(-2, 2, ae.slice(-2).join(""));
-         let Re = "";
-         je && (Re = Vj(ae.join(""), le));
-         let ne = 0,
-           re = -1;
-         for (let Ye = 0; Ye < Me.length && Ye !== ae.length; Ye++) {
- ... (20 more removed lines; see GitHub link above)
+     function Tt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+       const mt = tt.numMaxInfluencers || tt.numInfluencers;
+       return mt <= 0 ? 0 : (pt.push("#define MORPHTARGETS"), tt.hasPositions && pt.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), tt.hasNormals && pt.push("#define MORPHTARGETTEXTURE_HASNORMALS"), tt.hasTangents && pt.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), tt.hasUVs && … [truncated]
```

#### 171. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3390-L3478` → after: `L1786-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1786-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1786-L1799) · [Before (L3390-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3390-L3478)

```diff
-     function jl(ee, Qe) {
-       var je;
-       const {
-         doc: le,
-         hackCss: Me,
-         cache: ae
-       } = Qe;
-       switch (ee.type) {
-         case Ye.Document:
-           return le.implementation.createDocument(null, "", null);
-         case Ye.DocumentType:
-           return le.implementation.createDocumentType(ee.name || "html", ee.publicId, ee.systemId);
-         case Ye.Element: {
-           const Me = function(ee) {
-             let Qe = Ej[ee.tagName] ? Ej[ee.tagName] : ee.tagName;
-             return "link" === Qe && ee.attributes._cssText && (Qe = "style"), Qe
- ... (73 more removed lines; see GitHub link above)
+     function Ot(tt, pt, ht) {
+       let At = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const bt = ht.NUM_MORPH_INFLUENCERS;
+       if (bt > 0 && Rt.d.LastCreatedEngine) {
+         const Ut = Rt.d.LastCreatedEngine.getCaps().maxVertexAttribs,
+           Gt = pt.morphTargetManager;
+         if (Gt?.isUsingTextureForTargets) return;
+         const et = Gt && Gt.supportsPositions && At,
+           kt = Gt && Gt.supportsNormals && ht.NORMAL,
+           mt = Gt && Gt.supportsTangents && ht.TANGENT,
+           Tt = Gt && Gt.supportsUVs && ht.UV1,
+           Ot = Gt && Gt.supportsUV2s && ht.UV2,
+           rt = Gt && Gt.supportsColors && ht.VERTEXCOLOR;
+         for (let ht = 0; ht < bt; ht++) et && tt.push("position" + ht), kt && tt.push("normal" + ht), mt && tt.push("tangent" + ht), Tt && tt.push("uv_" + ht), Ot && tt.push("uv2_" + ht), rt && tt.push("color" + ht), tt.length > Ut && Lt.c.Error("Cannot add more vertex attributes … [truncated]
```

#### 172. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3483-L3525` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1809-L1810) · [Before (L3483-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3483-L3525)

```diff
-       const {
-         doc: je,
-         mirror: le,
-         skipChild: Me = !1,
-         hackCss: ae = !0,
-         afterAppend: Re,
-         cache: ne
-       } = Qe;
-       if (le.has(ee.id)) {
-         const Qe = le.wRe(ee.id),
-           je = le.getMeta(Qe);
-         if (oe = ee, (re = je) && oe && re.type === oe.type && (re.type === Ye.Document ? re.compatMode === oe.compatMode : re.type === Ye.DocumentType ? re.name === oe.name && re.publicId === oe.publicId && re.systemId === oe.systemId : re.type === Ye.Comment || re.type === Ye.T … [truncated]
-       }
-       var re, oe;
-       let Ke = jl(ee, {
-         doc: je,
- ... (27 more removed lines; see GitHub link above)
+       const ht = tt.morphTargetManager;
+       tt && ht && pt.setFloatArray("morphTargetInfluences", ht.influences)
```

#### 173. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3529-L3560` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1814) · [Before (L3529-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3529-L3560)

```diff
-       el(Qe);
-       const {
-         doc: je,
-         onVisit: le,
-         hackCss: Me = !0,
-         afterAppend: ae,
-         cache: Re,
-         mirror: ne = new Fe
-       } = Qe, re = ll(ee, {
-         doc: je,
-         mirror: ne,
-         skipChild: !1,
-         hackCss: Me,
-         afterAppend: ae,
-         cache: Re
-       });
- ... (16 more removed lines; see GitHub link above)
+       pt.bindToEffect(tt, "Scene")
```

#### 174. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3562-L3610` → after: `L1816-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1816-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1816-L1830) · [Before (L3562-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3562-L3610)

```diff
-     var al = Object.defineProperty,
-       Rl = (ee, Qe, je) => ((ee, Qe, je) => Qe in ee ? al(ee, Qe, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: je
-       }) : ee[Qe] = je)(ee, "symbol" !== typeof Qe ? Qe + "" : Qe, je),
-       nl = Object.defineProperty,
-       Yl = (ee, Qe, je) => ((ee, Qe, je) => Qe in ee ? nl(ee, Qe, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: je
-       }) : ee[Qe] = je)(ee, "symbol" !== typeof Qe ? Qe + "" : Qe, je);
-     Date.now().toString();
-     let rl = class {
- ... (33 more removed lines; see GitHub link above)
+ 
+     function it(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         et = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         kt = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         mt = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         Tt = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (tt.texturesEnabled && Rt && Ut.b.ReflectionTextureEnabled) {
+         if (ht.kLt("reflectionMatrix", Rt.getReflectionTextureMatrix()), ht.updateFloat2("vReflectionInfos", Rt.level * tt.iblIntensity, Tt), Gt && Rt.boundingBoxSize) {
+           const tt = Rt;
+           ht.updateVector3("vReflectionPosition", tt.boundingBoxPosition), ht.updateVector3("vReflectionSize", tt.boundingBoxSize)
+         }
```

#### 175. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3612-L3613` → after: `L1832-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1832-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1832-L1833) · [Before (L3612-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3612-L3613)

```diff
-           const ee = this.nodeMetaMap.get(je);
-           ee && this.nodeMetaMap.set(Qe, ee)
+           const tt = Rt.getSize().width;
+           ht.updateFloat2("vReflectionFilteringInfo", tt, Math.log2(tt))
```

#### 176. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3615` → after: `L1835-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1835-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1835-L1843) · [Before (L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3615)

```diff
-         this.idNodeMap.set(ee, Qe)
+         if (kt && !pt.USEIRRADIANCEMAP) {
+           const tt = Rt.sphericalPolynomial;
+           if (pt.USESPHERICALFROMREFLECTIONMAP && tt)
+             if (pt.SPHERICAL_HARMONICS) {
+               const pt = tt.preScaledHarmonics;
+               ht.updateVector3("vSphericalL00", pt.l00), ht.updateVector3("vSphericalL1_1", pt.l1_1), ht.updateVector3("vSphericalL10", pt.l10), ht.updateVector3("vSphericalL11", pt.l11), ht.updateVector3("vSphericalL2_2", pt.l2_2), ht.updateVector3("vSphericalL2_1", pt.l2_1), ht … [truncated]
+             } else ht.updateFloat3("vSphericalX", tt.x.x, tt.x.y, tt.x.z), ht.updateFloat3("vSphericalY", tt.y.x, tt.y.y, tt.y.z), ht.updateFloat3("vSphericalZ", tt.z.x, tt.z.y, tt.z.z), ht.updateFloat3("vSphericalXX_ZZ", tt.xx.x - tt.zz.x, tt.xx.y - tt.zz.y, tt.xx.z - tt.zz.z),  … [truncated]
+         } else et && pt.USEIRRADIANCEMAP && pt.USE_IRRADIANCE_DOMINANT_DIRECTION && Rt.irradianceTexture && ht.updateVector3("vReflectionDominantDirection", Rt.irradianceTexture._dominantDirection);
+         bt && ht.updateFloat3("vReflectionMicrosurfaceInfos", Rt.getSize().width, Rt.lodGenerationScale, Rt.lodGenerationOffset)
```

#### 177. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3617-L3618` → after: `L1845-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1845-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1845-L1854) · [Before (L3617-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3617-L3618)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       mt && ht.updateColor3("vReflectionColor", Lt)
+     }
+ 
+     function qt(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (Lt && Ut.b.ReflectionTextureEnabled) {
+         pt.LODBASEDMICROSFURACE ? ht.setTexture("reflectionSampler", Lt) : (ht.setTexture("reflectionSampler", Lt._lodTextureMid || Lt), ht.setTexture("reflectionSamplerLow", Lt._lodTextureLow || Lt), ht.setTexture("reflectionSamplerHigh", Lt._lodTextureHigh || Lt)), pt.USEIRRADI … [truncated]
+         const At = tt.iblCdfGenerator;
+         Rt && At && ht.setTexture("icdfSampler", At.getIcdfTexture())
```

#### 178. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3620` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1856) · [Before (L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3620)

```diff
-     };
+     }
```

#### 179. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3622-L3623` → after: `L1858-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1858-L1859) · [Before (L3622-L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3622-L3623)

```diff
-     function ol(ee) {
-       return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
+     function ot(tt, pt, ht) {
+       pt._needUVs = !0, pt[ht] = !0, tt.optimizeUVAllocation && tt.getTextureMatrix().isIdentityAs3x2() ? (pt[ht + "DIRECTUV"] = tt.coordinatesIndex + 1, pt["MAINUV" + (tt.coordinatesIndex + 1)] = !0) : pt[ht + "DIRECTUV"] = 0
```

#### 180. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3626-L3645` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1862-L1864) · [Before (L3626-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3626-L3645)

```diff
-     function Kl(ee) {
-       if (ee.__esModule) return ee;
-       var Qe = ee.default;
-       if ("function" == typeof Qe) {
-         var je = function ee() {
-           return this instanceof ee ? Reflect.construct(Qe, arguments, this.constructor) : Qe.apply(this, arguments)
-         };
-         je.prototype = Qe.prototype
-       } else je = {};
-       return Object.defineProperty(je, "__esModule", {
-         value: !0
-       }), Object.keys(ee).forEach((function(Qe) {
-         var le = Object.getOwnPropertyDescriptor(ee, Qe);
-         Object.defineProperty(je, Qe, le.get ? le : {
-           enumerable: !0,
-           get: function() {
- ... (4 more removed lines; see GitHub link above)
+     function It(tt, pt, ht) {
+       const Lt = tt.getTextureMatrix();
+       pt.kLt(ht + "Matrix", Lt)
```

#### 181. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3651-L3685` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1867-L1868) · [Before (L3651-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3651-L3685)

```diff
-     function wl() {
-       if (il) return Al.exports;
-       il = 1;
-       var ee = String,
-         Qe = function() {
-           return {
-             isColorSupported: !1,
-             reset: ee,
-             bold: ee,
-             dim: ee,
-             italic: ee,
-             underline: ee,
-             inverse: ee,
-             hidden: ee,
-             strikethrough: ee,
-             black: ee,
- ... (19 more removed lines; see GitHub link above)
+     function Qt(tt, pt, ht) {
+       ht.BAKED_VERTEX_ANIMATION_TEXTURE && ht.INSTANCES && tt.push("bakedVertexAnimationSettingsInstanced")
```

#### 182. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3695-L3735` → after: `L1871-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1871-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1871-L1880) · [Before (L3695-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3695-L3735)

```diff
-     function ml() {
-       if (Pl) return Nl;
-       Pl = 1;
-       let ee = wl(),
-         Qe = fl;
-       class je extends Error {
-         constructor(ee, Qe, le, Me, ae, Re) {
-           super(ee), this.name = "CssSyntaxError", this.reason = ee, ae && (this.file = ae), Me && (this.source = Me), Re && (this.plugin = Re), "undefined" !== typeof Qe && "undefined" !== typeof le && ("number" === typeof Qe ? (this.line = Qe, this.column = le) : (this.line = Q … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(je) {
-           if (!this.source) return "";
-           let le = this.source;
-           null == je && (je = ee.isColorSupported), Qe && je && (le = Qe(le));
- ... (25 more removed lines; see GitHub link above)
+     function Yt(tt, pt, ht) {
+       var Lt;
+       if (pt && tt && (tt.computeBonesUsingShaders && pt._bonesComputationForcedToCPU && (tt.computeBonesUsingShaders = !1), tt.useBones && tt.computeBonesUsingShaders && tt.skeleton)) {
+         const Rt = tt.skeleton;
+         if (Rt.isUsingTextureForMatrices && pt.getUniformIndex("boneTextureInfo") > -1) {
+           const ht = Rt.getTransformMatrixTexture(tt);
+           pt.setTexture("boneSampler", ht), pt.setFloat2("boneTextureInfo", Rt._textureWidth, Rt._textureHeight)
+         } else {
+           const At = Rt.getTransformMatrices(tt);
+           At && (pt.setMatrices("mBones", At), ht && tt.bJ().prePassRenderer && tt.bJ().prePassRenderer.getIndex(2) && (ht.previousBones[tt.uniqueId] || (ht.previousBones[tt.uniqueId] = At.slice()), pt.setMatrices("mPreviousBones", ht.previousBones[tt.uniqueId]), Lt = At, ht.prev … [truncated]
```

#### 183. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3742-L3743` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1885-L1887) · [Before (L3742-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3742-L3743)

```diff
-     function vM() {
-       return pl || (pl = 1, cM.isClean = Symbol("isClean"), cM.my = Symbol("my")), cM
+     function Bt(tt, pt, ht, Lt, Rt) {
+       let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       tt._bindLight(pt, ht, Lt, Rt, At)
```

#### 184. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3746-L3910` → after: `L1892-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1892-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1892-L1896) · [Before (L3746-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3746-L3910)

```diff
-     function SM() {
-       if (vl) return cl;
-       vl = 1;
-       const ee = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (149 more removed lines; see GitHub link above)
+     function Ct(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const At = Math.min(pt.lightSources.length, Rt);
+       for (let bt = 0; bt < At; bt++) {
+         Bt(pt.lightSources[bt], bt, tt, ht, "boolean" === typeof Lt ? Lt : Lt.SPECULARTERM, pt.receiveShadows)
```

#### 185. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3915-L3918` → after: `L1900-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1900-L1902) · [Before (L3915-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3915-L3918)

```diff
-     function hM() {
-       if (hl) return Sl;
-       hl = 1;
-       let ee = SM();
+     function jt(tt, pt, ht, Lt) {
+       ht.NUM_BONE_INFLUENCERS > 0 && (Lt.addCPUSkinningFallback(0, pt), tt.push("matricesIndices"), tt.push("matricesWeights"), ht.NUM_BONE_INFLUENCERS > 4 && (tt.push("matricesIndicesExtra"), tt.push("matricesWeightsExtra")))
+     }
```

#### 186. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3920-L3923` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1904-L1905) · [Before (L3920-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3920-L3923)

```diff
-       function Qe(Qe, je) {
-         new ee(je).stringify(Qe)
-       }
-       return Sl = Qe, Qe.default = Qe, Sl
+     function lt(tt, pt) {
+       (pt.INSTANCES || pt.THIN_INSTANCES) && rt(tt, !!pt.PREPASS_VELOCITY), pt.INSTANCESCOLOR && tt.push("instanceColor")
```

#### 187. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3926-L3932` → after: `L1908-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1908-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1908-L1914) · [Before (L3926-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3926-L3932)

```diff
-     function GM() {
-       if (Fl) return Gl;
-       Fl = 1;
-       let {
-         isClean: ee,
-         my: Qe
-       } = vM(), je = ml(), le = SM(), Me = hM();
+     function Xt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Rt = 0;
+       for (let At = 0; At < ht && tt["LIGHT" + At]; At++) At > 0 && (Rt = Lt + At, pt.addFallback(Rt, "LIGHT" + At)), tt.SHADOWS || (tt["SHADOW" + At] && pt.addFallback(Lt, "SHADOW" + At), tt["SHADOWPCF" + At] && pt.addFallback(Lt, "SHADOWPCF" + At), tt["SHADOWPCSS" + At] && pt.a … [truncated]
+       return Rt
+     }
```

#### 188. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L3934-L3943` → after: `L1916-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1916-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1916-L1927) · [Before (L3934-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L3934-L3943)

```diff
-       function ae(ee, Qe) {
-         let je = new ee.constructor;
-         for (let le in ee) {
-           if (!Object.prototype.hasOwnProperty.call(ee, le)) continue;
-           if ("proxyCache" === le) continue;
-           let Me = ee[le],
-             Re = typeof Me;
-           "parent" === le && "object" === Re ? Qe && (je[le] = Qe) : "source" === le ? je[le] = Me : Array.isArray(Me) ? je[le] = Me.map((ee => ae(ee, je))) : ("object" === Re && null !== Me && (Me = ae(Me)), je[le] = Me)
-         }
-         return je
+     function st(tt, pt, ht, Lt, Rt, At, bt) {
+       let Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         et = arguments.length > 9 ? arguments[9] : void 0,
+         kt = arguments.length > 10 ? arguments[10] : void 0;
+       if (bt._areMiscDirty) {
+         bt.LOGARITHMICDEPTH = ht, bt.POINTSIZE = Lt, bt.FOG = Rt && function(tt, pt) {
+           return pt.fogEnabled && tt.applyFog && 0 !== pt.fogMode
+         }(tt, pt), bt.NONUNIFORMSCALING = tt.nonUniformScaling, bt.ALPHATEST = At, bt.DECAL_AFTER_DETAIL = Ut, bt.USE_VERTEX_PULLING = Gt, bt.RIGHT_HANDED = pt.useRightHandedSystem;
+         const mt = Gt ? et?.geometry?.getIndexBuffer() : null,
+           Tt = !!et && et.isUnIndexed;
+         bt.VERTEX_PULLING_USE_INDEX_BUFFER = !!mt && !Tt, bt.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!mt || Tt) && mt.is32Bits, bt.VERTEXOUTPUT_INVARIANT = !!kt
```

#### 189. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4148-L4163` → after: `L1931-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1931-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1931-L1938) · [Before (L4148-L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4148-L4163)

```diff
-     function FM() {
-       if (tl) return gl;
-       tl = 1;
-       let ee = GM();
-       class Qe extends ee {
-         constructor(ee) {
-           ee && "undefined" !== typeof ee.value && "string" !== typeof ee.value && (ee = {
-             ...ee,
-             value: String(ee.value)
-           }), super(ee), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
-       }
-       return gl = Qe, Qe.default = Qe, gl
+     function dt(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!tt.lightsEnabled || Lt) return !0;
+       const Rt = pt.lightSources,
+         At = Math.min(Rt.length, ht);
+       for (let bt = 0; bt < At; bt++)
+         if (!Rt[bt].areLightTexturesReady()) return !1;
+       return !0
```

#### 190. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4166-L4185` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1941-L1973) · [Before (L4166-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4166-L4185)

```diff
-     function gM() {
-       if (zl) return Bl;
-       zl = 1;
-       return Bl = {
-         nanoid: function() {
-           let ee = "",
-             Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Qe--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return ee
-         },
-         customAlphabet: function(ee) {
-           let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let je = "",
-               le = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qe;
-             for (; le--;) je += ee[Math.random() * ee.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function Wt(tt, pt, ht, Rt) {
+       let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!ht._areLightsDirty) return ht._needNormals;
+       const Ut = At;
+       At = function(tt, pt) {
+         const ht = tt.Vr().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == ht) return pt;
+         const Lt = Math.max(ht - Dt, 1);
+         return Math.min(pt, Lt)
+       }(tt, At);
+       let Gt = 0;
+       const et = {
+         needNormals: ht._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4188-L4264` → after: `L1976-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L1976-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L1976-L2010) · [Before (L4188-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4188-L4264)

```diff
-     function tM() {
-       if (Tl) return Ll;
-       Tl = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Qe
-       } = fl, {
-         existsSync: je,
-         readFileSync: le
-       } = fl, {
-         dirname: Me,
-         join: ae
-       } = fl;
-       class Re {
-         constructor(ee, Qe) {
-           if (!1 === Qe.map) return;
- ... (61 more removed lines; see GitHub link above)
+     function ut(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (pt && Ut.b.ReflectionTextureEnabled) {
+         if (!pt.isReadyOrNotBlocking()) return !1;
+         ht._needNormals = !0, ht.REFLECTION = !0, ht.GAMMAREFLECTION = pt.gammaSpace, ht.RGBDREFLECTION = pt.isRGBD, ht.LODINREFLECTIONALPHA = pt.lodLevelInAlpha, ht.LINEARSPECULARREFLECTION = pt.linearSpecularLOD, ht.USEIRRADIANCEMAP = !1, ht.LODBASEDMICROSFURACE = tt.Vr().getCa … [truncated]
+         const bt = tt.Vr();
+         switch (Lt && Rt > 0 ? (ht.NUM_SAMPLES = "" + Rt, bt._features.needTypeSuffixInShaderConstants && (ht.NUM_SAMPLES = ht.NUM_SAMPLES + "u"), ht.REALTIME_FILTERING = !0, tt.iblCdfGenerator && (ht.IBL_CDF_FILTERING = !0)) : ht.REALTIME_FILTERING = !1, ht.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             ht.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             ht.REFLECTIONMAP_PLANAR = !0;
+             break;
+           case 4:
+ ... (19 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4266-L4267` → after: `L2012-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2012-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2012-L2014) · [Before (L4266-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4266-L4267)

```diff
-       }
-       return Ll = Re, Re.default = Re, Ll
+         5 !== pt.coordinatesMode && (pt.irradianceTexture ? (ht.USEIRRADIANCEMAP = !0, ht.USESPHERICALFROMREFLECTIONMAP = !1, ht.USESPHERICALINVERTEX = !1, pt.irradianceTexture._dominantDirection ? ht.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : ht.USE_IRRADIANCE_DOMINANT_DIRECTION = … [truncated]
+       } else ht.REFLECTION = !1, ht.REFLECTIONMAP_3D = !1, ht.REFLECTIONMAP_SPHERICAL = !1, ht.REFLECTIONMAP_PLANAR = !1, ht.REFLECTIONMAP_CUBIC = !1, ht.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, ht.REFLECTIONMAP_PROJECTION = !1, ht.REFLECTIONMAP_SKYBOX = !1, ht.REFLECTIONMAP_EXPLICIT  … [truncated]
+       return !0
```

#### 193. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4270-L4404` → after: `L2017-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2017-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2017-L2032) · [Before (L4270-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4270-L4404)

```diff
-     function BM() {
-       if (ql) return Ul;
-       ql = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Qe
-       } = fl, {
-         fileURLToPath: je,
-         pathToFileURL: le
-       } = fl, {
-         isAbsolute: Me,
-         resolve: ae
-       } = fl, {
-         nanoid: Re
-       } = gM(), ne = fl, Ye = ml(), re = tM(), oe = Symbol("fromOffsetCache"), Ke = Boolean(ee && Qe), ie = Boolean(ae && Me);
-       class Ae {
- ... (119 more removed lines; see GitHub link above)
+     function Pt(tt, pt, ht, Lt, Rt, bt, Ut) {
+       switch (Ut.needNormals = !0, void 0 === Rt["LIGHT" + Lt] && (Ut.needRebuild = !0), Rt["LIGHT" + Lt] = !0, Rt["SPOTLIGHT" + Lt] = !1, Rt["HEMILIGHT" + Lt] = !1, Rt["POINTLIGHT" + Lt] = !1, Rt["DIRLIGHT" + Lt] = !1, Rt["AREALIGHT" + Lt] = !1, Rt["CLUSTLIGHT" + Lt] = !1, ht.pr … [truncated]
+         case At.b.FALLOFF_GLTF:
+           Rt["LIGHT_FALLOFF_GLTF" + Lt] = !0;
+           break;
+         case At.b.FALLOFF_PHYSICAL:
+           Rt["LIGHT_FALLOFF_PHYSICAL" + Lt] = !0;
+           break;
+         case At.b.FALLOFF_STANDARD:
+           Rt["LIGHT_FALLOFF_STANDARD" + Lt] = !0
+       }
+       if (bt && !ht.specular.equalsFloats(0, 0, 0) && (Ut.specularEnabled = !0), Rt["SHADOW" + Lt] = !1, Rt["SHADOWCSM" + Lt] = !1, Rt["SHADOWCSMDEBUG" + Lt] = !1, Rt["SHADOWCSMNUM_CASCADES" + Lt] = !1, Rt["SHADOWCSMUSESHADOWMAXZ" + Lt] = !1, Rt["SHADOWCSMNOBLEND" + Lt] = !1, Rt[ … [truncated]
+         const pt = ht.getShadowGenerator(tt.activeCamera) ?? ht.getShadowGenerator();
+         if (pt) {
+           const tt = pt.getShadowMap();
+           tt && tt.renderList && tt.renderList.length > 0 && (Ut.shadowEnabled = !0, pt.prepareDefines(Rt, Lt))
```

#### 194. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4407` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2035) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4407)

```diff
-       return Ul = Ae, Ae.default = Ae, ne && ne.registerInput && ne.registerInput(Ae), Ul
+       ht.lightmapMode != At.b.LIGHTMAP_DEFAULT ? (Ut.lightmapMode = !0, Rt["LIGHTMAPEXCLUDED" + Lt] = !0, Rt["LIGHTMAPNOSPECULAR" + Lt] = ht.lightmapMode == At.b.LIGHTMAP_SHADOWSONLY) : (Rt["LIGHTMAPEXCLUDED" + Lt] = !1, Rt["LIGHTMAPNOSPECULAR" + Lt] = !1)
```

#### 195. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4410-L4577` → after: `L2038-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2038-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2038-L2048) · [Before (L4410-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4410-L4577)

```diff
-     function zM() {
-       if (Wl) return Jl;
-       Wl = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Qe
-       } = fl, {
-         dirname: je,
-         relative: le,
-         resolve: Me,
-         sep: ae
-       } = fl, {
-         pathToFileURL: Re
-       } = fl, ne = BM(), Ye = Boolean(ee && Qe), re = Boolean(je && Me && le && ae);
-       return Jl = class {
-         constructor(ee, Qe, je, le) {
- ... (152 more removed lines; see GitHub link above)
+     function gt(tt, pt, ht, Lt, Rt) {
+       let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Gt = function(tt, pt) {
+           let ht = !1;
+           if (tt.activeCamera) {
+             const Lt = pt.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               Rt = pt.CAMERA_PERSPECTIVE ? 1 : 0,
+               At = 1 === tt.activeCamera.mode ? 1 : 0,
+               bt = 0 === tt.activeCamera.mode ? 1 : 0;
+             (Lt ^ At || Rt ^ bt) && (pt.CAMERA_ORTHOGRAPHIC = 1 === At, pt.CAMERA_PERSPECTIVE = 1 === bt, ht = !0)
```

#### 196. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4579-L4588` → after: `L2050-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2050-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2050-L2052) · [Before (L4579-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4579-L4588)

```diff
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
-         }
-         toUrl(ee) {
-           let Qe = this.memoizedURLs.get(ee);
-           if (Qe) return Qe;
-           "\\" === ae && (ee = ee.replace(/\\/g, "/"));
-           let je = encodeURI(ee).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(ee, je), je
-         }
-       }
+           return ht
+         }(tt, Lt);
+       !1 !== At && (Gt = (0, bt.m)(ht, tt, Lt)), Lt.DEPTHPREPASS !== !pt.getColorWrite() && (Lt.DEPTHPREPASS = !Lt.DEPTHPREPASS, Gt = !0), Lt.INSTANCES !== Rt && (Lt.INSTANCES = Rt, Gt = !0), Lt.THIN_INSTANCES !== Ut && (Lt.THIN_INSTANCES = Ut, Gt = !0), Gt && Lt.markAsUnprocesse … [truncated]
```

#### 197. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4591-L4598` → after: `L2059-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2059-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2059-L2109) · [Before (L4591-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4591-L4598)

```diff
-     function LM() {
-       if (yl) return Cl;
-       yl = 1;
-       let ee = GM();
-       class Qe extends ee {
-         constructor(ee) {
-           super(ee), this.type = "comment"
-         }
+     function yt(tt, pt, ht, Rt) {
+       let At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         Ut = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!pt._areAttributesDirty && pt._needNormals === pt._normals && pt._needUVs === pt._uvs) return !1;
+       pt._normals = pt._needNormals, pt._uvs = pt._needUVs, pt.NORMAL = pt._needNormals && tt.isVerticesDataPresent("normal"), pt._needNormals && tt.isVerticesDataPresent("tangent") && (pt.TANGENT = !0);
+       for (let Lt = 1; Lt <= 6; ++Lt) pt["UV" + Lt] = !!pt._needUVs && tt.isVerticesDataPresent(`uv${1===Lt?"":Lt}`);
+       if (ht) {
+         const ht = tt.useVertexColors && tt.isVerticesDataPresent("color");
+         pt.VERTEXCOLOR = ht, pt.VERTEXALPHA = tt.hasVertexAlpha && ht && bt
+       }
+       return tt.isVerticesDataPresent("instanceColor") && (tt.Vkt || tt.hasThinInstances) && (pt.INSTANCESCOLOR = !0), Rt && function(tt, pt) {
+         if (tt.useBones && tt.computeBonesUsingShaders && tt.skeleton) {
+           pt.NUM_BONE_INFLUENCERS = tt.numBoneInfluencers;
+           const ht = void 0 !== pt.BONETEXTURE;
+           if (tt.skeleton.isUsingTextureForMatrices && ht) pt.BONETEXTURE = !0;
+ ... (35 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4603-L4612` → after: `L2113-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2113-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2113-L2117) · [Before (L4603-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4603-L4612)

```diff
-     function TM() {
-       if (Hl) return Il;
-       Hl = 1;
-       let ee, Qe, je, le, {
-           isClean: Me,
-           my: ae
-         } = vM(),
-         Re = FM(),
-         ne = LM(),
-         Ye = GM();
+     function wt(tt, pt, ht) {
+       const Lt = pt.ORDER_INDEPENDENT_TRANSPARENCY,
+         Rt = pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       pt.ORDER_INDEPENDENT_TRANSPARENCY = tt.useOrderIndependentTransparency && ht, pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !tt.Vr().getCaps().textureFloatLinearFiltering, Lt === pt.ORDER_INDEPENDENT_TRANSPARENCY && Rt === pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || pt.markAsU … [truncated]
+     }
```

#### 199. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4614-L4615` → after: `L2119-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2119-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2119-L2178) · [Before (L4614-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4614-L4615)

```diff
-       function re(ee) {
-         return ee.map((ee => (ee.nodes && (ee.nodes = re(ee.nodes)), delete ee.source, ee)))
+     function xt(tt, pt, ht) {
+       const Lt = pt.PREPASS;
+       if (!pt._arePrePassDirty) return;
+       const Rt = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+       }, {
+         type: 2,
+         define: "PREPASS_VELOCITY",
+         index: "PREPASS_VELOCITY_INDEX"
+       }, {
+ ... (44 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4618-L4795` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2183-L2190) · [Before (L4618-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4618-L4795)

```diff
-       function oe(ee) {
-         if (ee[Me] = !1, ee.proxyOf.nodes)
-           for (let Qe of ee.proxyOf.nodes) oe(Qe)
-       }
-       class Ke extends Ye {
-         append() {
-           for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-           for (let le of Qe) {
-             let ee = this.normalize(le, this.last);
-             for (let Qe of ee) this.proxyOf.nodes.push(Qe)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(ee) {
-           if (super.cleanRaws(ee), this.nodes)
-             for (let Qe of this.nodes) Qe.cleanRaws(ee)
- ... (162 more removed lines; see GitHub link above)
+     function Ht(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         et = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       Rt && Rt.push("Light" + tt), At || (pt.push("vLightData" + tt, "vLightDiffuse" + tt, "vLightSpecular" + tt, "vLightDirection" + tt, "vLightWidth" + tt, "vLightHeight" + tt, "vLightFalloff" + tt, "vLightGround" + tt, "vSliceData" + tt, "vSliceRanges" + tt, "lightMatrix" + tt … [truncated]
```

#### 201. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4798-L4818` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2193-L2196) · [Before (L4798-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4798-L4818)

```diff
-     function UM() {
-       if (bl) return sl;
-       bl = 1;
-       let ee, Qe, je = TM();
-       class le extends je {
-         constructor(ee) {
-           super({
-             type: "document",
-             ...ee
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let je = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new ee(new Qe, this, je).stringify()
-         }
-       }
- ... (5 more removed lines; see GitHub link above)
+     function Vt(tt, pt, ht) {
+       const Lt = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       ht && Lt.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       pt.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 202. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4821-L4827` → after: `L2199-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2199-L2207) · [Before (L4821-L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4821-L4827)

```diff
-     function qM() {
-       if (kl) return dl;
-       kl = 1;
-       let ee = {};
-       return dl = function(Qe) {
-         ee[Qe] || (ee[Qe] = !0, "undefined" !== typeof console && console.warn && console.warn(Qe))
-       }
+     function ct(tt, pt, ht) {
+       let Lt, Rt, At = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         bt = null;
+       if (tt.uniformsNames) {
+         const Ut = tt;
+         Lt = Ut.uniformsNames, Rt = Ut.uniformBuffersNames, pt = Ut.samplers, ht = Ut.defines, At = Ut.maxSimultaneousLights || 0, bt = Ut.shaderLanguage ?? null
+       } else Lt = tt, pt || (pt = []);
+       for (let Ut = 0; Ut < At && ht["LIGHT" + Ut]; Ut++) Ht(Ut, Lt, pt, ht["PROJECTEDLIGHTTEXTURE" + Ut], Rt, !1, ht["IESLIGHTTEXTURE" + Ut], ht["CLUSTLIGHT" + Ut], ht["RECTAREALIGHTEMISSIONTEXTURE" + Ut], 1 === bt);
+       ht.NUM_MORPH_INFLUENCERS && (Lt.push("morphTargetInfluences"), Lt.push("morphTargetCount")), ht.BAKED_VERTEX_ANIMATION_TEXTURE && (Lt.push("bakedVertexAnimationSettings"), Lt.push("bakedVertexAnimationTextureSizeInverted"), Lt.push("bakedVertexAnimationTime"), pt.push("bake … [truncated]
```

#### 203. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4830-L4848` → after: `L2210-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2210-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2210-L2259) · [Before (L4830-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4830-L4848)

```diff
-     function JM() {
-       if (Xl) return Ol;
-       Xl = 1;
-       class ee {
-         constructor(ee) {
-           let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = ee, Qe.node && Qe.node.source) {
-             let ee = Qe.node.rangeBy(Qe);
-             this.line = ee.start.line, this.column = ee.start.column, this.endLine = ee.end.line, this.endColumn = ee.end.column
-           }
-           for (let je in Qe) this[je] = Qe[je]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (3 more removed lines; see GitHub link above)
+     function zt(tt) {
+       let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       tt.addUniform("vReflectionInfos", 2), tt.addUniform("reflectionMatrix", 16), pt && tt.addUniform("vReflectionMicrosurfaceInfos", 3), ht && (tt.addUniform("vReflectionPosition", 3), tt.addUniform("vReflectionSize", 3)), Lt && (tt.addUniform("vReflectionFilteringInfo", 2), tt … [truncated]
+     }
+   },
+   45179: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => At
+     });
+     var Lt = ht(41225),
+       Rt = ht(45120);
+     class At extends Rt.b {
+ ... (34 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4853-L4874` → after: `L2270-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2270-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2270-L2294) · [Before (L4853-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4853-L4874)

```diff
-     function WM() {
-       if (El) return xl;
-       El = 1;
-       let ee = JM();
-       class Qe {
-         constructor(ee, Qe, je) {
-           this.processor = ee, this.messages = [], this.root = Qe, this.opts = je, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(Qe) {
-           let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           je.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (je.plugin = this.lastPlugin.postcssPlugin);
-           let le = new ee(Qe, je);
-           return this.messages.push(le), le
- ... (6 more removed lines; see GitHub link above)
+     function Rt(tt) {
+       const pt = tt.getVertexBuffers();
+       if (!pt) return null;
+       let ht = Lt.get(tt);
+       if (ht) {
+         let tt = !1;
+         for (const Lt in pt)
+           if (!ht.has(Lt)) {
+             tt = !0;
+             break
+           } if (!tt) return ht
+       } else ht = new Map, Lt.set(tt, ht);
+       for (const Lt in pt) {
+         const tt = pt[Lt];
+         if (tt) {
+           const pt = tt.byteOffset,
+ ... (9 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4877` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2297) · [Before (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4877)

```diff
-       return xl = Qe, Qe.default = Qe, xl
+       return ht
```

#### 206. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4880-L4895` → after: `L2300-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2300-L2304) · [Before (L4880-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4880-L4895)

```diff
-     function CM() {
-       if (Dl) return Zl;
-       Dl = 1;
-       let ee = TM();
-       class Qe extends ee {
-         constructor(ee) {
-           super(ee), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
-       }
-       return Zl = Qe, Qe.default = Qe, ee.registerAtRule(Qe), Zl
+     function At(tt, pt) {
+       pt.forEach(((pt, ht) => {
+         const Lt = `vp_${ht}_info`;
+         tt.setFloat4(Lt, pt.offset, pt.stride, pt.type, pt.normalized ? 1 : 0)
+       }))
```

#### 207. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4898-L4921` → after: `L2371-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2371-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2371-L2377) · [Before (L4898-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4898-L4921)

```diff
-     function yM() {
-       if (QM) return eM;
-       QM = 1;
-       let ee, Qe, je = TM();
-       class le extends je {
-         constructor(ee) {
-           super(ee), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(ee, Qe, je) {
-           let le = super.normalize(ee);
-           if (Qe)
-             if ("prepend" === je) this.nodes.length > 1 ? Qe.raws.before = this.nodes[1].raws.before : delete Qe.raws.before;
-             else if (this.first !== Qe)
-             for (let Me of le) Me.raws.before = Qe.raws.before;
-           return le
-         }
- ... (8 more removed lines; see GitHub link above)
+     function Ut(tt, pt, ht, Lt) {
+       let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const Ut = new Rt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         Gt = new Rt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return bt.extractMinAndMaxIndexed(tt, pt, ht, Lt, Ut, Gt), At && (Ut.x -= Ut.x * At.x + At.y, Ut.y -= Ut.y * At.x + At.y, Ut.z -= Ut.z * At.x + At.y, Gt.x += Gt.x * At.x + At.y, Gt.y += Gt.y * At.x + At.y, Gt.z += Gt.z * At.x + At.y), {
+         minimum: Ut,
+         maximum: Gt
```

#### 208. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4930-L4948` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2381-L2389) · [Before (L4930-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4930-L4948)

```diff
-     function IM() {
-       if (lM) return jM;
-       lM = 1;
-       let ee = {
-         comma: Qe => ee.split(Qe, [","], !0),
-         space: Qe => ee.split(Qe, [" ", "\n", "\t"]),
-         split(ee, Qe, je) {
-           let le = [],
-             Me = "",
-             ae = !1,
-             Re = 0,
-             ne = !1,
-             Ye = "",
-             re = !1;
-           for (let oe of ee) re ? re = !1 : "\\" === oe ? re = !0 : ne ? oe === Ye && (ne = !1) : '"' === oe || "'" === oe ? (ne = !0, Ye = oe) : "(" === oe ? Re += 1 : ")" === oe ? Re > 0 && (Re -= 1) : 0 === Re && Qe.includes(oe) && (ae = !0), ae ? ("" !== Me && le.push(Me.trim … [truncated]
-           return (je || "" !== Me) && le.push(Me.trim()), le
- ... (3 more removed lines; see GitHub link above)
+     function Gt(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         At = arguments.length > 4 ? arguments[4] : void 0;
+       const Ut = new Rt.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         Gt = new Rt.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return At || (At = 3), bt.extractMinAndMax(tt, pt, ht, At, Ut, Gt), Lt && (Ut.x -= Ut.x * Lt.x + Lt.y, Ut.y -= Ut.y * Lt.x + Lt.y, Ut.z -= Ut.z * Lt.x + Lt.y, Gt.x += Gt.x * Lt.x + Lt.y, Gt.y += Gt.y * Lt.x + Lt.y, Gt.z += Gt.z * Lt.x + Lt.y), {
+         minimum: Ut,
+         maximum: Gt
+       }
```

#### 209. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4950-L4961` → after: `L2391-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2391-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2391-L2443) · [Before (L4950-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4950-L4961)

```diff
- 
-     function HM() {
-       if (aM) return MM;
-       aM = 1;
-       let ee = TM(),
-         Qe = IM();
-       class je extends ee {
-         constructor(ee) {
-           super(ee), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return Qe.comma(this.selector)
+   },
+   45129: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => kt
+     });
+     var Lt, Rt = ht(44980),
+       At = ht(45136),
+       bt = ht(45141),
+       Ut = ht(45153),
+       Gt = ht(45161),
+       et = ht(44716);
+     class kt {
+       get materialDefines() {
+         const tt = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof tt ? null : tt
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4963-L4966` → after: `L2445-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2445-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2445-L2483) · [Before (L4963-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4963-L4966)

```diff
-         set selectors(ee) {
-           let Qe = this.selector ? this.selector.match(/,\s*/) : null,
-             je = Qe ? Qe[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = ee.join(je)
+         this._drawWrappers = []
+       }
+       static AddToMesh(tt, pt, ht, Lt, Rt, At, bt) {
+         return new kt(tt, pt, ht, Lt, Rt, At, bt, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
+       }
+       constructor(tt, pt, ht, Lt, Rt, At, bt) {
+         let Ut = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           Gt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
+         this.materialIndex = tt, this.verticesStart = pt, this.verticesCount = ht, this.indexStart = Lt, this.indexCount = Rt, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+       }
+       get IsGlobal() {
+         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
+       }
+       I6() {
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.I6() : this._boundingInfo
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4969-L5117` → after: `L2487-L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2487-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2487-L2500) · [Before (L4969-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L4969-L5117)

```diff
-       return MM = je, je.default = je, ee.registerRule(je), MM
-     }
- 
-     function sM() {
-       if (nM) return RM;
-       nM = 1;
-       let ee = FM(),
-         Qe = function() {
-           if (ul) return Vl;
-           ul = 1;
-           const ee = "'".charCodeAt(0),
-             Qe = '"'.charCodeAt(0),
-             je = "\\".charCodeAt(0),
-             le = "/".charCodeAt(0),
-             Me = "\n".charCodeAt(0),
-             ae = " ".charCodeAt(0),
- ... (133 more removed lines; see GitHub link above)
+       _isMultiMaterial(tt) {
+         return void 0 !== tt.getSubMaterial
+       }
+       refreshBoundingInfo() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (tt || (tt = this._renderingMesh.getVerticesData(Rt.l.PositionKind)), !tt) return this._boundingInfo = this._mesh.I6(), this;
+         const pt = this._renderingMesh.UUt();
+         let ht;
+         if (0 === this.indexStart && this.indexCount === pt.length) {
+           const tt = this._renderingMesh.I6();
+           ht = {
+             minimum: tt.minimum.clone(),
+             maximum: tt.maximum.clone()
```

#### 212. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L5120-L9461` → after: `L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2534) · [Before (L5120-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L5120-L9461)

```diff
-         atrule(ee) {
-           let Qe, je, Me, ae = new le;
-           ae.name = ee[1].slice(1), "" === ae.name && this.unnamedAtrule(ae, ee), this.init(ae, ee[2]);
-           let Re = !1,
-             ne = !1,
-             Ye = [],
-             re = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (Qe = (ee = this.tokenizer.nextToken())[0], "(" === Qe || "[" === Qe ? re.push("(" === Qe ? ")" : "]") : "{" === Qe && re.length > 0 ? re.push("}") : Qe === re[re.length - 1] && re.pop(), 0 === re.length) {
-               if (";" === Qe) {
-                 ae.source.end = this.nG(ee[2]), ae.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === Qe) {
-                 ne = !0;
-                 break
- ... (4326 more removed lines; see GitHub link above)
+         return this._linesIndexBuffer
```

#### 213. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L9463-L9492` → after: `L2536-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2536-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2536-L2538) · [Before (L9463-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L9463-L9492)

```diff
-     }
- 
-     function sn(ee, Qe) {
-       return "string" == typeof(ee = "string" == typeof ee && Qe && Qe[ee] ? Qe[ee] : ee) ? {
-         type: ee
-       } : "function" == typeof ee ? {
-         type: ee.name,
-         exec: ee
-       } : ee
-     }
- 
-     function bn(ee) {
-       return function(Qe) {
-         return ee === Qe
-       }
-     }
- ... (14 more removed lines; see GitHub link above)
+       canIntersects(tt) {
+         const pt = this.I6();
+         return !!pt && tt.intersectsBox(pt.boundingBox)
```

#### 214. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L9494-L9870` → after: `L2540-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2540-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2540-L2562) · [Before (L9494-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L9494-L9870)

```diff
-     }
- 
-     function On(ee, Qe, je) {
-       var le = Qe,
-         Me = !1;
-       return [ee.filter((function(ee) {
-         if ("xstate.assign" === ee.type) {
-           Me = !0;
-           var Qe = Object.assign({}, le);
-           return "function" == typeof ee.assignment ? Qe = ee.assignment(le, je) : Object.keys(ee.assignment).forEach((function(Me) {
-             Qe[Me] = "function" == typeof ee.assignment[Me] ? ee.assignment[Me](le, je) : ee.assignment[Me]
-           })), le = Qe, !1
-         }
-         return !0
-       })), le, Me]
-     }
- ... (361 more removed lines; see GitHub link above)
+       intersects(tt, pt, ht, Lt, Rt) {
+         const At = this.Jr();
+         if (!At) return null;
+         let bt = 3,
+           Ut = !1;
+         switch (At.fillMode) {
+           case 3:
+           case 5:
+           case 6:
+           case 8:
+             return null;
+           case 7:
+             bt = 1, Ut = !0
+         }
+         return 4 === At.fillMode ? ht.length ? this._intersectLines(tt, pt, ht, this._mesh.intersectionThreshold, Lt) : this._intersectUnIndexedLines(tt, pt, ht, this._mesh.intersectionThreshold, Lt) : !ht.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(tt, pt … [truncated]
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L9874-L10144` → after: `L2566-L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2566-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2566-L2572) · [Before (L9874-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L9874-L10144)

```diff
-     }
-     const eY = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function QY(ee) {
-       let {
-         mutation: Qe,
-         target: je,
-         type: le,
-         imageMap: Me,
-         errorHandler: ae
-       } = ee;
-       try {
-         const ee = function(ee, Qe) {
-           try {
-             return Qe === TR.WebGL ? ee.getContext("webgl") || ee.getContext("experimental-webgl") : ee.getContext("webgl2")
-           } catch (je) {
-             return null
- ... (255 more removed lines; see GitHub link above)
+       _intersectUnIndexedLines(tt, pt, ht, Lt, Rt) {
+         let bt = null;
+         for (let Ut = this.verticesStart; Ut < this.verticesStart + this.verticesCount; Ut += 2) {
+           const ht = pt[Ut],
+             Gt = pt[Ut + 1],
+             et = tt.intersectionSegment(ht, Gt, Lt);
+           if (!(et < 0) && ((Rt || !bt || et < bt.LO) && (bt = new At.d(null, null, et), bt.faceId = Ut / 2, Rt))) break
```

#### 216. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L10146-L10487` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2574) · [Before (L10146-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L10146-L10487)

```diff
-       },
-       nY = "[replayer]",
-       YY = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function rY(ee) {
-       return ee.type == tR.IncrementalSnapshot && (ee.data.source == BR.TouchMove || ee.data.source == BR.MouseInteraction && ee.data.type == zR.TouchStart)
-     }
-     class oY {
-       constructor(ee, Qe) {
-         var je = this;
-         if (ae(this, "wrapper"), ae(this, "iframe"), ae(this, "UNSAFE_replayCanvas", !1), ae(this, "service"), ae(this, "speedService"), ae(this, "config"), ae(this, "usingVirtualDom", !1), ae(this, "virtualDom", new Sa), ae(this, "mouse"), ae(this, "mouseTail", null), ae(this, " … [truncated]
- ... (326 more removed lines; see GitHub link above)
+         return bt
```

#### 217. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L10489-L10574` → after: `L2576-L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2576-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2576-L2586) · [Before (L10489-L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L10489-L10574)

```diff
-       addEvent(ee) {
-         const Qe = this.config.unpackFn ? this.config.unpackFn(ee) : ee;
-         rY(Qe) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: Qe
-           }
-         })))
-       }
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
-       }
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
-       }
-       resetCache() {
- ... (70 more removed lines; see GitHub link above)
+       _intersectTriangles(tt, pt, ht, Lt, Rt, At, bt) {
+         let Ut = null,
+           Gt = -1;
+         for (let et = this.indexStart; et < this.indexStart + this.indexCount - (3 - Lt); et += Lt) {
+           Gt++;
+           const Lt = ht[et],
+             kt = ht[et + 1],
+             mt = ht[et + 2];
+           if (Rt && 4294967295 === mt) {
+             et += 2;
+             continue
```

#### 218. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L10576-L10607` → after: `L2588-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2588-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2588-L2596) · [Before (L10576-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L10576-L10607)

```diff
-       }
-       attachDocumentToIframe(ee, Qe) {
-         const je = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           le = [],
-           Me = new Set,
-           ae = (ee, ae) => {
-             "DIALOG" === ee.nodeName && Me.add(ee), this.collectIframeAndAttachDocument(le, ee);
-             const Re = je.getMeta(ee);
-             if ((null == Re ? void 0 : Re.type) === JR.Element && "HTML" === (null == Re ? void 0 : Re.tagName.toUpperCase())) {
-               const {
-                 documentElement: ee,
-                 head: je
-               } = Qe.contentDocument;
-               this.insertStyleRules(ee, je)
-             }
-             if (!this.usingVirtualDom)
- ... (16 more removed lines; see GitHub link above)
+           const Tt = pt[Lt],
+             Ot = pt[kt],
+             rt = pt[mt];
+           if (!Tt || !Ot || !rt) continue;
+           if (bt && !bt(Tt, Ot, rt, tt, Lt, kt, mt)) continue;
+           const ft = tt.intersectsTriangle(Tt, Ot, rt);
+           if (ft) {
+             if (ft.LO < 0) continue;
+             if ((At || !Ut || ft.LO < Ut.LO) && (Ut = ft, Ut.faceId = Gt, At)) break
```

#### 219. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L10663-L10685` → after: `L2601-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2601-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2601-L2611) · [Before (L10663-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L10663-L10685)

```diff
-       async deserializeAndPreloadCanvasEvents(ee, Qe) {
-         if (!this.canvasEventMap.has(Qe)) {
-           const je = {
-             isUnchanged: !0
-           };
-           if ("commands" in ee) {
-             const le = await Promise.all(ee.commands.map((async ee => {
-               const Qe = await Promise.all(ee.args.map(Dn(this.imageMap, null, je)));
-               return {
-                 ...ee,
-                 args: Qe
-               }
-             })));
-             !1 === je.isUnchanged && this.canvasEventMap.set(Qe, {
-               ...ee,
-               commands: le
- ... (7 more removed lines; see GitHub link above)
+       _intersectUnIndexedTriangles(tt, pt, ht, Lt, Rt) {
+         let At = null;
+         for (let bt = this.verticesStart; bt < this.verticesStart + this.verticesCount; bt += 3) {
+           const ht = pt[bt],
+             Ut = pt[bt + 1],
+             Gt = pt[bt + 2];
+           if (Rt && !Rt(ht, Ut, Gt, tt, -1, -1, -1)) continue;
+           const et = tt.intersectsTriangle(ht, Ut, Gt);
+           if (et) {
+             if (et.LO < 0) continue;
+             if ((Lt || !At || et.LO < At.LO) && (At = et, At.faceId = bt / 3, Lt)) break
```

#### 220. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L10689-L11078` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2616-L2617) · [Before (L10689-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L10689-L11078)

```diff
-       applyIncremental(ee, Qe) {
-         var je, le, Me;
-         const {
-           data: ae
-         } = ee;
-         switch (ae.source) {
-           case BR.Mutation:
-             try {
-               this.applyMutation(ae, Qe)
-             } catch (Re) {
-               this.warn(`Exception in mutation ${Re.message||Re}`, ae)
-             }
-             break;
-           case BR.Drag:
-           case BR.TouchMove:
-           case BR.MouseMove:
- ... (374 more removed lines; see GitHub link above)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 221. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L11080-L11166` → after: `L2619-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2619-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2619-L2624) · [Before (L11080-L11166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L11080-L11166)

```diff
-       applyStyleSheetMutation(ee) {
-         var Qe;
-         let je = null;
-         ee.styleId ? je = this.styleMirror.getStyle(ee.styleId) : ee.id && (je = (null == (Qe = this.mirror.wRe(ee.id)) ? void 0 : Qe.sheet) || null), je && (ee.source === BR.StyleSheetRule ? this.applyStyleSheetRule(ee, je) : ee.source === BR.StyleDeclaration && this.applyStyleD … [truncated]
-       }
-       applyStyleSheetRule(ee, Qe) {
-         var je, le, Me, ae;
-         if (null == (je = ee.adds) || je.forEach((ee => {
-             let {
-               rule: je,
-               index: le
-             } = ee;
-             try {
-               if (Array.isArray(le)) {
-                 const {
-                   positions: ee,
- ... (71 more removed lines; see GitHub link above)
+       clone(tt, pt) {
+         const ht = new kt(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, tt, pt, !1);
+         if (!this.IsGlobal) {
+           const tt = this.I6();
+           if (!tt) return ht;
+           ht._boundingInfo = new bt.b(tt.minimum, tt.maximum)
```

#### 222. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L11168-L11239` → after: `L2626-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2626-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2626-L2644) · [Before (L11168-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L11168-L11239)

```diff
-         if (ne) {
-           const {
-             node: le,
-             mutation: Me
-           } = ne;
-           Qe.insertBefore(le, je.nextSibling), delete ee[Me.node.id], delete this.legacy_missingNodeRetryMap[Me.node.id], (Me.previousId || Me.nextId) && this.legacy_resolveMissingNode(ee, Qe, le, Me)
-         }
-       }
-       moveAndHover(ee, Qe, je, le, Me) {
-         const ae = this.mirror.wRe(je);
-         if (!ae) return this.debugNodeNotFound(Me, je);
-         const Re = PR(ae, this.iframe),
-           ne = ee * Re.absoluteScale + Re.x,
-           Ye = Qe * Re.absoluteScale + Re.y;
-         this.mouse.style.left = `${ne}px`, this.mouse.style.top = `${Ye}px`, le || this.drawMouseTail({
-           x: ne,
- ... (56 more removed lines; see GitHub link above)
+         return ht
+       }
+       dispose() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.bJ().Vr()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const pt = this._mesh.FX.indexOf(this);
+         this._mesh.FX.splice(pt, 1), this.resetDrawCache(void 0, tt)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(tt, pt, ht, Lt, Rt) {
+         let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           bt = Number.MAX_VALUE,
+           Ut = -Number.MAX_VALUE;
+         const Gt = (Rt || Lt).UUt();
+ ... (3 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L11242-L11249` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/336.js#L2648) · [Before (L11242-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/336.js#L11242-L11249)

```diff
-     }
-     const {
-       addCustomEvent: KY
-     } = Ln, {
-       freezePage: iY
-     } = Ln, {
-       takeFullSnapshot: AY
-     } = Ln
+     }(Lt = kt.prototype).projectToRef ?? (Lt.projectToRef = (0, et.j)("SubMesh", "projectToRef"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L26` → after: `L4-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/337.js#L4-L229) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/337.js#L4-L26)

```diff
-   44937: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => ie,
-       installListedShaderPack: () => Ke
-     });
-     var le = je(8588),
-       Me = je(4986),
-       ae = je(1426),
-       Re = je(8649),
-       ne = je(4982),
-       Ye = je(4978),
-       re = je(8699),
-       oe = je(8683);
-     async function Ke(ee) {
-       const Qe = await (0, Re.loadPageShaderPackCompiler)();
-       if (null === Qe) return {
- ... (7 more removed lines; see GitHub link above)
+   57762: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     class Lt {}
+     Lt.AUTOSAMPLERSUFFIX = "Sampler", Lt.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Lt.ALPHA_DISABLE = 0, Lt.ALPHA_ADD = 1, Lt.ALPHA_COMBINE = 2, Lt.ALPHA_SUBTRACT = 3, Lt.ALPHA_MULTIPLY = 4, Lt.ALPHA_MAXIMIZED = 5, Lt.ALPHA_ONEONE = 6, Lt.ALPHA_PREMULTIPLIED = 7, Lt.ALPH … [truncated]
+   },
+   57741: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Gt
+     });
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(41225),
+       bt = ht(45084),
+       Ut = ht(45055);
+ ... (210 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L29-L82` → after: `L232-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L232-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/337.js#L232-L349) · [Before (L29-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/337.js#L29-L82)

```diff
-     async function ie(ee, Qe) {
-       const je = await async function(ee) {
-         let {
-           packId: Qe,
-           sourceHash: je
-         } = ee;
-         try {
-           const ee = await fetch(`${ae.clientSideServerUrls.s3Url}/${(0,le.U)(Qe,je)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ee.ok) return console.error(`Failed to download shader pack ${Qe} (${ee.status})`), null;
-           const Me = await ee.json();
-           return "object" !== typeof Me || null === Me ? (console.error(`Shader pack ${Qe}'s source isn't an object`), null) : Me
-         } catch (Me) {
- ... (38 more removed lines; see GitHub link above)
+   },
+   57798: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt.e
+     });
+     var Lt = ht(45280);
+     (0, Lt.g)()
+   },
+   57743: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt.b
+     });
+     var Lt = ht(45304);
+     (0, Lt.e)()
+   },
+   45304: (tt, pt, ht) => {
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5-L24` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/338.js#L4-L11) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/338.js#L5-L24)

```diff
-   44946: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       FirebaseError: () => le.b,
-       SDK_VERSION: () => le.f,
-       _DEFAULT_ENTRY_NAME: () => le.j,
-       pRe: () => le.k,
-       _addOrOverwriteComponent: () => le.n,
-       _apps: () => le.o,
-       _clearComponents: () => le.r,
-       _components: () => le.v,
-       _getProvider: () => le.w,
-       _registerComponent: () => le.A,
-       _removeServiceInstance: () => le.C,
-       deleteApp: () => le.F,
-       getApp: () => le.I,
-       getApps: () => le.G,
- ... (4 more removed lines; see GitHub link above)
+   45312: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Bt,
+       f: () => Qt,
+       i: () => ot,
+       j: () => It,
+       m: () => qt,
+       o: () => it
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L27` → after: `L13-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L13-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/338.js#L13-L569) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/338.js#L26-L27)

```diff
-     var le = je(44953);
-     (0, le.T)("firebase", "9.23.0", "app")
+     var Lt = ht(44854),
+       Rt = ht(44923),
+       At = ht(41225),
+       bt = ht(44980),
+       Ut = ht(45318),
+       Gt = ht(45188),
+       et = ht(44877),
+       kt = ht(45179),
+       mt = ht(41251),
+       Tt = ht(45170),
+       Ot = ht(45164),
+       rt = ht(45205),
+       ft = ht(41278);
+     const Kt = {
+       effect: null,
+       subMesh: null
+ ... (541 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L5-L30)

```diff
-   44961: (ee, Qe, je) => {
-     je.d(Qe, {
-       A: () => oe,
-       B: () => ie,
-       D: () => He,
-       F: () => we,
-       H: () => Ne,
-       K: () => Fe,
-       M: () => me,
-       O: () => pe,
-       S: () => fe,
-       U: () => Pe,
-       W: () => ze,
-       Y: () => Be,
-       _: () => ce,
-       c: () => Ae,
- ... (10 more removed lines; see GitHub link above)
+   45327: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => vh
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L32-L132` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L8-L15) · [Before (L32-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L32-L132)

```diff
-     const le = function(ee) {
-         const Qe = [];
-         let je = 0;
-         for (let le = 0; le < ee.length; le++) {
-           let Me = ee.charCodeAt(le);
-           Me < 128 ? Qe[je++] = Me : Me < 2048 ? (Qe[je++] = Me >> 6 | 192, Qe[je++] = 63 & Me | 128) : 55296 === (64512 & Me) && le + 1 < ee.length && 56320 === (64512 & ee.charCodeAt(le + 1)) ? (Me = 65536 + ((1023 & Me) << 10) + (1023 & ee.charCodeAt(++le)), Qe[je++] = Me >> 1 … [truncated]
-         }
-         return Qe
-       },
-       Me = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (85 more removed lines; see GitHub link above)
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt);
+     const bt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       Ut = 3e3;
+ 
+     function Gt(tt) {
+       return tt.down && tt.inPlay && !tt.bound
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L134-L194` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L17-L23) · [Before (L134-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L134-L194)

```diff
-     const Re = function(ee) {
-         return function(ee) {
-           const Qe = le(ee);
-           return Me.encodeByteArray(Qe, !0)
-         }(ee).replace(/\./g, "")
-       },
-       ne = function(ee) {
-         try {
-           return Me.decodeString(ee, !0)
-         } catch (Qe) {
-           console.error("base64Decode failed: ", Qe)
-         }
-         return null
-       };
-     const Ye = () => function() {
-         if ("undefined" !== typeof self) return self;
- ... (45 more removed lines; see GitHub link above)
+ 
+     function et(tt, pt) {
+       let ht = 0,
+         Lt = tt.length;
+       for (; ht < Lt;) {
+         const Rt = ht + Lt >> 1;
+         tt[Rt].atMs <= pt ? ht = Rt + 1 : Lt = Rt
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L198-L199` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L28-L33) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L198-L199)

```diff
-     function we() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function kt(tt) {
+       let {
+         code: pt,
+         unbound: ht
+       } = tt;
+       return `${pt}:${ht}`
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L202-L203` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L36-L37) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L202-L203)

```diff
-     function fe() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(we())
+     function mt(tt, pt) {
+       return pt[1] - tt[1] || (tt[0] < pt[0] ? -1 : 1)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L206-L208` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L74-L79) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L206-L208)

```diff
-     function Ne() {
-       const ee = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof ee && void 0 !== ee.id
+     function Ot(tt) {
+       var pt;
+       const ht = Tt[tt];
+       if (void 0 !== ht) return ht;
+       const Lt = null !== (pt = /^(?:Key|Digit)(.)$/.exec(tt)) && void 0 !== pt ? pt : /^Numpad(.+)$/.exec(tt);
+       return null !== Lt ? tt.startsWith("Numpad") ? `Num ${Lt[1]}` : Lt[1] : tt
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L211-L212` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L86-L91) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L211-L212)

```diff
-     function Pe() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function qt(tt) {
+       const pt = Math.max(0, Math.floor(tt / 1e3)),
+         ht = Math.floor(pt / 3600),
+         Lt = Math.floor(pt % 3600 / 60),
+         Rt = String(pt % 60).padStart(2, "0");
+       return ht > 0 ? `${ht}:${String(Lt).padStart(2,"0")}:${Rt}` : `${Lt}:${Rt}`
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L215-L217` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L94-L95) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L215-L217)

```diff
-     function me() {
-       const ee = we();
-       return ee.indexOf("MSIE ") >= 0 || ee.indexOf("Trident/") >= 0
+     function ot(tt, pt) {
+       return getComputedStyle(tt).getPropertyValue(pt).trim()
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L220-L224` → after: `L98-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L98-L105) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L220-L224)

```diff
-     function pe() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (ee) {
-         return !1
+     function It(tt, pt) {
+       switch (tt.kind) {
+         case "note":
+           return tt.label;
+         case "hidden":
+           return pt.tabHidden;
+         default:
+           return pt[tt.kind]
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L228-L238` → after: `L109-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L109-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L109-L147) · [Before (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L228-L238)

```diff
-     function ce() {
-       return new Promise(((ee, Qe) => {
-         try {
-           let je = !0;
-           const le = "validate-browser-context-for-indexeddb-analytics-module",
-             Me = self.indexedDB.open(le);
-           Me.onsuccess = () => {
-             Me.result.close(), je || self.indexedDB.deleteDatabase(le), ee(!0)
-           }, Me.onupgradeneeded = () => {
-             je = !1
-           }, Me.onerror = () => {
+     function Qt(tt) {
+       let {
+         draw: pt,
+         className: ht
+       } = tt;
+       const Rt = (0, Lt.useRef)(null);
+       return (0, Lt.useEffect)((() => {
+         const tt = Rt.current,
+           ht = tt.getContext("2d");
+         if (null === pt || null === ht) return;
+         const {
+           clientWidth: Lt,
+           clientHeight: At
+         } = tt, bt = window.devicePixelRatio;
+         tt.width = Math.round(Lt * bt), tt.height = Math.round(At * bt), ht.setTransform(bt, 0, 0, bt, 0, 0), pt(ht, Lt, At, tt)
+       }), [pt]), (0, Kt.jsx)("canvas", {
+ ... (23 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L240` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L149-L154) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L240)

```diff
-             Qe((null === (ee = Me.error) || void 0 === ee ? void 0 : ee.message) || "")
+             Lt = requestAnimationFrame(At);
+             const Ut = (null !== (bt = pt.current) && void 0 !== bt ? bt : tt.getPositionMs()) / Math.max(1, tt.timeline.durationMs) * 100;
+             Ut !== Rt && (Rt = Ut, ht.current.style.setProperty("--brv-position", `${Ut}%`))
+           };
+           return At(), () => {
+             cancelAnimationFrame(Lt)
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L242-L243` → after: `L156-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L156-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L156-L163) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L242-L243)

```diff
-         } catch (je) {
-           Qe(je)
+         }), [tt])
+       }(pt, jt, Yt), (0, Lt.useEffect)((() => {
+         const tt = Yt.current,
+           pt = new ResizeObserver((() => {
+             Dt(tt.clientWidth)
+           }));
+         return pt.observe(tt), () => {
+           pt.disconnect()
```

#### 13. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L245` → after: `L165-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L165-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L165-L350) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L245)

```diff
-       }))
+       }), []);
+       const Xt = (0, Lt.useMemo)((() => 0 === Bt ? null : function(tt, pt, ht) {
+           const Lt = Math.max(1, Math.min(ht, Math.floor(pt.durationMs / rt))),
+             Rt = pt.durationMs / Lt,
+             At = new Array(Lt).fill(0);
+           for (const bt of tt) pt.contains(bt.atMs) && At[Math.min(Lt - 1, Math.floor(pt.toPosition(bt.atMs) / Rt))]++;
+           return {
+             bucketMs: Rt,
+             fps: At.map((tt => 0 === tt ? null : 1e3 * tt / Rt))
+           }
+         }(ht, Tt, Math.round(Bt))), [ht, Tt, Bt]),
+         st = pt.lowFps,
+         dt = (0, Lt.useMemo)((() => null === Xt ? null : (tt, pt, ht, Lt) => {
+           ! function(tt, pt, ht, Lt, Rt, At) {
+             tt.clearRect(0, 0, ht, Lt);
+             const bt = ht / pt.fps.length;
+ ... (170 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L248-L253` → after: `L364-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L364-L371) · [Before (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L248-L253)

```diff
-     function ve() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class Se extends Error {
-       constructor(ee, Qe, je) {
-         super(Qe), this.code = ee, this.customData = je, this.name = "FirebaseError", Object.setPrototypeOf(this, Se.prototype), Error.captureStackTrace && Error.captureStackTrace(this, he.prototype.create)
+     function Pt(tt) {
+       const pt = tt.filter((tt => tt.endMs > tt.startMs)).sort(((tt, pt) => tt.startMs - pt.startMs)),
+         ht = [];
+       for (const Lt of pt) {
+         const tt = ht.at(-1);
+         void 0 !== tt && Lt.startMs <= tt.endMs ? tt.endMs = Math.max(tt.endMs, Lt.endMs) : ht.push({
+           ...Lt
+         })
```

#### 15. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L257-L271` → after: `L376-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L376-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L376-L411) · [Before (L257-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L257-L271)

```diff
-       constructor(ee, Qe, je) {
-         this.service = ee, this.serviceName = Qe, this.errors = je
-       }
-       create(ee) {
-         const Qe = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           je = `${this.service}/${ee}`,
-           le = this.errors[ee],
-           Me = le ? function(ee, Qe) {
-             return ee.replace(Ge, ((ee, je) => {
-               const le = Qe[je];
-               return null != le ? String(le) : `<${je}?>`
-             }))
-           }(le, Qe) : "Error",
-           ae = `${this.serviceName}: ${Me} (${je}).`;
-         return new Se(je, ae, Qe)
+       constructor(tt) {
+         this.CK = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.CK = Pt(tt), this.positionStarts = [];
+         let pt = 0;
+         for (const ht of this.CK) this.positionStarts.push(pt), pt += ht.endMs - ht.startMs;
+         this.durationMs = pt
+       }
+       get startMs() {
+         var tt, pt;
+         return null !== (tt = null === (pt = this.CK[0]) || void 0 === pt ? void 0 : pt.startMs) && void 0 !== tt ? tt : 0
+       }
+       get endMs() {
+         var tt, pt;
+         return null !== (tt = null === (pt = this.CK.at(-1)) || void 0 === pt ? void 0 : pt.endMs) && void 0 !== tt ? tt : 0
+       }
+       toPosition(tt) {
+         for (let pt = 0; pt < this.CK.length; pt++) {
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L277-L279` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L416) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L277-L279)

```diff
-       for (const Qe in ee)
-         if (Object.prototype.hasOwnProperty.call(ee, Qe)) return !1;
-       return !0
+       return [...tt].sort(((tt, pt) => tt.startMs - pt.startMs))
```

#### 17. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L283-L292` → after: `L420-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L420-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L420-L496) · [Before (L283-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L283-L292)

```diff
-       if (ee === Qe) return !0;
-       const je = Object.keys(ee),
-         le = Object.keys(Qe);
-       for (const Me of je) {
-         if (!le.includes(Me)) return !1;
-         const je = ee[Me],
-           ae = Qe[Me];
-         if (te(je) && te(ae)) {
-           if (!ge(je, ae)) return !1
-         } else if (je !== ae) return !1
+       let ht = 1 / 0,
+         Lt = -1 / 0;
+       const Rt = tt => {
+         ht = Math.min(ht, tt), Lt = Math.max(Lt, tt)
+       };
+       for (const At of [...tt.videoSegments, ...tt.telemetryChunks]) Rt(At.startMs), Rt(At.endMs);
+       for (const At of tt.domEvents) Rt(pt.toEpoch(At.timestamp));
+       return ht < Lt ? {
+         startMs: ht,
+         endMs: Lt
+       } : {
+         startMs: 0,
+         endMs: 0
+       }
+     }
+     class vt {
+ ... (61 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L299-L300` → after: `L510-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L510-L535) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L299-L300)

```diff
-     function te(ee) {
-       return null !== ee && "object" === typeof ee
+     function ct(tt, pt, ht) {
+       return function(tt, pt) {
+         const ht = [];
+         for (const Lt of tt) {
+           let tt = Lt.startMs;
+           for (const Rt of pt) Rt.endMs <= tt || Rt.startMs >= Lt.endMs || (Rt.startMs > tt && ht.push({
+             startMs: tt,
+             endMs: Rt.startMs
+           }), tt = Math.max(tt, Rt.endMs));
+           tt < Lt.endMs && ht.push({
+             startMs: tt,
+             endMs: Lt.endMs
+           })
+         }
+         return ht
+       }(function(tt) {
+ ... (10 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L304-L308` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L539-L540) · [Before (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L304-L308)

```diff
-       const Qe = [];
-       for (const [je, le] of Object.entries(ee)) Array.isArray(le) ? le.forEach((ee => {
-         Qe.push(encodeURIComponent(je) + "=" + encodeURIComponent(ee))
-       })) : Qe.push(encodeURIComponent(je) + "=" + encodeURIComponent(le));
-       return Qe.length ? "&" + Qe.join("&") : ""
+       var pt, ht, Lt;
+       return tt.type === ut.b.IncrementalSnapshot ? Nt.has(null !== (ht = null === (Lt = tt.data) || void 0 === Lt ? void 0 : Lt.source) && void 0 !== ht ? ht : -1) : tt.type === ut.b.Custom && (null === (pt = tt.data) || void 0 === pt ? void 0 : pt.tag) === wt
```

#### 20. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L312-L318` → after: `L553-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L553-L561) · [Before (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L312-L318)

```diff
-       const Qe = {};
-       return ee.replace(/^\?/, "").split("&").forEach((ee => {
-         if (ee) {
-           const [je, le] = ee.split("=");
-           Qe[decodeURIComponent(je)] = decodeURIComponent(le)
-         }
-       })), Qe
+       var pt, ht;
+       const Lt = tt.data;
+       if (tt.type !== ut.b.IncrementalSnapshot || (null === Lt || void 0 === Lt ? void 0 : Lt.source) !== ut.e.MouseInteraction) return null;
+       const Rt = Et[null !== (pt = Lt.type) && void 0 !== pt ? pt : -1],
+         At = null !== Rt && void 0 !== Rt ? Rt : St[null !== (ht = Lt.type) && void 0 !== ht ? ht : -1];
+       return void 0 === At ? null : {
+         kind: 1 === Lt.pointerType ? "touch" : At,
+         change: void 0 === Rt ? -1 : 1
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L322-L325` → after: `L565-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L565-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L565-L601) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L322-L325)

```diff
-       const Qe = ee.indexOf("?");
-       if (!Qe) return "";
-       const je = ee.indexOf("#", Qe);
-       return ee.substring(Qe, je > 0 ? je : void 0)
+       var pt;
+       return tt.type === ut.b.IncrementalSnapshot && (null === (pt = tt.data) || void 0 === pt ? void 0 : pt.source) === ut.e.Scroll
+     }
+ 
+     function pp(tt, pt, ht) {
+       const Lt = [],
+         Rt = {},
+         At = (tt, pt) => {
+           const ht = Rt[tt];
+           void 0 !== ht && (Lt.push({
+             startMs: ht.sinceMs,
+             endMs: Math.min(pt, ht.sinceMs + 6e4)
+           }), delete Rt[tt])
+         };
+       let bt = 0;
+       const Ut = tt => {
+ ... (21 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L329-L330` → after: `L605-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L605-L623) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L329-L330)

```diff
-       const je = new Ue(ee, Qe);
-       return je.subscribe.bind(je)
+       const ht = [];
+       for (const bt of tt)
+         if (bt.type === ut.b.Custom) {
+           var Lt;
+           const tt = null === (Lt = bt.data) || void 0 === Lt ? void 0 : Lt.tag,
+             Rt = void 0 === tt ? void 0 : Vt[tt];
+           void 0 !== Rt && ht.push({
+             kind: Rt,
+             atMs: pt.toEpoch(bt.timestamp)
+           })
+         } else if (bt.type === ut.b.Plugin) {
+         var Rt, At;
+         const tt = bt.data;
+         "rrweb/console@1" !== (null === tt || void 0 === tt ? void 0 : tt.plugin) || "error" !== (null === (Rt = tt.payload) || void 0 === Rt ? void 0 : Rt.level) && "assert" !== (null === (At = tt.payload) || void 0 === At ? void 0 : At.level) || ht.push({
+           kind: "error",
+           atMs: pt.toEpoch(bt.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L334-L335` → after: `L628-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L628-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L628-L652) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L334-L335)

```diff
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Qe, this.task.then((() => {
-           ee(this)
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lp;
+         this.fetchUrls = tt, this.onUrls = pt, this.wallNowMs = ht, this.refreshableAfterMs = Lt, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = ht()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const tt = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         tt > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+         }), tt) : this.start(this.fetchUrls)
+       }
+       destroy() {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L337` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L654-L656) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L337)

```diff
-           this.error(ee)
+           console.error("Failed to refresh the replay's URLs.", tt), ht = !0
+         })).finally((() => {
+           this.inFlight = !1, ht && this.request()
```

#### 25. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L340-L342` → after: `L659-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L659-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L659-L708) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L340-L342)

```diff
-       next(ee) {
-         this.forEachObserver((Qe => {
-           Qe.next(ee)
+     }
+     class Ap {
+       constructor(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lp;
+         this.source = tt, this.description = pt, this.wallNowMs = ht, this.refreshableAfterMs = Lt, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(tt) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const pt = this.wallNowMs();
+         for (const ht of tt) this.entries.set(ht.sequence, {
+           urls: ht,
+           fetchedAtWallMs: pt
+         })
+       }
+       get(tt) {
+ ... (34 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L345-L373` → after: `L711-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L711-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L711-L751) · [Before (L345-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L345-L373)

```diff
-       error(ee) {
-         this.forEachObserver((Qe => {
-           Qe.error(ee)
-         })), this.close(ee)
-       }
-       complete() {
-         this.forEachObserver((ee => {
-           ee.complete()
-         })), this.close()
-       }
-       subscribe(ee, Qe, je) {
-         let le;
-         if (void 0 === ee && void 0 === Qe && void 0 === je) throw new Error("Missing Observer.");
-         le = function(ee, Qe) {
-           if ("object" !== typeof ee || null === ee) return !1;
-           for (const je of Qe)
- ... (13 more removed lines; see GitHub link above)
+     }
+     class bp {
+       constructor(tt, pt, ht, Lt) {
+         let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Lp;
+         this.load = pt, this.onLoaded = ht, this.onFailed = Lt, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = Up([]), this.hidden = [], this.destroyed = !1, this.chunks = [...tt].sort(((tt, pt) => tt.startMs - pt.startMs)).map((tt => ({
+           chunk: tt,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new Ap(Rt, "telemetry URLs", At, bt), this.urls.reset(kp(tt))
+       }
+       get telemetry() {
+         return this.merged
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L375-L376` → after: `L753-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L753-L758) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L375-L376)

```diff
-       unsubscribeOne(ee) {
-         void 0 !== this.observers && void 0 !== this.observers[ee] && (delete this.observers[ee], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       replaceUrls(tt) {
+         this.urls.reset(kp(tt));
+         for (const pt of this.chunks) {
+           const ht = tt.find((tt => tt.startMs === pt.chunk.startMs && tt.endMs === pt.chunk.endMs));
+           void 0 !== ht && (pt.chunk = ht, "failed" === pt.status && (pt.status = "idle"))
+         }
```

#### 28. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L378-L380` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L760-L761) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L378-L380)

```diff
-       forEachObserver(ee) {
-         if (!this.finalized)
-           for (let Qe = 0; Qe < this.observers.length; Qe++) this.sendOne(Qe, ee)
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
```

#### 29. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L382-L388` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L763-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L763-L775) · [Before (L382-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L382-L388)

```diff
-       sendOne(ee, Qe) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[ee]) try {
-             Qe(this.observers[ee])
-           } catch (je) {
-             "undefined" !== typeof console && console.error && console.error(je)
-           }
+       getUrl(tt) {
+         var pt;
+         if (void 0 === tt.sequence) return null !== (pt = tt.url) && void 0 !== pt ? pt : null;
+         const ht = this.urls.get(tt.sequence);
+         return "string" === typeof ht ? null : ht.url
+       }
+       startLoad(tt, pt, ht) {
+         tt.status = "loading", tt.attempts++, this.loading++, ht(pt).then((pt => {
+           this.destroyed || (tt.status = "loaded", tt.telemetry = pt, this.merge(), this.onLoaded())
+         })).catch((pt => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${tt.chunk.startMs}-${tt.chunk.endMs}.`, pt), tt.status = tt.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+           this.loading--
```

#### 30. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L391-L394` → after: `L778-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L778-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L778-L814) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L391-L394)

```diff
-       close(ee) {
-         this.finalized || (this.finalized = !0, void 0 !== ee && (this.finalError = ee), this.task.then((() => {
-           this.observers = void 0, this.onNoObservers = void 0
-         })))
+       merge() {
+         const tt = function(tt) {
+           const pt = [];
+           let ht = !1;
+           for (const Lt of tt) {
+             const tt = pt.at(-1);
+             if (null === Lt.telemetry) {
+               ht = !1;
+               continue
+             }
+             const Rt = Gp(Lt.telemetry, Lt.chunk);
+             void 0 !== tt && ht && Lt.chunk.startMs <= tt.endMs + 1e3 ? (tt.telemetry.push(Rt), tt.endMs = Lt.chunk.endMs) : (pt.push({
+               telemetry: [Rt],
+               endMs: Lt.chunk.endMs
+             }), ht = !0)
+           }
+ ... (21 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L398-L402` → after: `L818-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L818-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L818-L851) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L398-L402)

```diff
-     function qe() {}
-     const Je = 1e3,
-       We = 2,
-       Ce = 144e5,
-       ye = .5;
+     function Up(tt) {
+       return {
+         inputRecorded: tt.some((tt => tt.keys.length > 0)),
+         frames: tt.flatMap((tt => tt.frames)),
+         states: tt.flatMap((tt => tt.states)),
+         events: tt.flatMap((tt => tt.events)),
+         actions: tt.flatMap((tt => tt.actions)),
+         keys: tt.flatMap((tt => tt.keys))
+       }
+     }
+ 
+     function Gp(tt, pt) {
+       const {
+         actions: ht
+       } = tt;
+       return !tt.inputRecorded || ht.length > 0 && ht[0].atMs <= pt.startMs + 1 ? tt : {
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L405-L408` → after: `L854-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L854-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L854-L961) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L405-L408)

```diff
-       let Qe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : We;
-       const je = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Je) * Math.pow(Qe, ee),
-         le = Math.round(ye * je * (Math.random() - .5) * 2);
-       return Math.min(Ce, je + le)
+       return tt.flatMap((tt => {
+         let {
+           sequence: pt,
+           url: ht
+         } = tt;
+         return void 0 === pt || void 0 === ht ? [] : [{
+           sequence: pt,
+           url: ht
+         }]
+       }))
+     }
+ 
+     function mp(tt, pt) {
+       return tt < pt.startMs ? pt.startMs - tt : tt > pt.endMs ? 2 * (tt - pt.endMs) : 0
+     }
+     class Tp {
+ ... (92 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L412-L450` → after: `L965-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L965-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L965-L977) · [Before (L412-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L412-L450)

```diff
-       return ee && ee._delegate ? ee._delegate : ee
-     }
-   },
-   44953: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => ae.g,
-       f: () => KQ,
-       j: () => Ze,
-       k: () => jQ,
-       n: () => lQ,
-       o: () => eQ,
-       r: () => nQ,
-       v: () => QQ,
-       w: () => aQ,
-       A: () => MQ,
-       C: () => RQ,
- ... (23 more removed lines; see GitHub link above)
+       return pt => tt >= pt.startMs && tt < pt.endMs
+     }
+     class rp {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (tt, pt, ht) => {
+             let {
+               replayer: Lt
+             } = ht;
+             this.record(tt), pt && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Lt)
+             })))
+           }
```

#### 34. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L452-L456` → after: `L979-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L979-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L979-L1018) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L452-L456)

```diff
-         return Ne(ee[Qe])
-       },
-       set: (ee, Qe, je) => (ee[Qe] = je, !0),
-       has: (ee, Qe) => ee instanceof IDBTransaction && ("done" === Qe || "store" === Qe) || Qe in ee
-     };
+       }
+       settle(tt) {
+         const pt = tt.iframe.contentDocument;
+         if (null === pt || void 0 === pt || !pt.documentElement.classList.contains("rrweb-paused")) return;
+         const ht = tt.getMetaData().startTime + tt.getCurrentTime();
+         ! function(tt, pt, ht, Lt) {
+           for (const Rt of tt) {
+             const tt = Rt.effect,
+               At = ht.get(pt.getId(tt.target)),
+               bt = void 0 === At ? 1 / 0 : Lt - At,
+               Ut = Math.min(Math.max(bt, Number(Rt.currentTime)), Number(tt.getComputedTiming().endTime));
+             Number.isFinite(Ut) && (Rt.currentTime = Ut)
+           }
+         }(pt.getAnimations(), tt.getMirror(), this.addedAt, ht)
+       }
+       record(tt) {
+ ... (24 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L458-L468` → after: `L1020-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1020-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1020-L1031) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L458-L468)

```diff
-     function we(ee) {
-       return ee !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ne || (ne = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ee) ? function() {
-         for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
-         return ee.apply(Pe(this), je), Ne(Ye.get(this))
-       } : function() {
-         for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
-         return Ne(ee.apply(Pe(this), je))
-       } : function(Qe) {
-         for (var je = arguments.length, le = new Array(je > 1 ? je - 1 : 0), Me = 1; Me < je; Me++) le[Me - 1] = arguments[Me];
-         const ae = ee.call(Pe(this), Qe, ...le);
-         return oe.set(ae, Qe.sort ? Qe.sort() : [Qe]), Ne(ae)
+     function Cp(tt, pt) {
+       let {
+         hosts: ht
+       } = pt, Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Rt = tt.trim();
+       if (/[\\\u0000-\u001f]/.test(Rt)) return !1;
+       if (!Bp.test(Rt)) return !0;
+       let At;
+       try {
+         At = new URL(Rt.startsWith("//") ? `https:${Rt}` : Rt)
+       } catch {
+         return !1
```

#### 36. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L473-L489` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1046) · [Before (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L473-L489)

```diff
-       return "function" === typeof ee ? we(ee) : (ee instanceof IDBTransaction && function(ee) {
-         if (re.has(ee)) return;
-         const Qe = new Promise(((Qe, je) => {
-           const le = () => {
-               ee.removeEventListener("complete", Me), ee.removeEventListener("error", ae), ee.removeEventListener("abort", ae)
-             },
-             Me = () => {
-               Qe(), le()
-             },
-             ae = () => {
-               je(ee.error || new DOMException("AbortError", "AbortError")), le()
-             };
-           ee.addEventListener("complete", Me), ee.addEventListener("error", ae), ee.addEventListener("abort", ae)
-         }));
-         re.set(ee, Qe)
-       }(ee), Qe = ee, (Re || (Re = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ee => Qe instanceof ee)) ? new Proxy(ee, Ae) : ee);
- ... (1 more removed lines; see GitHub link above)
+       return Yp.test(tt.replace(op, '""'))
```

#### 37. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L493-L517` → after: `L1050-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1050-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1050-L1063) · [Before (L493-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L493-L517)

```diff
-       if (ee instanceof IDBRequest) return function(ee) {
-         const Qe = new Promise(((Qe, je) => {
-           const le = () => {
-               ee.removeEventListener("success", Me), ee.removeEventListener("error", ae)
-             },
-             Me = () => {
-               Qe(Ne(ee.result)), le()
-             },
-             ae = () => {
-               je(ee.error), le()
-             };
-           ee.addEventListener("success", Me), ee.addEventListener("error", ae)
-         }));
-         return Qe.then((Qe => {
-           Qe instanceof IDBCursor && Ye.set(Qe, ee)
-         })).catch((() => {})), ie.set(Qe, ee), Qe
- ... (9 more removed lines; see GitHub link above)
+       let pt = "between";
+       for (let ht = 0; ht < tt.length; ht++) {
+         const Lt = tt[ht];
+         if ("/" === Lt && "*" === tt[ht + 1]) {
+           if (ht = tt.indexOf("*/", ht + 2), -1 === ht) return "open";
+           ht++, pt = "between"
+         } else if ('"' === Lt || "'" === Lt) {
+           for (ht++; ht < tt.length && tt[ht] !== Lt && !/[\n\r\f]/.test(tt[ht]); ht++) "\\" === tt[ht] && ht++;
+           if (ht >= tt.length) return "open";
+           pt = "token"
+         } else "\\" === Lt ? (ht++, pt = "token") : ";" === Lt || "{" === Lt || "}" === Lt ? pt = "between" : /\s/.test(Lt) || (pt = "token")
+       }
+       return pt
+     }
```

#### 38. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L520-L532` → after: `L1066-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1066-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1066-L1072) · [Before (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L520-L532)

```diff
-       if (!(ee instanceof IDBDatabase) || Qe in ee || "string" !== typeof Qe) return;
-       if (ce.get(Qe)) return ce.get(Qe);
-       const je = Qe.replace(/FromIndex$/, ""),
-         le = Qe !== je,
-         Me = pe.includes(je);
-       if (!(je in (le ? IDBIndex : IDBObjectStore).prototype) || !Me && !me.includes(je)) return;
-       const ae = async function(ee) {
-         const Qe = this.transaction(ee, Me ? "readwrite" : "readonly");
-         let ae = Qe.store;
-         for (var Re = arguments.length, ne = new Array(Re > 1 ? Re - 1 : 0), Ye = 1; Ye < Re; Ye++) ne[Ye - 1] = arguments[Ye];
-         return le && (ae = ae.index(ne.shift())), (await Promise.all([ae[je](...ne), Me && Qe.done]))[0]
-       };
-       return ce.set(Qe, ae), ae
+       const ht = jp(tt, pt);
+       if (lp(ht) || "open" === Xp(ht)) return "";
+       if (!ht.includes("\\")) return ht;
+       const Lt = function(tt) {
+         return tt.replace(Qp, ((tt, pt, ht) => void 0 !== pt ? String.fromCodePoint(Math.min(parseInt(pt, 16), 1114111)) : null !== ht && void 0 !== ht ? ht : ""))
+       }(ht);
+       return jp(Lt, pt) !== Lt || lp(Lt) ? "" : ht
```

#### 39. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L616-L619` → after: `L1076-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1076-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1076-L1108) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L616-L619)

```diff
-       try {
-         ee.container.KV(Qe)
-       } catch (je) {
-         Fe.debug(`Component ${Qe.name} failed to register with FirebaseApp ${ee.name}`, je)
+       const ht = Ip.test(tt) ? sp(tt, pt) : tt;
+       return ht.split("/* rr_split */").every((tt => "between" === Xp(tt))) ? ht : ""
+     }
+ 
+     function Wp(tt, pt, ht) {
+       if ("string" === typeof pt) {
+         const Lt = tt.toLowerCase();
+         if (qp.has(Lt)) return null;
+         if (Kp.has(Lt)) return function(tt, pt) {
+           return tt.split(",").every((tt => {
+             const ht = tt.trim().split(/\s+/)[0];
+             return void 0 === ht || "" === ht || Cp(ht, pt)
+           }))
+         }(pt, ht) ? pt : null;
+         if (ip.has(Lt)) {
+           return pt.split(";").every((tt => Cp(tt, ht))) ? Wp("", pt, ht) : null
+ ... (17 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L624` → after: `L1114-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1114-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1114-L1125) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L624)

```diff
-       ee.container.addOrOverwriteComponent(Qe)
+       const ht = (tt, Lt) => {
+         if (null === tt || "object" !== typeof tt) return;
+         const Rt = tt;
+         if (pt(Rt, Lt), Array.isArray(Rt.childNodes))
+           for (const pt of Rt.childNodes) ht(pt, Rt.id)
+       };
+       for (const Lt of tt) {
+         const tt = Lt.data;
+         if (Lt.type === ut.b.FullSnapshot) ht(null === tt || void 0 === tt ? void 0 : tt.node, null);
+         else if (Lt.type === ut.b.IncrementalSnapshot && Array.isArray(null === tt || void 0 === tt ? void 0 : tt.adds))
+           for (const pt of tt.adds) ht(null === pt || void 0 === pt ? void 0 : pt.node, null === pt || void 0 === pt ? void 0 : pt.parentId)
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L628-L632` → after: `L1129-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1129-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1129-L1147) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L628-L632)

```diff
-       const Qe = ee.name;
-       if (QQ.has(Qe)) return Fe.debug(`There were multiple attempts to register component ${Qe}.`), !1;
-       QQ.set(Qe, ee);
-       for (const je of eQ.values()) jQ(je, ee);
-       return !0
+       const pt = new Set,
+         ht = [];
+       Pp(tt, ((tt, Lt) => {
+         let {
+           id: Rt,
+           tagName: At
+         } = tt;
+         "number" === typeof Rt && ("string" === typeof At && "style" === At.toLowerCase() && pt.add(Rt), ht.push({
+           id: Rt,
+           parentId: Lt
+         }))
+       }));
+       const Lt = new Set;
+       for (const {
+           id: Rt,
+           parentId: At
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L635-L639` → after: `L1176-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1176-L1180) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L635-L639)

```diff
-     function aQ(ee, Qe) {
-       const je = ee.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return je && je.triggerHeartbeat(), ee.container.getProvider(Qe)
+     function Hp(tt) {
+       const pt = tt.attributes,
+         ht = null === pt || void 0 === pt ? void 0 : pt.rel,
+         Lt = null === pt || void 0 === pt ? void 0 : pt.href;
+       return "link" === tt.tagName && "string" === typeof ht && ht.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Lt ? Lt : null
```

#### 43. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L642-L644` → after: `L1183-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1183-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1183-L1200) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L642-L644)

```diff
-     function RQ(ee, Qe) {
-       let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ze;
-       aQ(ee, Qe).clearInstance(je)
+     function Vp(tt) {
+       const pt = new Map;
+       Pp(tt, (tt => {
+         const ht = Hp(tt);
+         null !== ht && pt.set(tt.id, ht)
+       }));
+       const ht = new Map;
+       for (const Rt of tt) {
+         const tt = Rt.data;
+         if (Rt.type === ut.b.IncrementalSnapshot && (null === tt || void 0 === tt ? void 0 : tt.source) === ut.e.Mutation)
+           for (const Rt of null !== (Lt = tt.attributes) && void 0 !== Lt ? Lt : []) {
+             var Lt;
+             const tt = Rt.attributes._cssText,
+               At = pt.get(Rt.id);
+             "string" !== typeof tt || void 0 === At || ht.has(At) || ht.set(At, tt)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L647-L648` → after: `L1203-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1203-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1203-L1252) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L647-L648)

```diff
-     function nQ() {
-       QQ.clear()
+     function cp(tt, pt, ht) {
+       var Lt;
+       if ("string" === typeof tt) {
+         if (!pt) return tt;
+         const Lt = function(tt) {
+           return tt.replace(wp, "$1-webkit-mask-clip: $3; $2")
+         }(tt);
+         return null === ht.pointer ? Lt : function(tt, pt) {
+           return tt.replace(yp, (tt => tt.replace(Np, ((tt, ht, Lt) => {
+             const Rt = ht.toLowerCase(),
+               At = Fp[pt][Rt];
+             if (void 0 === Lt) return "none" === At ? Zp : vp;
+             const bt = Lt.toLowerCase();
+             return np[Rt].includes(bt) ? bt === At ? vp : Zp : tt
+           }))))
+         }(Lt, ht.pointer)
+ ... (34 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L650-L663` → after: `L1254-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1254-L1256) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L650-L663)

```diff
-     const YQ = {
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
-       rQ = new ae.d("app", "Firebase", YQ);
+     const zp = "brv-styles",
+       ap = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       Ep = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L665-L666` → after: `L1258-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1258-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1258-L1316) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L665-L666)

```diff
-       constructor(ee, Qe, je) {
-         this._isDeleted = !1, this._options = Object.assign({}, ee), this._config = Object.assign({}, Qe), this._name = Qe.name, this._automaticDataCollectionEnabled = Qe.automaticDataCollectionEnabled, this._container = je, this.container.KV(new le.f("app", (() => this), "PUBLIC … [truncated]
+       static create(tt, pt, ht, Lt, Rt, At, bt, Ut) {
+         if (!pt.some((tt => tt.type === ut.b.FullSnapshot))) return null;
+         const Gt = function(tt, pt) {
+           const ht = {
+             sheets: Vp(tt),
+             styleTextIds: gp(tt),
+             pointer: pt
+           };
+           return tt.map((tt => {
+             if (tt.type !== ut.b.FullSnapshot && tt.type !== ut.b.IncrementalSnapshot) return tt;
+             const pt = cp(tt.data, !1, ht);
+             return pt === tt.data ? tt : {
+               ...tt,
+               data: pt
+             }
+           }))
+ ... (43 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L668-L669` → after: `L1318-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1318-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1318-L1324) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       setSpeed(tt) {
+         this.replayer.setConfig({
+           speed: tt
+         })
+       }
+       invalidateCanvasRect() {
+         this.lastCanvasRectMs = -1 / 0
```

#### 48. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L671-L672` → after: `L1326-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1326-L1327) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(ee) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = ee
+       destroy() {
+         this.replayer.destroy()
```

#### 49. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L674-L675` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1329-L1330) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       domOffsetAt(tt) {
+         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(tt)) - this.firstDomMs)
```

#### 50. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L677-L678` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1332-L1334) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       checkDrift(tt) {
+         const pt = this.domOffsetAt(tt);
+         pt >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - pt) > 400 && this.replayer.play(pt)
```

#### 51. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L680-L681` → after: `L1336-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1336-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1336-L1346) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       placeVideoOverCanvas() {
+         const tt = this.replayer.iframe.contentDocument,
+           pt = null === tt ? null : function(tt, pt) {
+             for (const ht of pt) {
+               const pt = tt.querySelector(ht);
+               if (null !== pt) return pt
+             }
+             return null
+           }(tt, this.canvasSelectors),
+           ht = this.videoLayer.element;
+         null !== pt ? (ht.previousSibling !== pt && pt.after(ht), ht.style.display = "", ht.style.left = `${pt.offsetLeft}px`, ht.style.top = `${pt.offsetTop}px`, ht.style.width = `${pt.offsetWidth}px`, ht.style.height = `${pt.offsetHeight}px`) : ht.style.display = "none"
```

#### 52. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L683-L684` → after: `L1348-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1348-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1348-L1357) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L683-L684)

```diff
-       get container() {
-         return this._container
+     }
+     const Jp = {
+       width: 1280,
+       height: 720
+     };
+     class th {
+       constructor(tt, pt) {
+         this.root = tt, this.onViewportChanged = pt, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", tt.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(tt)
```

#### 53. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L686-L687` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1359-L1361) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       setViewport(tt) {
+         var pt;
+         null === tt || tt.width <= 0 || tt.height <= 0 || tt.width === (null === (pt = this.viewport) || void 0 === pt ? void 0 : pt.width) && tt.height === this.viewport.height || (this.viewport = tt, this.element.style.width = `${tt.width}px`, this.element.style.height = `${tt. … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L689-L690` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1363-L1364) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L689-L690)

```diff
-       set isDeleted(ee) {
-         this._isDeleted = ee
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
```

#### 55. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L692-L695` → after: `L1366-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1366-L1373) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw rQ.create("app-deleted", {
-           appName: this._name
-         })
+       fit() {
+         var tt;
+         const pt = null !== (tt = this.viewport) && void 0 !== tt ? tt : Jp,
+           ht = this.root.getBoundingClientRect(),
+           Lt = Math.min(ht.width / pt.width, ht.height / pt.height),
+           Rt = (ht.width - pt.width * Lt) / 2,
+           At = (ht.height - pt.height * Lt) / 2;
+         this.element.style.transform = `translate(${Rt}px, ${At}px) scale(${Lt})`
```

#### 56. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L698-L706` → after: `L1376-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1376-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1376-L1394) · [Before (L698-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L698-L706)

```diff
-     const KQ = "9.23.0";
- 
-     function iQ(ee) {
-       let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         je = ee;
-       if ("object" !== typeof Qe) {
-         Qe = {
-           name: Qe
-         }
+     class ph {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lp;
+         this.urls = void 0, this.urls = new Ap(tt, "video URLs", pt, ht)
+       }
+       reset(tt) {
+         this.urls.reset(tt.flatMap((tt => {
+           var pt;
+           return null !== (pt = function(tt) {
+             return "url" in tt ? null === tt.url ? null : {
+               sequence: tt.sequence,
+               url: tt.url
+             } : void 0 === tt.partUrls ? null : {
+               sequence: tt.sequence,
+               partUrls: tt.partUrls
+ ... (3 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L708-L722` → after: `L1396-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1396-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1396-L1405) · [Before (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L708-L722)

```diff
-       const Me = Object.assign({
-           name: Ze,
-           automaticDataCollectionEnabled: !1
-         }, Qe),
-         Re = Me.name;
-       if ("string" !== typeof Re || !Re) throw rQ.create("bad-app-name", {
-         appName: String(Re)
-       });
-       if (je || (je = (0, ae.z)()), !je) throw rQ.create("no-options");
-       const ne = eQ.get(Re);
-       if (ne) {
-         if ((0, ae.w)(je, ne.options) && (0, ae.w)(Me, ne.config)) return ne;
-         throw rQ.create("duplicate-app", {
-           appName: Re
-         })
+       get(tt) {
+         return this.urls.get(tt)
+       }
+       update(tt, pt, ht) {
+         this.urls.request(function(tt, pt, ht, Lt) {
+           return tt.filter((tt => tt.endMs > pt && tt.startMs < pt + ht && Lt(tt.sequence))).map((tt => tt.sequence))
+         }(tt, pt, 12e4 * Math.max(1, ht), (tt => this.urls.needs(tt))))
+       }
+       destroy() {
+         this.urls.destroy()
```

#### 58. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L729-L737` → after: `L1408-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1408-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1408-L1424) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L729-L737)

```diff
- 
-     function AQ() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ze;
-       const Qe = eQ.get(ee);
-       if (!Qe && ee === Ze && (0, ae.z)()) return iQ();
-       if (!Qe) throw rQ.create("no-app", {
-         appName: ee
-       });
-       return Qe
+     async function hh(tt, pt, ht) {
+       const Lt = [];
+       let Rt = tt.length,
+         At = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, tt.length)
+       }, (() => (async () => {
+         for (; At < Rt;) {
+           const Ut = At++;
+           try {
+             Lt[Ut] = await pt(tt[Ut], ht)
+           } catch (bt) {
+             if (ht.aborted) throw bt;
+             console.warn(`Replay video part ${Ut} failed to load; playing the parts before it.`, bt), Rt = Math.min(Rt, Ut)
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L740-L741` → after: `L1427-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1427-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1427-L1452) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L740-L741)

```diff
-     function wQ() {
-       return Array.from(eQ.values())
+     function Lh(tt) {
+       const pt = [];
+       let ht = 0;
+       for (const kt of tt) pt.push(ht), ht += kt.byteLength;
+       let Lt = 0;
+       const Rt = ht => {
+           for (; pt[Lt] > ht;) Lt--;
+           for (; Lt + 1 < pt.length && pt[Lt + 1] <= ht;) Lt++;
+           return tt[Lt][ht - pt[Lt]]
+         },
+         At = tt => Rt(tt) * 2 ** 24 + 65536 * Rt(tt + 1) + 256 * Rt(tt + 2) + Rt(tt + 3);
+       let bt = 0,
+         Ut = !1,
+         Gt = !1,
+         et = 0;
+       for (; bt + 8 <= ht;) {
+ ... (10 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L743-L745` → after: `L1454-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1454-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1454-L1459) · [Before (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L743-L745)

```diff
-     async function fQ(ee) {
-       const Qe = ee.name;
-       eQ.has(Qe) && (eQ.delete(Qe), await Promise.all(ee.container.getProviders().map((ee => ee.delete()))), ee.isDeleted = !0)
+     async function Rh(tt, pt) {
+       const ht = await fetch(tt, {
+         signal: pt
+       });
+       if (!ht.ok) throw new Error(`HTTP ${ht.status}`);
+       return ht.arrayBuffer()
```

#### 61. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L747-L761` → after: `L1461-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1461-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1461-L1493) · [Before (L747-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L747-L761)

```diff
- 
-     function NQ(ee, Qe, je) {
-       var Me;
-       let ae = null !== (Me = De[ee]) && void 0 !== Me ? Me : ee;
-       je && (ae += `-${je}`);
-       const Re = ae.match(/\s|\//),
-         ne = Qe.match(/\s|\//);
-       if (Re || ne) {
-         const ee = [`Unable to register library "${ae}" with version "${Qe}":`];
-         return Re && ee.push(`library name "${ae}" contains illegal characters (whitespace or "/")`), Re && ne && ee.push("and"), ne && ee.push(`version name "${Qe}" contains illegal characters (whitespace or "/")`), void Fe.warn(ee.join(" "))
-       }
-       MQ(new le.f(`${ae}-version`, (() => ({
-         library: ae,
-         version: Qe
-       })), "VERSION"))
+     class Ah {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rh,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         this.fetchPart = tt, this.capacity = pt, this.blobs = new Map
+       }
+       get(tt, pt) {
+         const ht = bh(tt, pt),
+           Lt = this.blobs.get(ht);
+         return void 0 === Lt ? null : (this.remember(ht, Lt), Lt)
+       }
+       async load(tt, pt, ht) {
+         const Lt = await hh(pt, this.fetchPart, ht),
+           Rt = function(tt) {
+             const pt = tt.map((tt => new Uint8Array(tt))),
+               ht = Lh(pt);
+ ... (17 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L765-L766` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1497) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L765-L766)

```diff
-       if (null !== ee && "function" !== typeof ee) throw rQ.create("invalid-log-argument");
-       (0, Me.l)(ee, Qe)
+       return `${tt}/${pt}`
```

#### 63. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L770` → after: `L1501-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1501-L1510) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L770)

```diff
-       (0, Me.h)(ee)
+       const pt = function(tt) {
+         return tt.map(((pt, ht) => {
+           const Lt = tt[ht + 1];
+           return void 0 === Lt ? pt.endMs : Math.min(pt.endMs, Lt.startMs)
+         }))
+       }(tt);
+       return tt.map(((tt, ht) => ({
+         ...tt,
+         endMs: pt[ht]
+       }))).filter((tt => tt.endMs > tt.startMs))
```

#### 64. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L775-L806` → after: `L1513-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1513-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1513-L1519) · [Before (L775-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L775-L806)

```diff
-     function vQ() {
-       return cQ || (cQ = function(ee, Qe) {
-         let {
-           blocked: je,
-           upgrade: le,
-           blocking: Me,
-           terminated: ae
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Re = indexedDB.open(ee, Qe),
-           ne = Ne(Re);
-         return le && Re.addEventListener("upgradeneeded", (ee => {
-           le(Ne(Re.result), ee.oldVersion, ee.newVersion, Ne(Re.transaction), ee)
-         })), je && Re.addEventListener("blocked", (ee => je(ee.oldVersion, ee.newVersion, ee))), ne.then((ee => {
-           ae && ee.addEventListener("close", (() => ae())), Me && ee.addEventListener("versionchange", (ee => Me(ee.oldVersion, ee.newVersion, ee)))
-         })).catch((() => {})), ne
-       }("firebase-heartbeat-database", 1, {
- ... (16 more removed lines; see GitHub link above)
+     function Gh(tt, pt) {
+       let ht = 0,
+         Lt = tt.length - 1;
+       for (; ht <= Lt;) {
+         const Rt = ht + Lt >> 1,
+           At = tt[Rt];
+         if (pt < At.startMs) Lt = Rt - 1;
```

#### 65. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L808-L811` → after: `L1521-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1521-L1522) · [Before (L808-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L808-L811)

```diff
-           const ee = rQ.create("idb-set", {
-             originalErrorMessage: null === je || void 0 === je ? void 0 : je.message
-           });
-           Fe.warn(ee.message)
+           if (!(pt >= At.endMs)) return At;
+           ht = Rt + 1
```

#### 66. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L816-L872` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1528-L1529) · [Before (L816-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L816-L872)

```diff
-     function hQ(ee) {
-       return `${ee.name}!${ee.options.appId}`
-     }
-     class GQ {
-       constructor(ee) {
-         this.container = ee, this._heartbeatsCache = null;
-         const Qe = this.container.getProvider("app").getImmediate();
-         this.bf = new gQ(Qe), this._heartbeatsCachePromise = this.bf.read().then((ee => (this._heartbeatsCache = ee, ee)))
-       }
-       async triggerHeartbeat() {
-         const ee = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           Qe = FQ();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== Qe && !this._heartbeatsCache.heartbeats.some((ee => ee.date === Qe))) return this._heartbeatsCache.heartbeats.push({
-           date: Qe,
-           agent: ee
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((ee => {
- ... (41 more removed lines; see GitHub link above)
+     function eh(tt, pt) {
+       return (pt - tt.startMs) / 1e3
```

#### 67. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L875-L927` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1532-L1533) · [Before (L875-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L875-L927)

```diff
-     function FQ() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class gQ {
-       constructor(ee) {
-         this.app = ee, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, ae.O)() && (0, ae._)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(ee) {
-             try {
-               const Qe = await vQ();
-               return await Qe.transaction(pQ).objectStore(pQ).get(hQ(ee))
- ... (37 more removed lines; see GitHub link above)
+     function kh(tt) {
+       return Math.max(.4, .1 * tt)
```

#### 68. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L931-L944` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1537-L1538) · [Before (L931-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L931-L944)

```diff
-       return (0, ae.n)(JSON.stringify({
-         version: 2,
-         heartbeats: ee
-       })).length
-     }
-     var BQ;
-     BQ = "", MQ(new le.f("platform-logger", (ee => new Se(ee)), "PRIVATE")), MQ(new le.f("heartbeat", (ee => new GQ(ee)), "PRIVATE")), NQ(he, Ge, BQ), NQ(he, Ge, "esm2017"), NQ("fire-js", "")
-   },
-   44955: (ee, Qe, je) => {
-     je.d(Qe, {
-       b: () => ne,
-       f: () => Me
-     });
-     var le = je(44961);
+       return Math.max(.0625, Math.min(16, tt))
+     }
```

#### 69. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L946-L956` → after: `L1540-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1540-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1540-L1560) · [Before (L946-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L946-L956)

```diff
-       constructor(ee, Qe, je) {
-         this.name = ee, this.instanceFactory = Qe, this.type = je, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(ee) {
-         return this.instantiationMode = ee, this
-       }
-       setMultipleInstances(ee) {
-         return this.multipleInstances = ee, this
-       }
-       setServiceProps(ee) {
-         return this.serviceProps = ee, this
+       constructor(tt, pt, ht, Lt, Rt, At, bt) {
+         this.still = pt, this.clock = ht, this.frameDurationS = Lt, this.wallNowMs = Rt, this.onLoadFailed = bt, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Ah, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = Uh(tt), this.segmentUrls = new ph(At), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(tt) {
+         var pt, ht;
+ ... (5 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L958-L959` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1562-L1564) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L958-L959)

```diff
-       setInstanceCreatedCallback(ee) {
-         return this.onInstanceCreated = ee, this
+       failedAt(tt) {
+         const pt = Gh(this.segments, tt);
+         return null !== pt && this.failed.has(pt.sequence)
```

#### 71. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L961-L965` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1566-L1568) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L961-L965)

```diff
-     }
-     const ae = "[DEFAULT]";
-     class Re {
-       constructor(ee, Qe) {
-         this.name = ee, this.container = Qe, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       replaceSegments(tt, pt) {
+         for (const ht of this.slots.values()) this.release(ht);
+         this.slots.clear(), this.failed.clear(), this.segments = Uh(tt), this.segmentUrls.reset(this.segments), this.still = pt
```

#### 72. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L967-L976` → after: `L1570-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1570-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1570-L1589) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L967-L976)

```diff
-       get(ee) {
-         const Qe = this.normalizeInstanceIdentifier(ee);
-         if (!this.instancesDeferred.has(Qe)) {
-           const ee = new le.c;
-           if (this.instancesDeferred.set(Qe, ee), this.isInitialized(Qe) || this.shouldAutoInitialize()) try {
-             const je = this.getOrInitializeService({
-               instanceIdentifier: Qe
-             });
-             je && ee.resolve(je)
-           } catch (je) {}
+       update(tt) {
+         var pt, ht;
+         this.segmentUrls.update(this.segments, tt, this.clock.speed);
+         const Lt = Gh(this.segments, tt),
+           Rt = function(tt, pt) {
+             const ht = tt.find((tt => tt.startMs > pt));
+             return void 0 === ht ? null : ht.startMs - pt <= ("parts" in ht ? 15e3 : 8e3) ? ht : null
+           }(this.segments, tt);
+         this.evictExcept([Lt, Rt, null !== (pt = null === (ht = this.shown) || void 0 === ht ? void 0 : ht.segment) && void 0 !== pt ? pt : null]), null !== Rt && this.getSlot(Rt), this.showStill(null === Lt ? function(tt, pt, ht) {
+           if (null === pt) return null;
+           const Lt = tt.at(-1);
+           return void 0 === Lt ? ht >= pt.atMs - 1e4 ? pt : null : ht >= Lt.endMs && Math.abs(pt.atMs - Lt.endMs) <= 1e4 ? pt : null
+         }(this.segments, this.still, tt) : null);
+         const At = null === Lt ? null : this.getSlot(Lt);
+         if (null !== At) {
+           this.sync(At, eh(At.segment, tt)), At.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !At.video.seeking && this.show(At);
+ ... (4 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L980-L994` → after: `L1592-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1592-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1592-L1605) · [Before (L980-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L980-L994)

```diff
-       getImmediate(ee) {
-         var Qe;
-         const je = this.normalizeInstanceIdentifier(null === ee || void 0 === ee ? void 0 : ee.identifier),
-           le = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.optional) && void 0 !== Qe && Qe;
-         if (!this.isInitialized(je) && !this.shouldAutoInitialize()) {
-           if (le) return null;
-           throw Error(`Service ${this.name} is not available`)
-         }
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: je
-           })
-         } catch (Me) {
-           if (le) return null;
-           throw Me
+       getSyncStats() {
+         const {
+           frames: tt,
+           sumAbsDriftMs: pt,
+           maxAbsDriftMs: ht,
+           withinOneFrame: Lt,
+           seeks: Rt
+         } = this.stats;
+         return {
+           frames: tt,
+           meanAbsDriftMs: 0 === tt ? 0 : pt / tt,
+           maxAbsDriftMs: ht,
+           withinOneFrame: 0 === tt ? 1 : Lt / tt,
+           seeks: Rt
```

#### 74. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L997-L1019` → after: `L1608-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1608-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1608-L1614) · [Before (L997-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L997-L1019)

```diff
-       getComponent() {
-         return this.component
-       }
-       setComponent(ee) {
-         if (ee.name !== this.name) throw Error(`Mismatching Component ${ee.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = ee, this.shouldAutoInitialize()) {
-           if (function(ee) {
-               return "EAGER" === ee.instantiationMode
-             }(ee)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: ae
-             })
-           } catch (Qe) {}
-           for (const [ee, je] of this.instancesDeferred.entries()) {
-             const le = this.normalizeInstanceIdentifier(ee);
- ... (7 more removed lines; see GitHub link above)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
```

#### 75. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1022-L1031` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1617-L1618) · [Before (L1022-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1022-L1031)

```diff
-       clearInstance() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ae;
-         this.instancesDeferred.delete(ee), this.instancesOptions.delete(ee), this.instances.delete(ee)
-       }
-       async delete() {
-         const ee = Array.from(this.instances.values());
-         await Promise.all([...ee.filter((ee => "INTERNAL" in ee)).map((ee => ee.INTERNAL.delete())), ...ee.filter((ee => "_delete" in ee)).map((ee => ee._delete()))])
-       }
-       isComponentSet() {
-         return null != this.component
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 76. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1033-L1035` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1620-L1622) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1033-L1035)

```diff
-       isInitialized() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ae;
-         return this.instances.has(ee)
+       destroy() {
+         for (const tt of this.slots.values()) this.release(tt);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 77. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1037-L1042` → after: `L1624-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1624-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1624-L1628) · [Before (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1037-L1042)

```diff
-       getOptions() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ae;
-         return this.instancesOptions.get(ee) || {}
-       }
-       initialize() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       sync(tt, pt) {
+         const {
+           video: ht
+         } = tt;
+         if (ht.seeking) return;
```

#### 78. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1044-L1050` → after: `L1630-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1630-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1630-L1665) · [Before (L1044-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1044-L1050)

```diff
-           options: Qe = {}
-         } = ee, je = this.normalizeInstanceIdentifier(ee.instanceIdentifier);
-         if (this.isInitialized(je)) throw Error(`${this.name}(${je}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const le = this.getOrInitializeService({
-           instanceIdentifier: je,
-           options: Qe
+           playing: Lt,
+           speed: Rt
+         } = this.clock, At = Lt && Rt < 16, bt = function(tt) {
+           let {
+             targetS: pt,
+             currentS: ht,
+             playing: Lt,
+             speed: Rt,
+             frameDurationS: At
+           } = tt;
+           const bt = ht - pt;
+           if (!Lt) return Math.abs(bt) > At / 2 ? {
+             kind: "seek",
+             mediaTimeS: pt
+           } : {
+             kind: "none"
+ ... (20 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1052-L1055` → after: `L1667-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1667-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1667-L1708) · [Before (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1052-L1055)

```diff
-         for (const [Me, ae] of this.instancesDeferred.entries()) {
-           je === this.normalizeInstanceIdentifier(Me) && ae.resolve(le)
-         }
-         return le
+         if ("seek" === bt.kind) {
+           const pt = this.seekLatencyS * Rt,
+             Ut = Lt ? At ? Math.min(pt, kh(Rt) / 2) : pt : 0;
+           tt.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, At && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), ht.currentTime = Math.max(0, bt.mediaTimeS + Ut)
+         } else "rate" === bt.kind && Math.abs(ht.playbackRate - bt.playbackRate) > .001 && (ht.playbackRate = bt.playbackRate);
+         At && ht.paused && ht.currentTime < ht.duration ? (ht.playbackRate = mh(Rt), ht.play().catch((tt => {
+           console.warn("Replay video refused to play.", tt)
+         }))) : At || ht.paused || ht.pause()
+       }
+       getSlot(tt) {
+         const pt = this.slots.get(tt.sequence);
+         if (void 0 !== pt) return pt;
+         const ht = "parts" in tt ? this.blobs.get(tt.sequence, tt.parts) : null,
+           Lt = null === ht ? this.segmentUrls.get(tt.sequence) : null;
+         if ("pending" === Lt) return null;
+         if ("failed" === Lt) return this.failed.has(tt.sequence) || (console.error(`Replay video segment ${tt.sequence} has no URLs to load.`), this.markFailed(tt)), null;
+ ... (26 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1057-L1065` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1710-L1711) · [Before (L1057-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1057-L1065)

```diff
-       bK(ee, Qe) {
-         var je;
-         const le = this.normalizeInstanceIdentifier(Qe),
-           Me = null !== (je = this.onInitCallbacks.get(le)) && void 0 !== je ? je : new Set;
-         Me.add(ee), this.onInitCallbacks.set(le, Me);
-         const ae = this.instances.get(le);
-         return ae && ee(ae, le), () => {
-           Me.delete(ee)
-         }
+       playBlob(tt, pt) {
+         tt.objectUrl = URL.createObjectURL(pt), tt.video.src = tt.objectUrl
```

#### 81. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1067-L1072` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1713-L1714) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(ee, Qe) {
-         const je = this.onInitCallbacks.get(Qe);
-         if (je)
-           for (const Me of je) try {
-             Me(ee, Qe)
-           } catch (le) {}
+       markFailed(tt) {
+         this.failed.add(tt.sequence), this.onLoadFailed()
```

#### 82. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1074-L1084` → after: `L1716-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1716-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1716-L1722) · [Before (L1074-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1074-L1084)

```diff
-       getOrInitializeService(ee) {
-         let {
-           instanceIdentifier: Qe,
-           options: je = {}
-         } = ee, le = this.instances.get(Qe);
-         if (!le && this.component && (le = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (Me = Qe, Me === ae ? void 0 : Me),
-             options: je
-           }), this.instances.set(Qe, le), this.instancesOptions.set(Qe, je), this.invokeOnInitCallbacks(le, Qe), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, Qe, le)
-         } catch (Re) {}
+       showStill(tt) {
+         const pt = null !== tt && tt.url !== this.failedStillUrl ? tt : null;
+         null !== pt && this.stillImage.getAttribute("src") !== pt.url && (this.stillImage.src = pt.url);
+         const ht = null !== pt && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         ht !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", ht), this.stillShown = ht)
+       }
+       show(tt) {
```

#### 83. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1086` → after: `L1724-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1724-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1724-L1727) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1086)

```diff
-         return le || null
+         this.shown !== tt && (null === (pt = this.shown) || void 0 === pt || pt.video.classList.remove("brv-video-shown"), null === tt || void 0 === tt || tt.video.classList.add("brv-video-shown"), this.shown = tt)
+       }
+       evictExcept(tt) {
+         for (const [pt, ht] of this.slots) tt.includes(ht.segment) || (this.release(ht), this.slots.delete(pt))
```

#### 84. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1088-L1090` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1729-L1730) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ae;
-         return this.component ? this.component.multipleInstances ? ee : ae : ee
+       release(tt) {
+         this.shown === tt && (this.shown = null), tt.abort.abort(), tt.video.pause(), tt.video.removeAttribute("src"), tt.video.load(), tt.video.remove(), null !== tt.objectUrl && URL.revokeObjectURL(tt.objectUrl)
```

#### 85. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1092-L1093` → after: `L1732-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1732-L1756) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1092-L1093)

```diff
-       shouldAutoInitialize() {
-         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
+       watchFrames(tt) {
+         const {
+           video: pt
+         } = tt;
+         if ("function" !== typeof pt.requestVideoFrameCallback) return;
+         const ht = (Lt, Rt) => {
+           if (!this.slots.has(tt.segment.sequence)) return;
+           const At = pt.ownerDocument.defaultView,
+             bt = null === At ? 0 : At.performance.timeOrigin - performance.timeOrigin,
+             Ut = eh(tt.segment, this.clock.timeAtWall(Rt.expectedDisplayTime + bt)),
+             Gt = this.lastPresented,
+             et = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== Gt && Gt.slot === tt && et && this.clock.playing && Rt.mediaTime > Gt.mediaTimeS) {
+             const tt = Math.abs(function(tt, pt, ht) {
+               return ht < tt ? 1e3 * (ht - tt) : 1e3 * Math.max(0, ht - pt)
+             }(Gt.mediaTimeS, Rt.mediaTime, Gt.clockMediaTimeS));
+ ... (9 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1097-L1098` → after: `L1762-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1762-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1762-L1828) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1097-L1098)

```diff
-       constructor(ee) {
-         this.name = ee, this.providers = new Map
+       constructor(tt, pt) {
+         var ht, Lt, Rt, At, bt, Ut, Gt, et;
+         let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.Pm);
+           const tt = performance.now();
+           this.applySkips();
+           const pt = this.clock.timeMs();
+           this.annotations.update(pt, this.clock.speed), this.videoLayer.update(pt), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(pt)) : this.domLayer.update(pt, this.clock.playing, tt);
+           const ht = this.getState();
+           (null === this.lastState || function(tt, pt) {
+             return Object.keys(tt).some((ht => "positionMs" === ht ? Math.floor(tt.positionMs / 1e3) !== Math.floor(pt.positionMs / 1e3) : tt[ht] !== pt[ht]))
+           }(ht, this.lastState)) && this.emitState(ht)
+         };
+         const mt = () => performance.now();
+         this.lowFps = null !== (ht = kt.lowFps) && void 0 !== ht ? ht : 25;
+ ... (51 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1100-L1103` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1830-L1831) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1100-L1103)

```diff
-       KV(ee) {
-         const Qe = this.getProvider(ee.name);
-         if (Qe.isComponentSet()) throw new Error(`Component ${ee.name} has already been registered with ${this.name}`);
-         Qe.setComponent(ee)
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 88. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1105-L1106` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1833-L1834) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(ee) {
-         this.getProvider(ee.name).isComponentSet() && this.providers.delete(ee.name), this.KV(ee)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 89. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1108-L1111` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1836-L1837) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1108-L1111)

```diff
-       getProvider(ee) {
-         if (this.providers.has(ee)) return this.providers.get(ee);
-         const Qe = new Re(ee, this);
-         return this.providers.set(ee, Qe), Qe
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 90. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1113-L1114` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1839-L1840) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 91. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1116-L1156` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1842-L1843) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1116-L1156)

```diff
-     }
-   },
-   44967: (ee, Qe, je) => {
-     je.d(Qe, {
-       e: () => Me,
-       f: () => re,
-       h: () => oe,
-       l: () => Ke
-     });
-     const le = [];
-     var Me;
-     ! function(ee) {
-       ee[ee.DEBUG = 0] = "DEBUG", ee[ee.VERBOSE = 1] = "VERBOSE", ee[ee.INFO = 2] = "INFO", ee[ee.WARN = 3] = "WARN", ee[ee.ERROR = 4] = "ERROR", ee[ee.SILENT = 5] = "SILENT"
-     }(Me || (Me = {}));
-     const ae = {
-         debug: Me.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 92. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1158-L1159` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1845-L1846) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 93. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1161-L1163` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1848-L1849) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1161-L1163)

```diff
-       set logLevel(ee) {
-         if (!(ee in Me)) throw new TypeError(`Invalid value "${ee}" assigned to \`logLevel\``);
-         this._logLevel = ee
+       seekToPosition(tt) {
+         this.seekToTime(this.timeline.toTime(tt))
```

#### 94. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1165-L1166` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1851-L1852) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1165-L1166)

```diff
-       setLogLevel(ee) {
-         this._logLevel = "string" === typeof ee ? ae[ee] : ee
+       seekBy(tt) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + tt)
```

#### 95. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1168-L1169` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1854-L1855) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       stepFrame(tt) {
+         this.clock.pause(), this.seekBy(tt * Oh * 1e3)
```

#### 96. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1171-L1173` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1857-L1859) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1171-L1173)

```diff
-       set logHandler(ee) {
-         if ("function" !== typeof ee) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = ee
+       setSpeed(tt) {
+         var pt;
+         this.clock.setSpeed(tt), null === (pt = this.domLayer) || void 0 === pt || pt.setSpeed(tt), this.emit()
```

#### 97. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1175-L1176` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1861-L1862) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       setSkipInactive(tt) {
+         this.skipInactive = tt, this.emit()
```

#### 98. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1178-L1179` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1864-L1867) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1178-L1179)

```diff
-       set userLogHandler(ee) {
-         this._userLogHandler = ee
+       goToChapter(tt) {
+         const pt = this.clock.timeMs(),
+           ht = 1 === tt ? this.chapters.find((tt => tt.startMs > pt + 500)) : this.chapters.findLast((tt => tt.startMs < pt - 2e3));
+         void 0 !== ht && this.seekToTime(ht.startMs)
```

#### 99. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1181-L1183` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1869-L1871) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1181-L1183)

```diff
-       debug() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         this._userLogHandler && this._userLogHandler(this, Me.DEBUG, ...Qe), this._logHandler(this, Me.DEBUG, ...Qe)
+       destroy() {
+         var tt;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (tt = this.domLayer) || void 0 === tt || tt.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 100. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1185-L1187` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1873-L1874) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1185-L1187)

```diff
-       log() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         this._userLogHandler && this._userLogHandler(this, Me.VERBOSE, ...Qe), this._logHandler(this, Me.VERBOSE, ...Qe)
+       getNotice(tt) {
+         return this.annotations.isHiddenAt(tt) ? "tabHidden" : this.videoLayer.failedAt(tt) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(tt) ? "videoGap" : null : "nothingToShow"
```

#### 101. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1189-L1191` → after: `L1876-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1876-L1891) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1189-L1191)

```diff
-       info() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         this._userLogHandler && this._userLogHandler(this, Me.INFO, ...Qe), this._logHandler(this, Me.INFO, ...Qe)
+       applySkips() {
+         var tt;
+         if (!this.clock.playing) return;
+         const pt = this.clock.timeMs(),
+           ht = this.timeline.nextPlayableTime(pt);
+         if (null === ht) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const Lt = this.skipInactive ? this.annotations.inactiveRanges.find((tt => ht >= tt.startMs && ht < tt.endMs - 500)) : void 0,
+           Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.endMs) && void 0 !== tt ? tt : ht;
+         Rt !== pt && this.seekToTime(Rt)
+       }
+       seekToTime(tt) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, tt))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+       syncDom() {
+         var tt;
+         null === (tt = this.domLayer) || void 0 === tt || tt.sync(this.clock.timeMs(), this.clock.playing)
```

#### 102. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1193-L1195` → after: `L1893-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1893-L1894) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1193-L1195)

```diff
-       warn() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         this._userLogHandler && this._userLogHandler(this, Me.WARN, ...Qe), this._logHandler(this, Me.WARN, ...Qe)
+       emit() {
+         this.emitState(this.getState())
```

#### 103. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1197-L1199` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L1896-L1898) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1197-L1199)

```diff
-       error() {
-         for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
-         this._userLogHandler && this._userLogHandler(this, Me.ERROR, ...Qe), this._logHandler(this, Me.ERROR, ...Qe)
+       emitState(tt) {
+         this.lastState = tt;
+         for (const pt of this.listeners) pt(tt)
```

#### 104. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1204-L1205` → after: `L2109-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L2109-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L2109-L2111) · [Before (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1204-L1205)

```diff
-       le.forEach((Qe => {
-         Qe.setLogLevel(ee)
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === tt ? document.exitFullscreen() : tt.requestFullscreen()).catch((tt => {
+         console.warn("Couldn't toggle fullscreen.", tt)
```

#### 105. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1209-L1222` → after: `L2115-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L2115-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L2115-L2221) · [Before (L1209-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1209-L1222)

```diff
-     function Ke(ee, Qe) {
-       for (const je of le) {
-         let le = null;
-         Qe && Qe.level && (le = ae[Qe.level]), je.userLogHandler = null === ee ? null : function(Qe, je) {
-           for (var ae = arguments.length, Re = new Array(ae > 2 ? ae - 2 : 0), ne = 2; ne < ae; ne++) Re[ne - 2] = arguments[ne];
-           const Ye = Re.map((ee => {
-             if (null == ee) return null;
-             if ("string" === typeof ee) return ee;
-             if ("number" === typeof ee || "boolean" === typeof ee) return ee.toString();
-             if (ee instanceof Error) return ee.message;
-             try {
-               return JSON.stringify(ee)
-             } catch (Qe) {
-               return null
+     function jh(tt) {
+       let {
+         data: pt,
+         className: ht,
+         autoPlay: Rt = !1,
+         options: At,
+         labels: bt = Yh,
+         onController: Ut
+       } = tt;
+       const Gt = (0, Lt.useRef)(null),
+         et = (0, Lt.useRef)(null),
+         kt = (0, Lt.useRef)(At);
+       kt.current = At;
+       const mt = (0, Lt.useRef)(Rt);
+       mt.current = Rt;
+       const Tt = (0, Lt.useRef)(Ut);
+ ... (91 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1224-L1229` → after: `L2223-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L2223-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/339.js#L2223-L2430) · [Before (L1224-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/339.js#L1224-L1229)

```diff
-           })).filter((ee => ee)).join(" ");
-           je >= (null !== le && void 0 !== le ? le : Qe.logLevel) && ee({
-             level: Me[je].toLowerCase(),
-             message: Ye,
-             args: Re,
-             type: Qe.name
+           }(tt);
+           null !== pt && null !== Ot && null !== ft && (tt.preventDefault(), function(tt, pt, ht, Lt) {
+             switch (pt.type) {
+               case "togglePlay":
+                 tt.togglePlay();
+                 break;
+               case "seekBy":
+                 tt.seekBy(pt.deltaMs);
+                 break;
+               case "stepFrame":
+                 tt.stepFrame(pt.direction);
+                 break;
+               case "setSpeed":
+                 tt.setSpeed(pt.speed);
+                 break;
+               case "chapter":
+ ... (192 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (pj3onf.6e808522 → 8wx45.6e265ffb)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see pj3onf.340.e2b4f0aa.chunk.js.LICENSE.txt */
+ /*! For license information please see 8wx45.340.aefd9640.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L18` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L5-L10) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L5-L18)

```diff
-   44970: (ee, Qe, je) => {
-     je.r(Qe), je.d(Qe, {
-       getAnalytics: () => XQ,
-       getGoogleAnalyticsClientId: () => uQ,
-       initializeAnalytics: () => xQ,
-       isSupported: () => EQ,
-       logEvent: () => jj,
-       setAnalyticsCollectionEnabled: () => ej,
-       setConsent: () => lj,
-       setCurrentScreen: () => VQ,
-       setDefaultEventParameters: () => Qj,
-       setUserId: () => ZQ,
-       setUserProperties: () => DQ,
-       settings: () => kQ
+   45334: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Xb,
+       e: () => sb,
+       g: () => db,
+       k: () => eG
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L20-L37` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L12-L31) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L20-L37)

```diff
-     var le = je(44953),
-       Me = je(44967),
-       ae = je(44961),
-       Re = je(44955);
-     let ne, Ye;
-     const re = new WeakMap,
-       oe = new WeakMap,
-       Ke = new WeakMap,
-       ie = new WeakMap,
-       Ae = new WeakMap;
-     let we = {
-       get(ee, Qe, je) {
-         if (ee instanceof IDBTransaction) {
-           if ("done" === Qe) return oe.get(ee);
-           if ("objectStoreNames" === Qe) return ee.objectStoreNames || Ke.get(ee);
-           if ("store" === Qe) return je.objectStoreNames[1] ? void 0 : je.objectStore(je.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     var Lt, Rt = Object.defineProperty,
+       At = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? Rt(tt, pt, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: ht
+       }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht),
+       bt = Object.defineProperty,
+       Ut = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? bt(tt, pt, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: ht
+       }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht),
+       Gt = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(Gt || {});
+     const et = {
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L39-L41` → after: `L33-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L33-L40) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L39-L41)

```diff
-       set: (ee, Qe, je) => (ee[Qe] = je, !0),
-       has: (ee, Qe) => ee instanceof IDBTransaction && ("done" === Qe || "store" === Qe) || Qe in ee
-     };
+       kt = {
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
+       },
+       mt = {},
+       Tt = {};
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L44-L53` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L43-L67) · [Before (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L44-L53)

```diff
-       return ee !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Ye || (Ye = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ee) ? function() {
-         for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
-         return ee.apply(me(this), je), Pe(re.get(this))
-       } : function() {
-         for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
-         return Pe(ee.apply(me(this), je))
-       } : function(Qe) {
-         for (var je = arguments.length, le = new Array(je > 1 ? je - 1 : 0), Me = 1; Me < je; Me++) le[Me - 1] = arguments[Me];
-         const ae = ee.call(me(this), Qe, ...le);
-         return Ke.set(ae, Qe.sort ? Qe.sort() : [Qe]), Pe(ae)
+       if (mt[tt]) return mt[tt];
+       const pt = globalThis[tt],
+         ht = pt.prototype,
+         Lt = tt in et ? et[tt] : void 0,
+         Rt = Boolean(Lt && Lt.every((tt => {
+           var pt, Lt;
+           return Boolean(null == (Lt = null == (pt = Object.getOwnPropertyDescriptor(ht, tt)) ? void 0 : pt.get) ? void 0 : Lt.toString().includes("[native code]"))
+         }))),
+         At = tt in kt ? kt[tt] : void 0,
+         bt = Boolean(At && At.every((tt => {
+           var pt;
+           return "function" === typeof ht[tt] && (null == (pt = ht[tt]) ? void 0 : pt.toString().includes("[native code]"))
+         })));
+       if (Rt && bt && !globalThis.Zone) return mt[tt] = pt.prototype, pt.prototype;
+       try {
+         const Lt = document.createElement("iframe");
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L57-L74` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L72-L78) · [Before (L57-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L57-L74)

```diff
-     function Ne(ee) {
-       return "function" === typeof ee ? fe(ee) : (ee instanceof IDBTransaction && function(ee) {
-         if (oe.has(ee)) return;
-         const Qe = new Promise(((Qe, je) => {
-           const le = () => {
-               ee.removeEventListener("complete", Me), ee.removeEventListener("error", ae), ee.removeEventListener("abort", ae)
-             },
-             Me = () => {
-               Qe(), le()
-             },
-             ae = () => {
-               je(ee.error || new DOMException("AbortError", "AbortError")), le()
-             };
-           ee.addEventListener("complete", Me), ee.addEventListener("error", ae), ee.addEventListener("abort", ae)
-         }));
-         oe.set(ee, Qe)
- ... (2 more removed lines; see GitHub link above)
+     function ft(tt, pt, ht) {
+       var Lt, Rt;
+       const At = null == (Lt = rt[tt]) ? void 0 : Lt[ht];
+       if (At) return At.call(pt);
+       const bt = Ot(tt),
+         Ut = null == (Rt = Object.getOwnPropertyDescriptor(bt, ht)) ? void 0 : Rt.get;
+       return Ut ? ((rt[tt] || (rt[tt] = {}))[ht] = Ut, Ut.call(pt)) : pt[ht]
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L77-L97` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L82-L86) · [Before (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L77-L97)

```diff
-     function Pe(ee) {
-       if (ee instanceof IDBRequest) return function(ee) {
-         const Qe = new Promise(((Qe, je) => {
-           const le = () => {
-               ee.removeEventListener("success", Me), ee.removeEventListener("error", ae)
-             },
-             Me = () => {
-               Qe(Pe(ee.result)), le()
-             },
-             ae = () => {
-               je(ee.error), le()
-             };
-           ee.addEventListener("success", Me), ee.addEventListener("error", ae)
-         }));
-         return Qe.then((Qe => {
-           Qe instanceof IDBCursor && re.set(Qe, ee)
- ... (5 more removed lines; see GitHub link above)
+     function it(tt, pt, ht) {
+       const Lt = `${tt}.${String(ht)}`;
+       if (Kt[Lt]) return Kt[Lt].bind(pt);
+       const Rt = Ot(tt)[ht];
+       return "function" !== typeof Rt ? pt[ht] : (Kt[Lt] = Rt, Rt.bind(pt))
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L99-L136` → after: `L88-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L88-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L88-L134) · [Before (L99-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L99-L136)

```diff
-     const me = ee => Ae.get(ee);
-     const pe = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       ce = ["put", "add", "delete", "clear"],
-       ve = new Map;
- 
-     function Se(ee, Qe) {
-       if (!(ee instanceof IDBDatabase) || Qe in ee || "string" !== typeof Qe) return;
-       if (ve.get(Qe)) return ve.get(Qe);
-       const je = Qe.replace(/FromIndex$/, ""),
-         le = Qe !== je,
-         Me = ce.includes(je);
-       if (!(je in (le ? IDBIndex : IDBObjectStore).prototype) || !Me && !pe.includes(je)) return;
-       const ae = async function(ee) {
-         const Qe = this.transaction(ee, Me ? "readwrite" : "readonly");
-         let ae = Qe.store;
-         for (var Re = arguments.length, ne = new Array(Re > 1 ? Re - 1 : 0), Ye = 1; Ye < Re; Ye++) ne[Ye - 1] = arguments[Ye];
- ... (22 more removed lines; see GitHub link above)
+     let qt = Date.now;
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (qt = () => (new Date).getTime());
+     const ot = {
+       ownerDocument: function(tt) {
+         return ft("Node", tt, "ownerDocument")
+       },
+       childNodes: function(tt) {
+         return ft("Node", tt, "childNodes")
+       },
+       parentNode: function(tt) {
+         return ft("Node", tt, "parentNode")
+       },
+       parentElement: function(tt) {
+         return ft("Node", tt, "parentElement")
+       },
+       textContent: function(tt) {
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L138` → after: `L136-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L136-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L136-L160) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L138)

```diff
-       Le = new ae.d("installations", "Installations", ze);
+       querySelectorAll: function(tt, pt) {
+         return ft("Element", tt, "querySelectorAll")(pt)
+       },
+       nowTimestamp: qt,
+       mutationObserverCtor: function() {
+         return [Ot("MutationObserver").constructor, Tt.MutationObserver ?? (() => {})]
+       },
+       patch: function(tt, pt, ht) {
+         try {
+           if (!(pt in tt)) return () => {};
+           const Lt = tt[pt],
+             Rt = ht(Lt);
+           return "function" === typeof Rt && (Rt.prototype = Rt.prototype || {}, Object.defineProperties(Rt, {
+             __rrweb_original__: {
+               enumerable: !1,
+               value: Lt
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L141` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L163) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L141)

```diff
-       return ee instanceof ae.g && ee.code.includes("request-failed")
+       return tt.nodeType === tt.ELEMENT_NODE
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L145-L148` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L167-L168) · [Before (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L145-L148)

```diff
-       let {
-         projectId: Qe
-       } = ee;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${Qe}/installations`
+       const pt = tt && "host" in tt && "mode" in tt && ot.host(tt) || null;
+       return Boolean(pt && "shadowRoot" in pt && ot.shadowRoot(pt) === tt)
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L152-L167` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L172) · [Before (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L152-L167)

```diff
-       return {
-         token: ee.token,
-         requestStatus: 2,
-         expiresIn: (Qe = ee.expiresIn, Number(Qe.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var Qe
-     }
-     async function Je(ee, Qe) {
-       const je = (await Qe.json()).error;
-       return Le.create("request-failed", {
-         requestName: ee,
-         serverCode: je.code,
-         serverMessage: je.message,
-         serverStatus: je.status
-       })
+       return "[object ShadowRoot]" === Object.prototype.toString.call(tt)
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L171-L178` → after: `L176-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L176-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L176-L186) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L171-L178)

```diff
-       let {
-         apiKey: Qe
-       } = ee;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": Qe
-       })
+       try {
+         const ht = tt.rules || tt.cssRules;
+         if (!ht) return null;
+         let Lt = tt.href;
+         !Lt && tt.ownerNode && (Lt = tt.ownerNode.baseURI);
+         const Rt = Array.from(ht, (tt => Dt(tt, Lt))).join("");
+         return (pt = Rt).includes(" background-clip: text;") && !pt.includes(" -webkit-background-clip: text;") && (pt = pt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), pt
+       } catch (ht) {
+         return null
+       }
+       var pt
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L183-L188` → after: `L268-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L268-L276) · [Before (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L183-L188)

```diff
-         refreshToken: je
-       } = Qe;
-       const le = We(ee);
-       return le.append("Authorization", function(ee) {
-         return `${te} ${ee}`
-       }(je)), le
+         element: pt,
+         maskInputOptions: ht,
+         tagName: Lt,
+         type: Rt,
+         value: At,
+         maskInputFn: bt
+       } = tt, Ut = At || "";
+       const Gt = Rt && lt(Rt);
+       return (ht[Lt.toLowerCase()] || Gt && ht[Gt]) && (Ut = bt ? bt(Ut, pt) : "*".repeat(Ut.length)), Ut
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L190-L192` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L278-L280) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L190-L192)

```diff
-     async function ye(ee) {
-       const Qe = await ee();
-       return Qe.status >= 500 && Qe.status < 600 ? ee() : Qe
+ 
+     function lt(tt) {
+       return tt.toLowerCase()
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L196-L198` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L285-L286) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L196-L198)

```diff
-       return new Promise((Qe => {
-         setTimeout(Qe, ee)
-       }))
+       const pt = tt.type;
+       return tt.hasAttribute("data-rr-is-password") ? "password" : pt ? lt(pt) : null
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L202` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L289-L290) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L202)

```diff
-     function se() {
+     function dt(tt, pt) {
+       let ht;
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L204-L211` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L292) · [Before (L204-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L204-L211)

```diff
-         const ee = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(ee), ee[0] = 112 + ee[0] % 16;
-         const Qe = function(ee) {
-           const Qe = (je = ee, btoa(String.fromCharCode(...je)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var je;
-           return Qe.substr(0, 22)
-         }(ee);
-         return He.test(Qe) ? Qe : ""
+         ht = new URL(tt, pt ?? window.location.href)
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L213` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L294) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L213)

```diff
-         return ""
+         return null
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L218` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L326) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L218)

```diff
-       return `${ee.appName}!${ee.appId}`
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tt.replace(Zt, "") : tt.replace(vt, "$1")
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L223-L232` → after: `L330-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L330-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L330-L384) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L223-L232)

```diff
-       const je = be(ee);
-       Oe(je, Qe),
-         function(ee, Qe) {
-           const je = xe();
-           je && je.postMessage({
-             key: ee,
-             fid: Qe
-           });
-           Ee()
-         }(je, Qe)
+       return function(tt, pt) {
+         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Lt = Array.from(pt.childNodes),
+           Rt = [];
+         let At = 0;
+         if (Lt.length > 1 && tt && "string" === typeof tt) {
+           let pt = yt(tt, ht);
+           const bt = pt.length / tt.length;
+           for (let Ut = 1; Ut < Lt.length; Ut++)
+             if (Lt[Ut].textContent && "string" === typeof Lt[Ut].textContent) {
+               const Gt = yt(Lt[Ut].textContent, ht),
+                 et = 100;
+               let kt = 3;
+               for (; kt < Gt.length && (Gt[kt].match(/[a-zA-Z0-9]/) || -1 !== Gt.indexOf(Gt.substring(0, kt), 1)); kt++);
+               for (; kt < Gt.length; kt++) {
+                 let mt = Gt.substring(0, kt),
+ ... (39 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L236-L238` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L392) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L236-L238)

```diff
-       const je = de.get(ee);
-       if (je)
-         for (const le of je) le(Qe)
+       return pt && "" !== pt.trim() ? pp(tt, pt) : pt
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L242-L245` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L395-L396) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L242-L245)

```diff
-     function xe() {
-       return !Xe && "BroadcastChannel" in self && (Xe = new BroadcastChannel("[Firebase] FID Change"), Xe.onmessage = ee => {
-         Oe(ee.data.key, ee.data.fid)
-       }), Xe
+     function tp(tt) {
+       return Boolean("svg" === tt.tagName || tt.ownerSVGElement)
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L248-L249` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L399-L404) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L248-L249)

```diff
-     function Ee() {
-       0 === de.size && Xe && (Xe.close(), Xe = null)
+     function pp(tt, pt) {
+       let ht = St.get(tt);
+       if (ht || (ht = tt.createElement("a"), St.set(tt, ht)), pt) {
+         if (pt.startsWith("blob:") || pt.startsWith("data:")) return pt
+       } else pt = "";
+       return ht.setAttribute("href", pt), ht.href
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L254-L271` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L407-L415) · [Before (L254-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L254-L271)

```diff
-     function Ze() {
-       return ue || (ue = function(ee, Qe) {
-         let {
-           blocked: je,
-           upgrade: le,
-           blocking: Me,
-           terminated: ae
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Re = indexedDB.open(ee, Qe),
-           ne = Pe(Re);
-         return le && Re.addEventListener("upgradeneeded", (ee => {
-           le(Pe(Re.result), ee.oldVersion, ee.newVersion, Pe(Re.transaction))
-         })), je && Re.addEventListener("blocked", (() => je())), ne.then((ee => {
-           ae && ee.addEventListener("close", (() => ae())), Me && ee.addEventListener("versionchange", (() => Me()))
-         })).catch((() => {})), ne
-       }("firebase-installations-database", 1, {
- ... (2 more removed lines; see GitHub link above)
+     function hp(tt, pt, ht, Lt) {
+       return Lt ? "src" === ht || "href" === ht && ("use" !== pt || "#" !== Lt[0]) || "xlink:href" === ht && "#" !== Lt[0] || "background" === ht && ["table", "td", "th"].includes(pt) ? Jt(tt, Lt) : "srcset" === ht ? function(tt, pt) {
+         if ("" === pt.trim()) return pt;
+         let ht = 0;
+ 
+         function Lt(tt) {
+           let Lt;
+           const Rt = tt.exec(pt.substring(ht));
+           return Rt ? (Lt = Rt[0], ht += Lt.length, Lt) : ""
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L273-L280` → after: `L417-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L417-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L417-L444) · [Before (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L273-L280)

```diff
-       })), ue
-     }
-     async function De(ee, Qe) {
-       const je = be(ee),
-         le = (await Ze()).transaction(Ve, "readwrite"),
-         Me = le.objectStore(Ve),
-         ae = await Me.get(je);
-       return await Me.put(Qe, je), await le.done, ae && ae.fid === Qe.fid || ke(ee, Qe.fid), Qe
+         const Rt = [];
+         for (; Lt(Et), !(ht >= pt.length);) {
+           let At = Lt(zt);
+           if ("," === At.slice(-1)) At = Jt(tt, At.substring(0, At.length - 1)), Rt.push(At);
+           else {
+             let Lt = "";
+             At = Jt(tt, At);
+             let bt = !1;
+             for (;;) {
+               const tt = pt.charAt(ht);
+               if ("" === tt) {
+                 Rt.push((At + Lt).trim());
+                 break
+               }
+               if (bt) ")" === tt && (bt = !1);
+               else {
+ ... (12 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L282-L285` → after: `L446-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L446-L448) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L282-L285)

```diff
-     async function eQ(ee) {
-       const Qe = be(ee),
-         je = (await Ze()).transaction(Ve, "readwrite");
-       await je.objectStore(Ve).delete(Qe), await je.done
+ 
+     function Lp(tt, pt, ht) {
+       return ["video", "audio"].includes(tt) && "autoplay" === lt(pt)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L287-L293` → after: `L450-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L450-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L450-L458) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L287-L293)

```diff
-     async function QQ(ee, Qe) {
-       const je = be(ee),
-         le = (await Ze()).transaction(Ve, "readwrite"),
-         Me = le.objectStore(Ve),
-         ae = await Me.get(je),
-         Re = Qe(ae);
-       return void 0 === Re ? await Me.delete(je) : await Me.put(Re, je), await le.done, !Re || ae && ae.fid === Re.fid || ke(ee, Re.fid), Re
+ 
+     function Rp(tt, pt, ht) {
+       if (!tt) return !1;
+       if (tt.nodeType !== tt.ELEMENT_NODE) return !!ht && Rp(ot.parentNode(tt), pt, ht);
+       for (let Lt = tt.classList.length; Lt--;) {
+         const ht = tt.classList[Lt];
+         if (pt.test(ht)) return !0
+       }
+       return !!ht && Rp(ot.parentNode(tt), pt, ht)
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L295` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L460-L461) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L295)

```diff
-     async function jQ(ee) {
+ 
+     function Ap(tt, pt, ht, Lt) {
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L297-L318` → after: `L463-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L463-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L463-L604) · [Before (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L297-L318)

```diff
-       const je = await QQ(ee.appConfig, (je => {
-         const le = function(ee) {
-             const Qe = ee || {
-               fid: se(),
-               registrationStatus: 0
-             };
-             return aQ(Qe)
-           }(je),
-           Me = function(ee, Qe) {
-             if (0 === Qe.registrationStatus) {
-               if (!navigator.onLine) {
-                 return {
-                   installationEntry: Qe,
-                   registrationPromise: Promise.reject(Le.create("app-offline"))
-                 }
-               }
- ... (6 more removed lines; see GitHub link above)
+       if (It(tt)) {
+         if (Rt = tt, !ot.childNodes(Rt).length) return !1
+       } else {
+         if (null === ot.parentElement(tt)) return !1;
+         Rt = ot.parentElement(tt)
+       }
+       try {
+         if ("string" === typeof pt) {
+           if (Lt) {
+             if (Rt.closest(`.${pt}`)) return !0
+           } else if (Rt.classList.contains(pt)) return !0
+         } else if (Rp(Rt, pt, Lt)) return !0;
+         if (ht)
+           if (Lt) {
+             if (Rt.closest(ht)) return !0
+           } else if (Rt.matches(ht)) return !0
+ ... (126 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L320-L359` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L606) · [Before (L320-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L320-L359)

```diff
-                     const je = await async function(ee, Qe) {
-                       let {
-                         appConfig: je,
-                         heartbeatServiceProvider: le
-                       } = ee, {
-                         fid: Me
-                       } = Qe;
-                       const ae = Ue(je),
-                         Re = We(je),
-                         ne = le.getImmediate({
-                           optional: !0
-                         });
-                       if (ne) {
-                         const ee = await ne.getHeartbeatsHeader();
-                         ee && Re.append("x-firebase-client", ee)
-                       }
- ... (24 more removed lines; see GitHub link above)
+                     Vt.width = pt.naturalWidth, Vt.height = pt.naturalHeight, ct.drawImage(pt, 0, 0), it.rr_dataURL = Vt.toDataURL(et.type, et.quality)
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L361-L364` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L608-L609) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L361-L364)

```diff
-                     throw Te(je) && 409 === je.customData.serverCode ? await eQ(ee.appConfig) : await De(ee.appConfig, {
-                       fid: Qe.fid,
-                       registrationStatus: 0
-                     }), je
+                     if ("anonymous" !== pt.crossOrigin) return pt.crossOrigin = "anonymous", void(pt.complete && 0 !== pt.naturalWidth ? At() : pt.addEventListener("load", At));
+                     console.warn(`Cannot inline img src=${Lt}! Error: ${tt}`)
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L366-L369` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L611-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L611-L628) · [Before (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L366-L369)

```diff
-                 }(ee, je);
-               return {
-                 installationEntry: je,
-                 registrationPromise: le
+                   "anonymous" === pt.crossOrigin && (Rt ? it.crossOrigin = Rt : pt.removeAttribute("crossorigin"))
+                 };
+               pt.complete && 0 !== pt.naturalWidth ? At() : pt.addEventListener("load", At)
+             }
+             if (["audio", "video"].includes(Kt)) {
+               const pt = it;
+               pt.rr_mediaState = tt.paused ? "paused" : "played", pt.rr_mediaCurrentTime = tt.currentTime, pt.rr_mediaPlaybackRate = tt.playbackRate, pt.rr_mediaMuted = tt.muted, pt.rr_mediaLoop = tt.loop, pt.rr_mediaVolume = tt.volume
+             }
+             Ot || (tt.scrollLeft && (it.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (it.rr_scrollTop = tt.scrollTop));
+             if (ft) {
+               const {
+                 width: pt,
+                 height: ht
+               } = tt.getBoundingClientRect();
+               it = {
+                 class: it.class,
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L372-L376` → after: `L631-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L631-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L631-L644) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L372-L376)

```diff
-             return 1 === Qe.registrationStatus ? {
-               installationEntry: Qe,
-               registrationPromise: lQ(ee)
-             } : {
-               installationEntry: Qe
+             "iframe" !== Kt || Tt(it.src) || (tt.contentDocument || (it.rr_src = it.src), delete it.src);
+             let ot;
+             try {
+               customElements.get(Kt) && (ot = !0)
+             } catch (It) {}
+             return {
+               type: Gt.Element,
+               tagName: Kt,
+               attributes: it,
+               childNodes: [],
+               isSVG: tp(tt) || void 0,
+               needBlock: ft,
+               rootId: rt,
+               isCustom: ot
```

#### 35. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L396` → after: `L646-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L646-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L646-L694) · [Before (L378-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L378-L396)

```diff
-           }(ee, le);
-         return Qe = Me.registrationPromise, Me.installationEntry
-       }));
-       return "" === je.fid ? {
-         installationEntry: await Qe
-       } : {
-         installationEntry: je,
-         registrationPromise: Qe
-       }
-     }
-     async function lQ(ee) {
-       let Qe = await MQ(ee.appConfig);
-       for (; 1 === Qe.registrationStatus;) await Ie(100), Qe = await MQ(ee.appConfig);
-       if (0 === Qe.registrationStatus) {
-         const {
-           installationEntry: Qe,
- ... (3 more removed lines; see GitHub link above)
+           }(tt, {
+             doc: ht,
+             blockClass: Rt,
+             blockSelector: At,
+             inlineStylesheet: Ut,
+             maskInputOptions: et,
+             maskInputFn: mt,
+             dataURLOptions: Tt,
+             inlineImages: Ot,
+             recordCanvas: rt,
+             keepIframeSrcFn: ft,
+             newlyAddedElement: Kt,
+             rootId: qt
+           });
+         case tt.TEXT_NODE:
+           return function(tt, pt) {
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L402-L405` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L699) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L402-L405)

```diff
-       return QQ(ee, (ee => {
-         if (!ee) throw Le.create("installation-not-found");
-         return aQ(ee)
-       }))
+       return void 0 === tt || null === tt ? "" : tt.toLowerCase()
```

#### 37. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L409-L413` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L703-L715) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L409-L413)

```diff
-       return 1 === (Qe = ee).registrationStatus && Qe.registrationTime + Fe < Date.now() ? {
-         fid: ee.fid,
-         registrationStatus: 0
-       } : ee;
-       var Qe
+       return !0 === tt || "all" === tt ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === tt,
+         headMetaDescKeywords: "all" === tt,
+         headTitleMutations: "all" === tt
+       } : tt || {}
```

#### 38. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L415` → after: `L717-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L717-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L717-L743) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L415)

```diff
-     async function RQ(ee, Qe) {
+ 
+     function ep(tt, pt) {
+       const {
+         doc: ht,
+         mirror: Lt,
+         blockClass: Rt,
+         blockSelector: At,
+         maskTextClass: bt,
+         maskTextSelector: Ut,
+         skipChild: et = !1,
+         inlineStylesheet: kt = !0,
+         maskInputOptions: mt = {},
+         maskTextFn: Tt,
+         maskInputFn: Ot,
+         slimDOMOptions: rt,
+         dataURLOptions: ft = {},
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L417-L418` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L745-L747) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L417-L418)

```diff
-         appConfig: je,
-         heartbeatServiceProvider: le
+         needsMask: st
+       } = pt, {
+         preserveWhiteSpace: Wt = !0
```

#### 40. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L420-L432` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L749-L750) · [Before (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L420-L432)

```diff
-       const Me = function(ee, Qe) {
-           let {
-             fid: je
-           } = Qe;
-           return `${Ue(ee)}/${je}/authTokens:generate`
-         }(je, Qe),
-         ae = Ce(je, Qe),
-         Re = le.getImmediate({
-           optional: !0
-         });
-       if (Re) {
-         const ee = await Re.getHeartbeatsHeader();
-         ee && ae.append("x-firebase-client", ee)
+       if (!st) {
+         st = Ap(tt, bt, Ut, void 0 === st)
```

#### 41. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L434-L437` → after: `L752-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L752-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L752-L782) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L434-L437)

```diff
-       const ne = {
-           installation: {
-             sdkVersion: ge,
-             appId: je.appId
+       const ut = bp(tt, {
+         doc: ht,
+         mirror: Lt,
+         blockClass: Rt,
+         blockSelector: At,
+         needsMask: st,
+         inlineStylesheet: kt,
+         maskInputOptions: mt,
+         maskTextFn: Tt,
+         maskInputFn: Ot,
+         dataURLOptions: ft,
+         inlineImages: Kt,
+         recordCanvas: it,
+         keepIframeSrcFn: jt,
+         newlyAddedElement: lt,
+         cssCaptured: Xt
+ ... (15 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L439-L447` → after: `L784-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L784-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L784-L796) · [Before (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L439-L447)

```diff
-         },
-         Ye = {
-           method: "POST",
-           headers: ae,
-           body: JSON.stringify(ne)
-         },
-         re = await ye((() => fetch(Me, Ye)));
-       if (re.ok) {
-         return qe(await re.json())
+         }
+         return !1
+       }(ut, rt) || !Wt && ut.type === Gt.Text && !ut.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ht();
+       const gt = Object.assign(ut, {
+         id: Pt
+       });
+       if (Lt.add(tt, gt), -2 === Pt) return null;
+       qt && qt(tt);
+       let Ft = !et;
+       if (gt.type === Gt.Element) {
+         Ft = Ft && !gt.needBlock, delete gt.needBlock;
+         const pt = ot.shadowRoot(tt);
+         pt && Yt(pt) && (gt.isShadowHost = !0)
```

#### 43. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L449-L497` → after: `L798-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L798-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/340.js#L798-L832) · [Before (L449-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/340.js#L449-L497)

```diff
-       throw await Je("Generate Auth Token", re)
-     }
-     async function nQ(ee) {
-       let Qe, je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const le = await QQ(ee.appConfig, (le => {
-         if (!rQ(le)) throw Le.create("not-registered");
-         const Me = le.authToken;
-         if (!je && function(ee) {
-             return 2 === ee.requestStatus && ! function(ee) {
-               const Qe = Date.now();
-               return Qe < ee.creationTime || ee.creationTime + ee.expiresIn < Qe + Be
-             }(ee)
-           }(Me)) return le;
-         if (1 === Me.requestStatus) return Qe = async function(ee, Qe) {
-           let je = await YQ(ee.appConfig);
-           for (; 1 === je.authToken.requestStatus;) await Ie(100), je = await YQ(ee.appConfig);
- ... (33 more removed lines; see GitHub link above)
+       if ((gt.type === Gt.Document || gt.type === Gt.Element) && Ft) {
+         rt.headWhitespace && gt.type === Gt.Element && "head" === gt.tagName && (Wt = !1);
+         const pt = {
+           doc: ht,
+           mirror: Lt,
+           blockClass: Rt,
+           blockSelector: At,
+           needsMask: st,
+           maskTextClass: bt,
+           maskTextSelector: Ut,
+           skipChild: et,
+           inlineStylesheet: kt,
+           maskInputOptions: mt,
+           maskTextFn: Tt,
+           maskInputFn: Ot,
+           slimDOMOptions: rt,
+ ... (19 more added lines; see GitHub link above)
```
