# Changed — Bundle Modifications Report (Part 071 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `71 / 133` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 070](part-070.md) · [Part 072 →](part-072.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (223 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 60. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1389-L1417` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L497-L498) · [Before (L1389-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1389-L1417)

```diff
-         rangeBy(PP) {
-           let JP = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             RP = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: JP.column + 1,
-               line: JP.line
-             };
-           if (PP.word) {
-             let AP = this.toString(),
-               fP = AP.indexOf(PP.word); - 1 !== fP && (JP = this.positionInside(fP, AP), RP = this.positionInside(fP + PP.word.length, AP))
-           } else PP.start ? JP = {
- ... (13 more removed lines; see GitHub link above)
+         parse(tt, pt, ht) {
+           Ot.d.Parse((() => this), tt, pt, ht)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1419-L1420` → after: `L500-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L500-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L500-L688) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1419-L1420)

```diff
-         raw(PP, JP) {
-           return (new AP).raw(this, PP, JP)
+       }, (() => {
+         const Ot = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], bt = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], (0, Lt.h)(tt, null, pt, {
+           kind: "getter",
+           name: "func",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "func" in tt,
+             get: tt => tt.func
+           },
+           metadata: Ot
+         }, null, Kt), (0, Lt.h)(tt, null, ht, {
+           kind: "getter",
+           name: "backFunc",
+           static: !1,
+ ... (173 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1422-L1423` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L690-L691) · [Before (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         set useVertexPulling(pt) {
+           this._useVertexPulling !== pt && (this._useVertexPulling = pt, this.TAt(tt.MiscDirtyFlag))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1425-L1433` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L693-L694) · [Before (L1425-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1425-L1433)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let AP = this,
-               fP = !1;
-             for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-             for (let PP of JP) PP === this ? fP = !0 : fP ? (this.parent.insertAfter(AP, PP), AP = PP) : this.parent.insertBefore(AP, PP);
-             fP || this.remove()
-           }
-           return this
+         get _supportGlowLayer() {
+           return !1
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1435-L1438` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L696-L698) · [Before (L1435-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1435-L1438)

```diff
-         root() {
-           let PP = this;
-           for (; PP.parent && "document" !== PP.parent.type;) PP = PP.parent;
-           return PP
+         set _glowModeEnabled(tt) {}
+         get shaderLanguage() {
+           return this._shaderLanguage
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1440-L1478` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L700-L701) · [Before (L1440-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1440-L1478)

```diff
-         toJSON(PP, JP) {
-           let RP = {},
-             AP = null == JP;
-           JP = JP || new Map;
-           let fP = 0;
-           for (let sP in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, sP)) continue;
-             if ("parent" === sP || "proxyCache" === sP) continue;
-             let PP = this[sP];
-             if (Array.isArray(PP)) RP[sP] = PP.map((PP => "object" === typeof PP && PP.toJSON ? PP.toJSON(null, JP) : PP));
-             else if ("object" === typeof PP && PP.toJSON) RP[sP] = PP.toJSON(null, JP);
-             else if ("source" === sP) {
-               let AP = JP.get(PP.input);
-               null == AP && (AP = fP, JP.set(PP.input, fP), fP++), RP[sP] = {
-                 end: PP.end,
-                 inputId: AP,
- ... (23 more removed lines; see GitHub link above)
+         get canRenderToMRT() {
+           return !1
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1480-L1481` → after: `L703-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L703-L706) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         set alpha(pt) {
+           if (this._alpha === pt) return;
+           const ht = this._alpha;
+           this._alpha = pt, 1 !== ht && 1 !== pt || this.TAt(tt.MiscDirtyFlag + tt.PrePassDirtyFlag)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1483-L1522` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L708-L709) · [Before (L1483-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1483-L1522)

```diff
-       }
-       return YJ = SP, SP.default = SP, YJ
-     }
- 
-     function iR() {
-       if (mJ) return WJ;
-       mJ = 1;
-       let PP = YR();
-       class JP extends PP {
-         constructor(PP) {
-           PP && "undefined" !== typeof PP.value && "string" !== typeof PP.value && (PP = {
-             ...PP,
-             value: String(PP.value)
-           }), super(PP), this.type = "decl"
-         }
-         get variable() {
- ... (24 more removed lines; see GitHub link above)
+         get alpha() {
+           return this._alpha
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1524-L1569` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L711-L712) · [Before (L1524-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1524-L1569)

```diff
-       }, OJ
-     }
- 
-     function mR() {
-       if (oJ) return XJ;
-       oJ = 1;
-       let {
-         SourceMapConsumer: PP,
-         SourceMapGenerator: JP
-       } = xJ, {
-         existsSync: RP,
-         readFileSync: AP
-       } = xJ, {
-         dirname: fP,
-         join: sP
-       } = xJ;
- ... (30 more removed lines; see GitHub link above)
+         set backFaceCulling(pt) {
+           this._backFaceCulling !== pt && (this._backFaceCulling = pt, this.TAt(tt.TextureDirtyFlag))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1571-L1572` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L714-L715) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1571-L1572)

```diff
-         loadFile(PP) {
-           if (this.root = fP(PP), RP(PP)) return this.mapFile = PP, AP(PP, "utf-8").toString().trim()
+         get backFaceCulling() {
+           return this._backFaceCulling
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1574-L1597` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L717-L719) · [Before (L1574-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1574-L1597)

```diff
-         loadMap(RP, AP) {
-           if (!1 === AP) return !1;
-           if (AP) {
-             if ("string" === typeof AP) return AP;
-             if ("function" !== typeof AP) {
-               if (AP instanceof PP) return JP.fromSourceMap(AP).toString();
-               if (AP instanceof JP) return AP.toString();
-               if (this.isMap(AP)) return JSON.stringify(AP);
-               throw new Error("Unsupported previous source map format: " + AP.toString())
-             } {
-               let PP = AP(RP);
-               if (PP) {
-                 let JP = this.loadFile(PP);
-                 if (!JP) throw new Error("Unable to load previous source map: " + PP.toString());
-                 return JP
-               }
- ... (8 more removed lines; see GitHub link above)
+         set textureRepetitionMode(pt) {
+           const ht = Math.max(0, Math.min(0 | pt, 4));
+           this._textureRepetitionMode !== ht && (this._textureRepetitionMode = ht, this.TAt(tt.TextureDirtyFlag))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1599-L1600` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L721-L722) · [Before (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1599-L1600)

```diff
-         startWith(PP, JP) {
-           return !!PP && PP.substr(0, JP.length) === JP
+         get textureRepetitionMode() {
+           return this._textureRepetitionMode
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1602-L1603` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L724-L725) · [Before (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         set cullBackFaces(pt) {
+           this._cullBackFaces !== pt && (this._cullBackFaces = pt, this.TAt(tt.TextureDirtyFlag))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1605-L1704` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L727-L728) · [Before (L1605-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1605-L1704)

```diff
-       }
-       return XJ = SP, SP.default = SP, XJ
-     }
- 
-     function OR() {
-       if (cJ) return NJ;
-       cJ = 1;
-       let {
-         SourceMapConsumer: PP,
-         SourceMapGenerator: JP
-       } = xJ, {
-         fileURLToPath: RP,
-         pathToFileURL: AP
-       } = xJ, {
-         isAbsolute: fP,
-         resolve: sP
- ... (84 more removed lines; see GitHub link above)
+         get cullBackFaces() {
+           return this._cullBackFaces
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1706-L1730` → after: `L730-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L730-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L730-L741) · [Before (L1706-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1706-L1730)

```diff
-         mapResolve(PP) {
-           return /^\w+:\/\//.test(PP) ? PP : sP(this.map.consumer().sourceRoot || this.map.root || ".", PP)
-         }
-         origin(PP, JP, sP, SP) {
-           if (!this.map) return !1;
-           let GP, lP, wP = this.map.consumer(),
-             IP = wP.originalPositionFor({
-               column: JP,
-               line: PP
-             });
-           if (!IP.source) return !1;
-           "number" === typeof sP && (GP = wP.originalPositionFor({
-             column: SP,
-             line: sP
-           })), lP = fP(IP.source) ? AP(IP.source) : new URL(IP.source, this.map.consumer().sourceRoot || AP(this.map.mapFile));
-           let gP = {
- ... (9 more removed lines; see GitHub link above)
+         get blockDirtyMechanism() {
+           return this._blockDirtyMechanism
+         }
+         set blockDirtyMechanism(tt) {
+           this._blockDirtyMechanism !== tt && (this._blockDirtyMechanism = tt, tt || this.markDirty())
+         }
+         atomicMaterialsUpdate(tt) {
+           this.blockDirtyMechanism = !0;
+           try {
+             tt(this)
+           } finally {
+             this.blockDirtyMechanism = !1
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1735-L1740` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L744-L745) · [Before (L1735-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1735-L1740)

```diff
-         toJSON() {
-           let PP = {};
-           for (let JP of ["hasBOM", "css", "file", "id"]) null != this[JP] && (PP[JP] = this[JP]);
-           return this.map && (PP.map = {
-             ...this.map
-           }, PP.map.consumerCache && (PP.map.consumerCache = void 0)), PP
+         get hasRenderTargetTextures() {
+           return this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._eventInfo.hasRenderTargetTextures
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1742-L1743` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L747-L748) · [Before (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         set onDispose(tt) {
+           this._onDisposeObserver && this.iJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.iJ.add(tt)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1745-L1778` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L750-L751) · [Before (L1745-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1745-L1778)

```diff
-       }
-       return NJ = vP, vP.default = vP, GP && GP.registerInput && GP.registerInput(vP), NJ
-     }
- 
-     function rR() {
-       if (kJ) return FJ;
-       kJ = 1;
-       let {
-         SourceMapConsumer: PP,
-         SourceMapGenerator: JP
-       } = xJ, {
-         dirname: RP,
-         relative: AP,
-         resolve: fP,
-         sep: sP
-       } = xJ, {
- ... (18 more removed lines; see GitHub link above)
+         get onBindObservable() {
+           return this._onBindObservable || (this._onBindObservable = new bt.c), this._onBindObservable
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1780-L1794` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L753-L754) · [Before (L1780-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let PP;
-               for (let JP = this.root.nodes.length - 1; JP >= 0; JP--) PP = this.root.nodes[JP], "comment" === PP.type && 0 === PP.text.indexOf("# sourceMappingURL=") && this.root.removeChild(JP)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), wP && lP && this.isMap()) return this.generateMap();
-           {
-             let PP = "";
-             return this.stringify(this.root, (JP => {
-               PP += JP
-             })), [PP]
-           }
+         set onBind(tt) {
+           this._onBindObserver && this.onBindObservable.remove(this._onBindObserver), this._onBindObserver = this.onBindObservable.add(tt)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1796-L1845` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L756-L757) · [Before (L1796-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1796-L1845)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let PP = this.previous()[0].consumer();
-             PP.file = this.outputFile(), this.map = JP.fromSourceMap(PP, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new JP({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
- ... (34 more removed lines; see GitHub link above)
+         get onUnBindObservable() {
+           return this._onUnBindObservable || (this._onUnBindObservable = new bt.c), this._onUnBindObservable
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1847-L1903` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L759-L760) · [Before (L1847-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1847-L1903)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((PP => PP.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let PP = this.mapOpts.annotation;
-           return ("undefined" === typeof PP || !0 === PP) && (!this.previous().length || this.previous().some((PP => PP.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((PP => PP.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (41 more removed lines; see GitHub link above)
+         get onEffectCreatedObservable() {
+           return this._onEffectCreatedObservable || (this._onEffectCreatedObservable = new bt.c), this._onEffectCreatedObservable
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1905-L1906` → after: `L762-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L762-L763) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1905-L1906)

```diff
-         sourcePath(PP) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(PP.source.input.from) : this.toUrl(this.path(PP.source.input.from))
+         set alphaMode(tt) {
+           this._alphaMode[0] = tt
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1908-L1909` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L765-L766) · [Before (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1908-L1909)

```diff
-         toBase64(PP) {
-           return Buffer ? Buffer.from(PP).toString("base64") : window.btoa(unescape(encodeURIComponent(PP)))
+         get alphaMode() {
+           return this._alphaMode[0]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1911-L1918` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L768-L769) · [Before (L1911-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1911-L1918)

```diff
-         toFileUrl(PP) {
-           let JP = this.memoizedFileURLs.get(PP);
-           if (JP) return JP;
-           if (SP) {
-             let JP = SP(PP).toString();
-             return this.memoizedFileURLs.set(PP, JP), JP
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get alphaModes() {
+           return this._alphaMode
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1920-L1925` → after: `L771-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L771-L773) · [Before (L1920-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1920-L1925)

```diff
-         toUrl(PP) {
-           let JP = this.memoizedURLs.get(PP);
-           if (JP) return JP;
-           "\\" === sP && (PP = PP.replace(/\\/g, "/"));
-           let RP = encodeURI(PP).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(PP, RP), RP
+         setAlphaMode(pt) {
+           let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           this._alphaMode[ht] !== pt && (this._alphaMode[ht] = pt, this.TAt(tt.TextureDirtyFlag))
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1927-L1936` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L775-L776) · [Before (L1927-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1927-L1936)

```diff
-       }
-     }
- 
-     function XR() {
-       if (eJ) return qJ;
-       eJ = 1;
-       let PP = YR();
-       class JP extends PP {
-         constructor(PP) {
-           super(PP), this.type = "comment"
+         set needDepthPrePass(tt) {
+           this._needDepthPrePass !== tt && (this._needDepthPrePass = tt, this._needDepthPrePass && (this.checkReadyOnEveryCall = !0))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L1938-L1998` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L778-L779) · [Before (L1938-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L1938-L1998)

```diff
-       }
-       return qJ = JP, JP.default = JP, qJ
-     }
- 
-     function oR() {
-       if (KJ) return dJ;
-       KJ = 1;
-       let PP, JP, RP, AP, {
-           isClean: fP,
-           my: sP
-         } = TR(),
-         SP = iR(),
-         GP = XR(),
-         lP = YR();
- 
-       function wP(PP) {
- ... (45 more removed lines; see GitHub link above)
+         get needDepthPrePass() {
+           return this._needDepthPrePass
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2000-L2047` → after: `L781-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L781-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L781-L796) · [Before (L2000-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2000-L2047)

```diff
-         index(PP) {
-           return "number" === typeof PP ? PP : (PP.proxyOf && (PP = PP.proxyOf), this.proxyOf.nodes.indexOf(PP))
-         }
-         insertAfter(PP, JP) {
-           let RP, AP = this.index(PP),
-             fP = this.normalize(JP, this.proxyOf.nodes[AP]).reverse();
-           AP = this.index(PP);
-           for (let sP of fP) this.proxyOf.nodes.splice(AP + 1, 0, sP);
-           for (let sP in this.indexes) RP = this.indexes[sP], AP < RP && (this.indexes[sP] = RP + fP.length);
-           return this.markDirty(), this
-         }
-         insertBefore(PP, JP) {
-           let RP, AP = this.index(PP),
-             fP = 0 === AP && "prepend",
-             sP = this.normalize(JP, this.proxyOf.nodes[AP], fP).reverse();
-           AP = this.index(PP);
- ... (32 more removed lines; see GitHub link above)
+         get isPrePassCapable() {
+           return !1
+         }
+         set fogEnabled(pt) {
+           this._fogEnabled !== pt && (this._fogEnabled = pt, this.TAt(tt.MiscDirtyFlag))
+         }
+         get fogEnabled() {
+           return this._fogEnabled
+         }
+         get wireframe() {
+           switch (this._fillMode) {
+             case tt.WireFrameFillMode:
+             case tt.LineListDrawMode:
+             case tt.LineLoopDrawMode:
+             case tt.LineStripDrawMode:
+               return !0
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2049-L2081` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L798) · [Before (L2049-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2049-L2081)

```diff
-           return this.markDirty(), this
-         }
-         push(PP) {
-           return PP.parent = this, this.proxyOf.nodes.push(PP), this
-         }
-         removeAll() {
-           for (let PP of this.proxyOf.nodes) PP.parent = void 0;
-           return this.proxyOf.nodes = [], this.markDirty(), this
-         }
-         removeChild(PP) {
-           let JP;
-           PP = this.index(PP), this.proxyOf.nodes[PP].parent = void 0, this.proxyOf.nodes.splice(PP, 1);
-           for (let RP in this.indexes) JP = this.indexes[RP], JP >= PP && (this.indexes[RP] = JP - 1);
-           return this.markDirty(), this
-         }
-         replaceValues(PP, JP, RP) {
- ... (17 more removed lines; see GitHub link above)
+           return this._scene.forceWireframe
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2083-L2095` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L800-L801) · [Before (L2083-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2083-L2095)

```diff
-         walkAtRules(PP, JP) {
-           return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
-             if ("atrule" === RP.type && PP.test(RP.name)) return JP(RP, AP)
-           })) : this.walk(((RP, AP) => {
-             if ("atrule" === RP.type && RP.name === PP) return JP(RP, AP)
-           })) : (JP = PP, this.walk(((PP, RP) => {
-             if ("atrule" === PP.type) return JP(PP, RP)
-           })))
-         }
-         walkComments(PP) {
-           return this.walk(((JP, RP) => {
-             if ("comment" === JP.type) return PP(JP, RP)
-           }))
+         set wireframe(pt) {
+           this.fillMode = pt ? tt.WireFrameFillMode : tt.TriangleFillMode
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2097-L2177` → after: `L803-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L803-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L803-L807) · [Before (L2097-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2097-L2177)

```diff
-         walkDecls(PP, JP) {
-           return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
-             if ("decl" === RP.type && PP.test(RP.prop)) return JP(RP, AP)
-           })) : this.walk(((RP, AP) => {
-             if ("decl" === RP.type && RP.prop === PP) return JP(RP, AP)
-           })) : (JP = PP, this.walk(((PP, RP) => {
-             if ("decl" === PP.type) return JP(PP, RP)
-           })))
-         }
-         walkRules(PP, JP) {
-           return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
-             if ("rule" === RP.type && PP.test(RP.selector)) return JP(RP, AP)
-           })) : this.walk(((RP, AP) => {
-             if ("rule" === RP.type && RP.selector === PP) return JP(RP, AP)
-           })) : (JP = PP, this.walk(((PP, RP) => {
-             if ("rule" === PP.type) return JP(PP, RP)
- ... (65 more removed lines; see GitHub link above)
+         get pointsCloud() {
+           switch (this._fillMode) {
+             case tt.PointFillMode:
+             case tt.PointListDrawMode:
+               return !0
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2179` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L809) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2179)

```diff
-           for (let RP in JP) this[RP] = JP[RP]
+           return this._scene.forcePointsCloud
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2181-L2186` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L811-L812) · [Before (L2181-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2181-L2186)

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

#### 93. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2188-L2198` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L814-L815) · [Before (L2188-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2188-L2198)

```diff
-       }
-       return UJ = PP, PP.default = PP, UJ
-     }
- 
-     function kR() {
-       if (VJ) return bJ;
-       VJ = 1;
-       let PP = FR();
-       class JP {
-         constructor(PP, JP, RP) {
-           this.processor = PP, this.messages = [], this.root = JP, this.opts = RP, this.css = void 0, this.map = void 0
+         get fillMode() {
+           return this._fillMode
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2200-L2201` → after: `L817-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L817-L818) · [Before (L2200-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         set fillMode(pt) {
+           this._fillMode !== pt && (this._fillMode = pt, this.TAt(tt.MiscDirtyFlag))
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2203-L2207` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L820-L821) · [Before (L2203-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2203-L2207)

```diff
-         warn(JP) {
-           let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           RP.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (RP.plugin = this.lastPlugin.postcssPlugin);
-           let AP = new PP(JP, RP);
-           return this.messages.push(AP), AP
+         get useLogarithmicDepth() {
+           return this._useLogarithmicDepth
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2209-L2210` → after: `L823-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L823-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L823-L825) · [Before (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((PP => "warning" === PP.type))
+         set useLogarithmicDepth(tt) {
+           const pt = this.bJ().Vr().getCaps().fragmentDepthSupported;
+           tt && !pt && kt.c.Warn("Logarithmic depth has been requested for a material on a device that doesn't support it."), this._useLogarithmicDepth = tt && pt, this._markAllSubMeshesAsMiscDirty()
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2212-L2213` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L827-L828) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         get isVertexOutputInvariant() {
+           return this._isVertexOutputInvariant
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2215-L2225` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L830-L831) · [Before (L2215-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2215-L2225)

```diff
-       }
-       return bJ = JP, JP.default = JP, bJ
-     }
- 
-     function qR() {
-       if (JR) return PR;
-       JR = 1;
-       let PP = oR();
-       class JP extends PP {
-         constructor(PP) {
-           super(PP), this.type = "atrule"
+         set isVertexOutputInvariant(tt) {
+           this._isVertexOutputInvariant !== tt && (this._isVertexOutputInvariant = tt, this._markAllSubMeshesAsMiscDirty())
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2227-L2228` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L833-L834) · [Before (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2227-L2228)

```diff
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         _getDrawWrapper() {
+           return this._drawWrapper
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2230-L2231` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L836-L837) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2230-L2231)

```diff
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         _setDrawWrapper(tt) {
+           this._drawWrapper = tt
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2233-L2251` → after: `L839-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L839-L843) · [Before (L2233-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2233-L2251)

```diff
-       }
-       return PR = JP, JP.default = JP, PP.registerAtRule(JP), PR
-     }
- 
-     function eR() {
-       if (AR) return RR;
-       AR = 1;
-       let PP, JP, RP = oR();
-       class AP extends RP {
-         constructor(PP) {
-           super(PP), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(PP, JP, RP) {
-           let AP = super.normalize(PP);
-           if (JP)
-             if ("prepend" === RP) this.nodes.length > 1 ? JP.raws.before = this.nodes[1].raws.before : delete JP.raws.before;
- ... (3 more removed lines; see GitHub link above)
+         constructor(pt, ht, Rt) {
+           let Gt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           this.customShaderNameResolve = (0, Lt.l)(this, Ht), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, Lt.l)(this, Vt, void 0), this.uniqueId = ((0, Lt.l)(this, ct) … [truncated]
+           const kt = ht || Ut.d.LastCreatedScene;
+           kt && (this._scene = kt, this._dirtyCallbacks = {}, this._forceGLSL = Gt, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2253-L2255` → after: `L845-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L845-L847) · [Before (L2253-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2253-L2255)

```diff
-         removeChild(PP, JP) {
-           let RP = this.index(PP);
-           return !JP && 0 === RP && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[RP].raws.before), super.removeChild(PP)
+         _createUniformBuffer() {
+           const tt = this.bJ().Vr();
+           this._uniformBuffer?.dispose(), tt.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new et.e(tt, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new et.e(this._scene.Vr(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2257-L2259` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L849-L850) · [Before (L2257-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2257-L2259)

```diff
-         toResult() {
-           let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new PP(new JP, this, RP).stringify()
+         toString(tt) {
+           return "Name: " + this.name
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2261-L2284` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L852-L853) · [Before (L2261-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2261-L2284)

```diff
-       }
-       return AP.registerLazyResult = JP => {
-         PP = JP
-       }, AP.registerProcessor = PP => {
-         JP = PP
-       }, RR = AP, AP.default = AP, RP.registerRoot(AP), RR
-     }
- 
-     function dR() {
-       if (sR) return fR;
-       sR = 1;
-       let PP = {
-         comma: JP => PP.split(JP, [","], !0),
-         space: JP => PP.split(JP, [" ", "\n", "\t"]),
-         split(PP, JP, RP) {
-           let AP = [],
- ... (8 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Material"
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2286-L2297` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L855-L856) · [Before (L2286-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2286-L2297)

```diff
-       };
-       return fR = PP, PP.default = PP, fR
-     }
- 
-     function KR() {
-       if (GR) return SR;
-       GR = 1;
-       let PP = oR(),
-         JP = dR();
-       class RP extends PP {
-         constructor(PP) {
-           super(PP), this.type = "rule", this.nodes || (this.nodes = [])
+         get _isMaterial() {
+           return !0
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2299-L2300` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L858-L859) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2299-L2300)

```diff
-         get selectors() {
-           return JP.comma(this.selector)
+         get isFrozen() {
+           return this.checkReadyOnlyOnce
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2302-L2305` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L861-L862) · [Before (L2302-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2302-L2305)

```diff
-         set selectors(PP) {
-           let JP = this.selector ? this.selector.match(/,\s*/) : null,
-             RP = JP ? JP[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = PP.join(RP)
+         freeze() {
+           this.markDirty(), this.checkReadyOnlyOnce = !0
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2307-L2457` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L864-L865) · [Before (L2307-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2307-L2457)

```diff
-       }
-       return SR = RP, RP.default = RP, PP.registerRule(RP), SR
-     }
- 
-     function BR() {
-       if (wR) return lR;
-       wR = 1;
-       let PP = iR(),
-         JP = function() {
-           if (uJ) return EJ;
-           uJ = 1;
-           const PP = "'".charCodeAt(0),
-             JP = '"'.charCodeAt(0),
-             RP = "\\".charCodeAt(0),
-             AP = "/".charCodeAt(0),
-             fP = "\n".charCodeAt(0),
- ... (135 more removed lines; see GitHub link above)
+         unfreeze() {
+           this.markDirty(), this.checkReadyOnlyOnce = !1
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2459-L2512` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L867-L868) · [Before (L2459-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2459-L2512)

```diff
-         atrule(PP) {
-           let JP, RP, fP, sP = new AP;
-           sP.name = PP[1].slice(1), "" === sP.name && this.unnamedAtrule(sP, PP), this.init(sP, PP[2]);
-           let SP = !1,
-             GP = !1,
-             lP = [],
-             wP = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (JP = (PP = this.tokenizer.nextToken())[0], "(" === JP || "[" === JP ? wP.push("(" === JP ? ")" : "]") : "{" === JP && wP.length > 0 ? wP.push("}") : JP === wP[wP.length - 1] && wP.pop(), 0 === wP.length) {
-               if (";" === JP) {
-                 sP.source.end = this.YH(PP[2]), sP.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === JP) {
-                 GP = !0;
-                 break
- ... (38 more removed lines; see GitHub link above)
+         isReady(tt, pt) {
+           return !0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2514-L2522` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L870-L872) · [Before (L2514-L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2514-L2522)

```diff
-         comment(PP) {
-           let JP = new RP;
-           this.init(JP, PP[2]), JP.source.end = this.YH(PP[3] || PP[2]), JP.source.end.offset++;
-           let AP = PP[1].slice(2, -2);
-           if (/^\s*$/.test(AP)) JP.text = "", JP.raws.left = AP, JP.raws.right = "";
-           else {
-             let PP = AP.match(/^(\s*)([^]*\S)(\s*)$/);
-             JP.text = PP[2], JP.raws.left = PP[1], JP.raws.right = PP[3]
-           }
+         isReadyForSubMesh(tt, pt, ht) {
+           const Lt = pt.materialDefines;
+           return !!Lt && (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Lt, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), this._eventInfo.isReadyForSubMesh)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2524-L2574` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L874-L875) · [Before (L2524-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2524-L2574)

```diff
-         createTokenizer() {
-           this.tokenizer = JP(this.input)
-         }
-         decl(JP, RP) {
-           let AP = new PP;
-           this.init(AP, JP[0][2]);
-           let fP, sP = JP[JP.length - 1];
-           for (";" === sP[0] && (this.semicolon = !0, JP.pop()), AP.source.end = this.YH(sP[3] || sP[2] || function(PP) {
-               for (let JP = PP.length - 1; JP >= 0; JP--) {
-                 let RP = PP[JP],
-                   AP = RP[3] || RP[2];
-                 if (AP) return AP
-               }
-             }(JP)), AP.source.end.offset++;
-             "word" !== JP[0][0];) 1 === JP.length && this.unknownWord(JP), AP.raws.before += JP.shift()[1];
-           for (AP.source.start = this.YH(JP[0][2]), AP.prop = ""; JP.length;) {
- ... (35 more removed lines; see GitHub link above)
+         getEffect() {
+           return this._drawWrapper.effect
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2576-L2581` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L877-L878) · [Before (L2576-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2576-L2581)

```diff
-         doubleColon(PP) {
-           throw this.input.error("Double colon", {
-             offset: PP[2]
-           }, {
-             offset: PP[2] + PP[1].length
-           })
+         bJ() {
+           return this._scene
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2583-L2585` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L880-L881) · [Before (L2583-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2583-L2585)

```diff
-         emptyRule(PP) {
-           let JP = new sP;
-           this.init(JP, PP[2]), JP.selector = "", JP.raws.between = "", this.current = JP
+         _getEffectiveOrientation(tt) {
+           return null !== this.sideOrientation ? this.sideOrientation : tt.sideOrientation
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2587-L2588` → after: `L883-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L883-L884) · [Before (L2587-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2587-L2588)

```diff
-         end(PP) {
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.YH(PP … [truncated]
+         get transparencyMode() {
+           return this._transparencyMode
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2590-L2591` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L886-L887) · [Before (L2590-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2590-L2591)

```diff
-         endFile() {
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.YH(this.tokenizer.positio … [truncated]
+         set transparencyMode(tt) {
+           this._transparencyMode = tt
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2593-L2597` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L889-L890) · [Before (L2593-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2593-L2597)

```diff
-         freeSemicolon(PP) {
-           if (this.spaces += PP[1], this.current.nodes) {
-             let PP = this.current.nodes[this.current.nodes.length - 1];
-             PP && "rule" === PP.type && !PP.raws.ownSemicolon && (PP.raws.ownSemicolon = this.spaces, this.spaces = "")
-           }
+         get _hasTransparencyMode() {
+           return null != this._transparencyMode
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2599-L2605` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L892-L893) · [Before (L2599-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2599-L2605)

```diff
-         YH(PP) {
-           let JP = this.input.fromOffset(PP);
-           return {
-             column: JP.col,
-             line: JP.line,
-             offset: PP
-           }
+         get _transparencyModeIsBlend() {
+           return this._transparencyMode === tt.MATERIAL_ALPHABLEND || this._transparencyMode === tt.MATERIAL_ALPHATESTANDBLEND
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2607-L2669` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L895-L896) · [Before (L2607-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2607-L2669)

```diff
-         init(PP, JP) {
-           this.current.push(PP), PP.source = {
-             input: this.input,
-             start: this.YH(JP)
-           }, PP.raws.before = this.spaces, this.spaces = "", "comment" !== PP.type && (this.semicolon = !1)
-         }
-         other(PP) {
-           let JP = !1,
-             RP = null,
-             AP = !1,
-             fP = null,
-             sP = [],
-             SP = PP[1].startsWith("--"),
-             GP = [],
-             lP = PP;
-           for (; lP;) {
- ... (47 more removed lines; see GitHub link above)
+         get _transparencyModeIsTest() {
+           return this._transparencyMode === tt.MATERIAL_ALPHATEST || this._transparencyMode === tt.MATERIAL_ALPHATESTANDBLEND
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2671-L2684` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L898-L899) · [Before (L2671-L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2671-L2684)

```diff
-         precheckMissedSemicolon() {}
-         raw(PP, JP, RP, AP) {
-           let fP, sP, GP, lP, wP = RP.length,
-             IP = "",
-             gP = !0;
-           for (let jP = 0; jP < wP; jP += 1) fP = RP[jP], sP = fP[0], "space" !== sP || jP !== wP - 1 || AP ? "comment" === sP ? (lP = RP[jP - 1] ? RP[jP - 1][0] : "empty", GP = RP[jP + 1] ? RP[jP + 1][0] : "empty", SP[lP] || SP[GP] || "," === IP.slice(-1) ? gP = !1 : IP += fP[1] … [truncated]
-           if (!gP) {
-             let AP = RP.reduce(((PP, JP) => PP + JP[1]), "");
-             PP.raws[JP] = {
-               raw: AP,
-               value: IP
-             }
-           }
-           PP[JP] = IP
+         get _disableAlphaBlending() {
+           return this._transparencyMode === tt.MATERIAL_OPAQUE || this._transparencyMode === tt.MATERIAL_ALPHATEST
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2686-L2689` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L901-L902) · [Before (L2686-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2686-L2689)

```diff
-         rule(PP) {
-           PP.pop();
-           let JP = new sP;
-           this.init(JP, PP[0][2]), JP.raws.between = this.spacesAndCommentsFromEnd(PP), this.raw(JP, "selector", PP), this.current = JP
+         needAlphaBlending() {
+           return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && this.alpha < 1
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2691-L2694` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L904-L905) · [Before (L2691-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(PP) {
-           let JP, RP = "";
-           for (; PP.length && (JP = PP[PP.length - 1][0], "space" === JP || "comment" === JP);) RP = PP.pop()[1] + RP;
-           return RP
+         needAlphaBlendingForMesh(tt) {
+           return this._hasTransparencyMode ? this._transparencyModeIsBlend : tt.visibility < 1 || !this._disableAlphaBlending && (tt.hasVertexAlpha || this.needAlphaBlending())
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2696-L2699` → after: `L907-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L907-L908) · [Before (L2696-L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2696-L2699)

```diff
-         spacesAndCommentsFromStart(PP) {
-           let JP, RP = "";
-           for (; PP.length && (JP = PP[0][0], "space" === JP || "comment" === JP);) RP += PP.shift()[1];
-           return RP
+         needAlphaTesting() {
+           return !!this._hasTransparencyMode && this._transparencyModeIsTest
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2701-L2704` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L910-L911) · [Before (L2701-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2701-L2704)

```diff
-         spacesFromEnd(PP) {
-           let JP, RP = "";
-           for (; PP.length && (JP = PP[PP.length - 1][0], "space" === JP);) RP = PP.pop()[1] + RP;
-           return RP
+         needAlphaTestingForMesh(tt) {
+           return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.needAlphaBlendingForMesh(tt) && this.needAlphaTesting()
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2706-L2709` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L913-L914) · [Before (L2706-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2706-L2709)

```diff
-         stringFrom(PP, JP) {
-           let RP = "";
-           for (let AP = JP; AP < PP.length; AP++) RP += PP[AP][1];
-           return PP.splice(JP, PP.length - JP), RP
+         getAlphaTestTexture() {
+           return null
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2711-L2713` → after: `L916-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L916-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L916-L924) · [Before (L2711-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2711-L2713)

```diff
-         unclosedBlock() {
-           let PP = this.current.source.start;
-           throw this.input.error("Unclosed block", PP.line, PP.column)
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

#### 126. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2715-L2720` → after: `L926-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L926-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L926-L931) · [Before (L2715-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2715-L2720)

```diff
-         unclosedBracket(PP) {
-           throw this.input.error("Unclosed bracket", {
-             offset: PP[2]
-           }, {
-             offset: PP[2] + 1
-           })
+         _preBind(pt) {
+           let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const Lt = this._scene.Vr(),
+             Rt = (null == ht ? this.sideOrientation : ht) === tt.ClockWiseSideOrientation,
+             At = pt || this._getDrawWrapper();
+           return (0, Kt.b)(At) && At.materialContext && (At.materialContext.useVertexPulling = this.useVertexPulling), Lt.enableEffect(At), Lt.setState(this.backFaceCulling, this.zOffset, !1, Rt, this._scene._mirroredCameraPosition ? !this.cullBackFaces : this.cullBackFaces, this … [truncated]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2722-L2727` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L933-L936) · [Before (L2722-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2722-L2727)

```diff
-         unexpectedClose(PP) {
-           throw this.input.error("Unexpected }", {
-             offset: PP[2]
-           }, {
-             offset: PP[2] + 1
-           })
+         bind(tt, pt) {}
+         buildUniformLayout() {
+           const tt = this._uniformBuffer;
+           this._eventInfo.ubo = tt, this._callbackPluginEventGeneric(8, this._eventInfo), tt.create(), this._uniformBufferLayoutBuilt = !0
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2729-L2734` → after: `L938-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L938-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L938-L940) · [Before (L2729-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2729-L2734)

```diff
-         unknownWord(PP) {
-           throw this.input.error("Unknown word", {
-             offset: PP[0][2]
-           }, {
-             offset: PP[0][2] + PP[0][1].length
-           })
+         bindForSubMesh(tt, pt, ht) {
+           const Lt = ht._drawWrapper;
+           this._eventInfo.subMesh = ht, this._callbackPluginEventBindForSubMesh(this._eventInfo), Lt._forceRebindOnNextCall = !1
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2736-L2741` → after: `L942-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L942-L944) · [Before (L2736-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2736-L2741)

```diff
-         unnamedAtrule(PP, JP) {
-           throw this.input.error("At-rule without name", {
-             offset: JP[2]
-           }, {
-             offset: JP[2] + JP[1].length
-           })
+         bindOnlyWorldMatrix(tt) {}
+         bindView(tt) {
+           this._useUBO ? this._needToBindSceneUbo = !0 : tt.setMatrix("view", this.bJ().getViewMatrix())
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2743-L2759` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L946-L947) · [Before (L2743-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2743-L2759)

```diff
-       }
-     }
- 
-     function QR() {
-       if (gR) return IR;
-       gR = 1;
-       let PP = oR(),
-         JP = BR(),
-         RP = OR();
- 
-       function AP(PP, AP) {
-         let fP = new RP(PP, AP),
-           sP = new JP(fP);
-         try {
-           sP.parse()
-         } catch (SP) {
- ... (1 more removed lines; see GitHub link above)
+         bindViewProjection(tt) {
+           this._useUBO ? this._needToBindSceneUbo = !0 : (tt.setMatrix("viewProjection", this.bJ().getTransformMatrix()), tt.setMatrix("projection", this.bJ().getProjectionMatrix()), tt.setMatrix("inverseProjection", this.bJ().getInverseProjectionMatrix()))
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2761-L2823` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L949-L950) · [Before (L2761-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2761-L2823)

```diff
-         return sP.root
-       }
-       return IR = AP, AP.default = AP, PP.registerParse(AP), IR
-     }
- 
-     function CR() {
-       if (vR) return jR;
-       vR = 1;
-       let {
-         isClean: PP,
-         my: JP
-       } = TR(), RP = rR(), AP = aR(), fP = oR(), sP = NR(), SP = (cR(), kR()), GP = QR(), lP = eR();
-       const wP = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (47 more removed lines; see GitHub link above)
+         bindEyePosition(tt, pt) {
+           this._useUBO ? this._needToBindSceneUbo = !0 : this._scene.bindEyePosition(tt, pt)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2825-L2871` → after: `L952-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L952-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L952-L956) · [Before (L2825-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2825-L2871)

```diff
-       }
- 
-       function zP(JP) {
-         return JP[PP] = !1, JP.nodes && JP.nodes.forEach((PP => zP(PP))), JP
-       }
-       let pP = {};
-       class xP {
-         constructor(PP, RP, AP) {
-           let sP;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof RP || null === RP || "root" !== RP.type && "document" !== RP.type)
-             if (RP instanceof xP || RP instanceof SP) sP = zP(RP.root), RP.map && ("undefined" === typeof AP.map && (AP.map = {}), AP.map.inline || (AP.map.inline = !1), AP.map.prev = RP.map);
-             else {
-               let PP = GP;
-               AP.syntax && (PP = AP.syntax.parse), AP.parser && (PP = AP.parser), PP.parse && (PP = PP.parse);
-               try {
-                 sP = PP(RP, AP)
- ... (31 more removed lines; see GitHub link above)
+         _afterBind(tt) {
+           let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && pt && (this._needToBindSceneUbo = !1, (0, ft.v)(pt, this.bJ().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = tt ? tt.visibility : 1, this._onBindObservable && … [truncated]
+             const tt = this._scene.Vr();
+             this._cachedDepthWriteState = tt.getDepthWrite(), tt.setDepthWrite(!1)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2873-L2900` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L958-L960) · [Before (L2873-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2873-L2900)

```diff
-           return PP
-         }
-         prepareVisitors() {
-           this.listeners = {};
-           let PP = (PP, JP, RP) => {
-             this.listeners[JP] || (this.listeners[JP] = []), this.listeners[JP].push([PP, RP])
-           };
-           for (let JP of this.plugins)
-             if ("object" === typeof JP)
-               for (let RP in JP) {
-                 if (!IP[RP] && /^[A-Z]/.test(RP)) throw new Error(`Unknown event ${RP} in ${JP.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!gP[RP])
-                   if ("object" === typeof JP[RP])
-                     for (let AP in JP[RP]) PP(JP, "*" === AP ? RP : RP + "-" + AP.toLowerCase(), JP[RP][AP]);
-                   else "function" === typeof JP[RP] && PP(JP, RP, JP[RP])
-               }
- ... (12 more removed lines; see GitHub link above)
+           if (this.disableColorWrite) {
+             const tt = this._scene.Vr();
+             this._cachedColorWriteState = tt.getColorWrite(), tt.setColorWrite(!1)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2902-L2928` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L962-L964) · [Before (L2902-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2902-L2928)

```diff
-           if (this.prepareVisitors(), this.hasListener) {
-             let JP = this.result.root;
-             for (; !JP[PP];) {
-               JP[PP] = !0;
-               let AP = [yP(JP)];
-               for (; AP.length > 0;) {
-                 let PP = this.visitTick(AP);
-                 if (jP(PP)) try {
-                   await PP
-                 } catch (RP) {
-                   let PP = AP[AP.length - 1].node;
-                   throw this.handleError(RP, PP)
-                 }
-               }
-             }
-             if (this.listeners.OnceExit)
- ... (11 more removed lines; see GitHub link above)
+           if (0 !== this.depthFunction) {
+             const tt = this._scene.Vr();
+             this._cachedDepthFunctionState = tt.getDepthFunction() || 0, tt.setDepthFunction(this.depthFunction)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2932-L2944` → after: `L967-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L967-L969) · [Before (L2932-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2932-L2944)

```diff
-         runOnRoot(PP) {
-           this.result.lastPlugin = PP;
-           try {
-             if ("object" === typeof PP && PP.Once) {
-               if ("document" === this.result.root.type) {
-                 let JP = this.result.root.nodes.map((JP => PP.Once(JP, this.helpers)));
-                 return jP(JP[0]) ? Promise.all(JP) : JP
-               }
-               return PP.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof PP) return PP(this.result.root, this.result)
-           } catch (JP) {
-             throw this.handleError(JP)
+         unbind() {
+           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
+             this._scene.Vr().setDepthFunction(this._cachedDepthFunctionState)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2946-L2962` → after: `L971-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L971-L972) · [Before (L2946-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2946-L2962)

```diff
-         }
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let PP = this.result.opts,
-             JP = AP;
-           PP.syntax && (JP = PP.syntax.stringify), PP.stringifier && (JP = PP.stringifier), JP.stringify && (JP = JP.stringify);
-           let fP = new RP(JP, this.result.root, this.result.opts).generate();
-           return this.result.css = fP[0], this.result.map = fP[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let PP of this.plugins) {
- ... (1 more removed lines; see GitHub link above)
+           if (this.disableDepthWrite) {
+             this._scene.Vr().setDepthWrite(this._cachedDepthWriteState)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2964-L2970` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L974-L975) · [Before (L2964-L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2964-L2970)

```diff
-           if (this.prepareVisitors(), this.hasListener) {
-             let JP = this.result.root;
-             for (; !JP[PP];) JP[PP] = !0, this.walkSync(JP);
-             if (this.listeners.OnceExit)
-               if ("document" === JP.type)
-                 for (let PP of JP.nodes) this.visitSync(this.listeners.OnceExit, PP);
-               else this.visitSync(this.listeners.OnceExit, JP)
+           if (this.disableColorWrite) {
+             this._scene.Vr().setColorWrite(this._cachedColorWriteState)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2972-L2987` → after: `L977-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L977-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L977-L995) · [Before (L2972-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2972-L2987)

```diff
-           return this.result
-         }
-         then(PP, JP) {
-           return this.async().then(PP, JP)
-         }
-         toString() {
-           return this.css
-         }
-         visitSync(PP, JP) {
-           for (let [AP, fP] of PP) {
-             let PP;
-             this.result.lastPlugin = AP;
-             try {
-               PP = fP(JP, this.helpers)
-             } catch (RP) {
-               throw this.handleError(RP, JP.proxyOf)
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

#### 139. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2993-L3006` → after: `L998-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L998-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L998-L1003) · [Before (L2993-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L2993-L3006)

```diff
-         visitTick(JP) {
-           let RP = JP[JP.length - 1],
-             {
-               node: AP,
-               visitors: fP
-             } = RP;
-           if ("root" !== AP.type && "document" !== AP.type && !AP.parent) return void JP.pop();
-           if (fP.length > 0 && RP.visitorIndex < fP.length) {
-             let [PP, JP] = fP[RP.visitorIndex];
-             RP.visitorIndex += 1, RP.visitorIndex === fP.length && (RP.visitors = [], RP.visitorIndex = 0), this.result.lastPlugin = PP;
-             try {
-               return JP(AP.toProxy(), this.helpers)
-             } catch (SP) {
-               throw this.handleError(SP, AP)
+         getBindedMeshes() {
+           if (this.meshMap) {
+             const tt = [];
+             for (const pt in this.meshMap) {
+               const ht = this.meshMap[pt];
+               ht && tt.push(ht)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3009-L3033` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1007) · [Before (L3009-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3009-L3033)

```diff
-           if (0 !== RP.iterator) {
-             let fP, sP = RP.iterator;
-             for (; fP = AP.nodes[AP.indexes[sP]];)
-               if (AP.indexes[sP] += 1, !fP[PP]) return fP[PP] = !0, void JP.push(yP(fP));
-             RP.iterator = 0, delete AP.indexes[sP]
-           }
-           let sP = RP.events;
-           for (; RP.eventIndex < sP.length;) {
-             let JP = sP[RP.eventIndex];
-             if (RP.eventIndex += 1, 0 === JP) return void(AP.nodes && AP.nodes.length && (AP[PP] = !0, RP.iterator = AP.getIterator()));
-             if (this.listeners[JP]) return void(RP.visitors = this.listeners[JP])
-           }
-           JP.pop()
-         }
-         walkSync(JP) {
-           JP[PP] = !0;
- ... (9 more removed lines; see GitHub link above)
+           return this._scene.meshes.filter((tt => tt.material === this))
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3035-L3036` → after: `L1009-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1009-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1009-L1032) · [Before (L3035-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3035-L3036)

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

#### 142. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3038-L3039` → after: `L1034-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1034-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1034-L1041) · [Before (L3038-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3038-L3039)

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

#### 143. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3041-L3042` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1043-L1044) · [Before (L3041-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3041-L3042)

```diff
-         get css() {
-           return this.stringify().css
+         TAt(pt) {
+           this.bJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (tt._DirtyCallbackArray.length = 0, pt & tt.ImageProcessingDirtyFlag && tt._DirtyCallbackArray.push(tt._ImageProcessingDirtyCallBack), pt & tt.TextureDirtyFlag && tt._DirtyCallbackArray.push(tt._Textu … [truncated]
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3044-L3045` → after: `L1046-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1046-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1046-L1050) · [Before (L3044-L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3044-L3045)

```diff
-         get map() {
-           return this.stringify().map
+         resetDrawCache() {
+           const tt = this.bJ().meshes;
+           for (const pt of tt)
+             if (pt.FX)
+               for (const tt of pt.FX) tt.Jr() === this && tt.resetDrawCache()
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3047-L3048` → after: `L1052-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1052-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1052-L1061) · [Before (L3047-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3047-L3048)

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

#### 146. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3050-L3051` → after: `L1063-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1063-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1063-L1066) · [Before (L3050-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3050-L3051)

```diff
-         get opts() {
-           return this.result.opts
+         _markScenePrePassDirty() {
+           if (this.bJ().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const tt = this.bJ().enablePrePassRenderer();
+           tt && tt.TAt()
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3053-L3054` → after: `L1068-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1068-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1068-L1069) · [Before (L3053-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3053-L3054)

```diff
-         get processor() {
-           return this.result.processor
+         _markAllSubMeshesAsAllDirty() {
+           this._markAllSubMeshesAsDirty(tt._AllDirtyCallBack)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3056-L3057` → after: `L1071-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1071-L1072) · [Before (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3056-L3057)

```diff
-         get root() {
-           return this.sync().root
+         _markAllSubMeshesAsImageProcessingDirty() {
+           this._markAllSubMeshesAsDirty(tt._ImageProcessingDirtyCallBack)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3059-L3060` → after: `L1074-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1074-L1075) · [Before (L3059-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3059-L3060)

```diff
-         get[Symbol.toStringTag]() {
-           return "LazyResult"
+         _markAllSubMeshesAsTexturesDirty() {
+           this._markAllSubMeshesAsDirty(tt._TextureDirtyCallBack)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3062-L3092` → after: `L1077-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1077-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1077-L1266) · [Before (L3062-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3062-L3092)

```diff
-       }
-       return xP.registerPostcss = PP => {
-         pP = PP
-       }, jR = xP, xP.default = xP, lP.registerLazyResult(xP), sP.registerLazyResult(xP), jR
-     }
- 
-     function MR() {
-       if (xR) return pR;
-       xR = 1;
-       let PP = function() {
-           if (zR) return yR;
-           zR = 1;
-           let PP = rR(),
-             JP = aR(),
-             RP = (cR(), QR());
-           const AP = kR();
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
+ ... (174 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3094-L3099` → after: `L1268-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1268-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1268-L1279) · [Before (L3094-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3094-L3099)

```diff
-             async () {
-               return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
-             } catch (PP) {
-               return this.async().catch(PP)
-             } finally(PP) {
-               return this.async().then(PP, PP)
+           },
+           metadata: At
+         }, tp, pp), (0, Lt.h)(null, null, ot, {
+           kind: "field",
+           name: "checkReadyOnEveryCall",
+           static: !1,
+           private: !1,
+           access: {
+             has: tt => "checkReadyOnEveryCall" in tt,
+             get: tt => tt.checkReadyOnEveryCall,
+             set: (tt, pt) => {
+               tt.checkReadyOnEveryCall = pt
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3101-L3103` → after: `L1281-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1281-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1281-L1292) · [Before (L3101-L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3101-L3103)

```diff
-             sync() {
-               if (this.error) throw this.error;
-               return this.result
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

#### 153. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3105-L3106` → after: `L1294-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1294-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1294-L1305) · [Before (L3105-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3105-L3106)

```diff
-             then(PP, JP) {
-               return this.async().then(PP, JP)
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

#### 154. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3108-L3109` → after: `L1307-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1307-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1307-L1318) · [Before (L3108-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3108-L3109)

```diff
-             toString() {
-               return this._css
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

#### 155. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3111-L3112` → after: `L1320-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1320-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1320-L1331) · [Before (L3111-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3111-L3112)

```diff
-             warnings() {
-               return []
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

#### 156. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3114-L3115` → after: `L1333-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1333-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1333-L1344) · [Before (L3114-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3114-L3115)

```diff
-             get content() {
-               return this.result.css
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

#### 157. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3117-L3118` → after: `L1346-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1346-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1346-L1357) · [Before (L3117-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3117-L3118)

```diff
-             get css() {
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

#### 158. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3120-L3121` → after: `L1359-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1359-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1359-L1370) · [Before (L3120-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3120-L3121)

```diff
-             get map() {
-               return this.result.map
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

#### 159. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3123-L3124` → after: `L1372-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1372-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1372-L1383) · [Before (L3123-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3123-L3124)

```diff
-             get messages() {
-               return []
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

#### 160. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3126-L3127` → after: `L1385-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1385-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1385-L1396) · [Before (L3126-L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3126-L3127)

```diff
-             get opts() {
-               return this.result.opts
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

#### 161. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3129-L3130` → after: `L1398-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1398-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1398-L1409) · [Before (L3129-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3129-L3130)

```diff
-             get processor() {
-               return this.result.processor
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

#### 162. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3132-L3141` → after: `L1411-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1411-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1411-L1422) · [Before (L3132-L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3132-L3141)

```diff
-             get root() {
-               if (this._root) return this._root;
-               let PP, JP = RP;
-               try {
-                 PP = JP(this._css, this._opts)
-               } catch (AP) {
-                 this.error = AP
-               }
-               if (this.error) throw this.error;
-               return this._root = PP, PP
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

#### 163. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3143-L3144` → after: `L1424-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1424-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1424-L1435) · [Before (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3143-L3144)

```diff
-             get[Symbol.toStringTag]() {
-               return "NoWorkResult"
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

#### 164. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3146-L3215` → after: `L1437-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1437-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1437-L1448) · [Before (L3146-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3146-L3215)

```diff
-           }
-           return yR = fP, fP.default = fP, yR
-         }(),
-         JP = CR(),
-         RP = NR(),
-         AP = eR();
-       class fP {
-         constructor() {
-           let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           this.version = "8.4.38", this.plugins = this.normalize(PP)
-         }
-         normalize(PP) {
-           let JP = [];
-           for (let RP of PP)
-             if (!0 === RP.postcss ? RP = RP() : RP.postcss && (RP = RP.postcss), "object" === typeof RP && Array.isArray(RP.plugins)) JP = JP.concat(RP.plugins);
-             else if ("object" === typeof RP && RP.postcssPlugin) JP.push(RP);
- ... (54 more removed lines; see GitHub link above)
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

#### 165. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3217-L3222` → after: `L1450-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1450-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1450-L1461) · [Before (L3217-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3217-L3222)

```diff
-             if (gP.nodes && (gP.nodes = lP.nodes.map((PP => GP(PP, wP)))), gP.source) {
-               let {
-                 inputId: PP,
-                 ...JP
-               } = gP.source;
-               gP.source = JP, null != PP && (gP.source.input = wP[PP])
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

#### 166. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3224-L3247` → after: `L1463-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1463-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1463-L1713) · [Before (L3224-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3224-L3247)

```diff
-             if ("root" === gP.type) return new sP(gP);
-             if ("decl" === gP.type) return new PP(gP);
-             if ("rule" === gP.type) return new SP(gP);
-             if ("comment" === gP.type) return new RP(gP);
-             if ("atrule" === gP.type) return new AP(gP);
-             throw new Error("Unknown node type: " + lP.type)
-           }
-           return LR = GP, GP.default = GP, LR
-         }(),
-         GP = NR(),
-         lP = FR(),
-         wP = XR(),
-         IP = qR(),
-         gP = kR(),
-         jP = OR(),
-         vP = QR(),
- ... (8 more removed lines; see GitHub link above)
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
+             }
+           },
+           metadata: At
+         }, Wp, Pp), (0, Lt.h)(null, null, gt, {
+ ... (235 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3333-L3335` → after: `L1756-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1756-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1756-L1759) · [Before (L3333-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3333-L3335)

```diff
-     function VR() {
-       return {
-         stylesWithHoverClass: new Map
+     function Gt(tt, pt, ht) {
+       if (!tt || tt.LOGARITHMICDEPTH || tt.indexOf && tt.indexOf("LOGARITHMICDEPTH") >= 0) {
+         const tt = ht.activeCamera;
+         1 === tt.mode && Lt.c.Error("Logarithmic depth is not compatible with orthographic cameras!", 20), pt.setFloat("logarithmicDepthConstant", 2 / (Math.log(tt.maxZ + 1) / Math.LN2))
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3338-L3339` → after: `L1762-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1762-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1762-L1774) · [Before (L3338-L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3338-L3339)

```diff
-     const ER = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       uR = new WeakSet;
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

#### 169. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3341-L3349` → after: `L1776-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1776-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1776-L1778) · [Before (L3341-L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3341-L3349)

```diff
-     function PA(PP) {
-       if (PP.UNSAFE_allowUnprotectedRebuild) return;
-       const JP = PP.doc.defaultView;
-       if (JP && (!uR.has(PP.doc) || ! function(PP) {
-           if (!PP || "IFRAME" !== PP.tagName) return !1;
-           if (!("sandbox" in PP)) return !1;
-           const JP = Array.from(PP.sandbox);
-           return 1 === JP.length && "allow-same-origin" === JP[0]
-         }(JP.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
+     function mt(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       ht && tt.fogEnabled && (!pt || pt.applyFog) && 0 !== tt.fogMode && (ht.setFloat4("vFogInfos", tt.fogMode, tt.fogStart, tt.fogEnd, tt.fogDensity), Lt ? (tt.fogColor.toLinearSpaceToRef(et, tt.Vr().useExactSrgbConversions), ht.setColor3("vFogColor", et)) : ht.setColor3("vFogCo … [truncated]
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3352-L3387` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1781-L1783) · [Before (L3352-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3352-L3387)

```diff
-     function JA(PP, JP, RP, AP) {
-       const {
-         doc: fP,
-         hackCss: sP,
-         cache: SP
-       } = AP;
-       PP.childNodes.length ? function(PP, JP, RP, AP) {
-         const fP = [];
-         for (const IP of PP.childNodes) IP.type === lP.Text && fP.push(IP);
-         const sP = JP.split("/* rr_split */");
-         for (; sP.length > 1 && sP.length > fP.length;) sP.splice(-2, 2, sP.slice(-2).join(""));
-         let SP = "";
-         RP && (SP = bR(sP.join(""), AP));
-         let GP = 0,
-           wP = -1;
-         for (let lP = 0; lP < fP.length && lP !== sP.length; lP++) {
- ... (20 more removed lines; see GitHub link above)
+     function Tt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+       const mt = tt.numMaxInfluencers || tt.numInfluencers;
+       return mt <= 0 ? 0 : (pt.push("#define MORPHTARGETS"), tt.hasPositions && pt.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), tt.hasNormals && pt.push("#define MORPHTARGETTEXTURE_HASNORMALS"), tt.hasTangents && pt.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), tt.hasUVs && … [truncated]
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3390-L3478` → after: `L1786-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1786-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1786-L1799) · [Before (L3390-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3390-L3478)

```diff
-     function RA(PP, JP) {
-       var RP;
-       const {
-         doc: AP,
-         hackCss: fP,
-         cache: sP
-       } = JP;
-       switch (PP.type) {
-         case lP.Document:
-           return AP.implementation.createDocument(null, "", null);
-         case lP.DocumentType:
-           return AP.implementation.createDocumentType(PP.name || "html", PP.publicId, PP.systemId);
-         case lP.Element: {
-           const fP = function(PP) {
-             let JP = tR[PP.tagName] ? tR[PP.tagName] : PP.tagName;
-             return "link" === JP && PP.attributes._cssText && (JP = "style"), JP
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

#### 172. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3483-L3525` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1809-L1810) · [Before (L3483-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3483-L3525)

```diff
-       const {
-         doc: RP,
-         mirror: AP,
-         skipChild: fP = !1,
-         hackCss: sP = !0,
-         afterAppend: SP,
-         cache: GP
-       } = JP;
-       if (AP.has(PP.id)) {
-         const JP = AP.hSP(PP.id),
-           RP = AP.getMeta(JP);
-         if (IP = PP, (wP = RP) && IP && wP.type === IP.type && (wP.type === lP.Document ? wP.compatMode === IP.compatMode : wP.type === lP.DocumentType ? wP.name === IP.name && wP.publicId === IP.publicId && wP.systemId === IP.systemId : wP.type === lP.Comment || wP.type === lP.T … [truncated]
-       }
-       var wP, IP;
-       let gP = RA(PP, {
-         doc: RP,
- ... (27 more removed lines; see GitHub link above)
+       const ht = tt.morphTargetManager;
+       tt && ht && pt.setFloatArray("morphTargetInfluences", ht.influences)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3529-L3560` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1814) · [Before (L3529-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3529-L3560)

```diff
-       PA(JP);
-       const {
-         doc: RP,
-         onVisit: AP,
-         hackCss: fP = !0,
-         afterAppend: sP,
-         cache: SP,
-         mirror: GP = new aP
-       } = JP, wP = AA(PP, {
-         doc: RP,
-         mirror: GP,
-         skipChild: !1,
-         hackCss: fP,
-         afterAppend: sP,
-         cache: SP
-       });
- ... (16 more removed lines; see GitHub link above)
+       pt.bindToEffect(tt, "Scene")
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3562-L3610` → after: `L1816-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1816-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1816-L1830) · [Before (L3562-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3562-L3610)

```diff
-     var sA = Object.defineProperty,
-       SA = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? sA(PP, JP, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: RP
-       }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
-       GA = Object.defineProperty,
-       lA = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? GA(PP, JP, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: RP
-       }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP);
-     Date.now().toString();
-     let wA = class {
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

#### 175. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3612-L3613` → after: `L1832-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1832-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1832-L1833) · [Before (L3612-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3612-L3613)

```diff
-           const PP = this.nodeMetaMap.get(RP);
-           PP && this.nodeMetaMap.set(JP, PP)
+           const tt = Rt.getSize().width;
+           ht.updateFloat2("vReflectionFilteringInfo", tt, Math.log2(tt))
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3615` → after: `L1835-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1835-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1835-L1843) · [Before (L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3615)

```diff
-         this.idNodeMap.set(PP, JP)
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

#### 177. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3617-L3618` → after: `L1845-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1845-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1845-L1854) · [Before (L3617-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3617-L3618)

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

#### 178. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3620` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1856) · [Before (L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3620)

```diff
-     };
+     }
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3622-L3623` → after: `L1858-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1858-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1858-L1859) · [Before (L3622-L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3622-L3623)

```diff
-     function IA(PP) {
-       return PP && PP.__esModule && Object.prototype.hasOwnProperty.call(PP, "default") ? PP.default : PP
+     function ot(tt, pt, ht) {
+       pt._needUVs = !0, pt[ht] = !0, tt.optimizeUVAllocation && tt.getTextureMatrix().isIdentityAs3x2() ? (pt[ht + "DIRECTUV"] = tt.coordinatesIndex + 1, pt["MAINUV" + (tt.coordinatesIndex + 1)] = !0) : pt[ht + "DIRECTUV"] = 0
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3626-L3645` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1862-L1864) · [Before (L3626-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3626-L3645)

```diff
-     function gA(PP) {
-       if (PP.__esModule) return PP;
-       var JP = PP.default;
-       if ("function" == typeof JP) {
-         var RP = function PP() {
-           return this instanceof PP ? Reflect.construct(JP, arguments, this.constructor) : JP.apply(this, arguments)
-         };
-         RP.prototype = JP.prototype
-       } else RP = {};
-       return Object.defineProperty(RP, "__esModule", {
-         value: !0
-       }), Object.keys(PP).forEach((function(JP) {
-         var AP = Object.getOwnPropertyDescriptor(PP, JP);
-         Object.defineProperty(RP, JP, AP.get ? AP : {
-           enumerable: !0,
-           get: function() {
- ... (4 more removed lines; see GitHub link above)
+     function It(tt, pt, ht) {
+       const Lt = tt.getTextureMatrix();
+       pt.kLt(ht + "Matrix", Lt)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3651-L3685` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1867-L1868) · [Before (L3651-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3651-L3685)

```diff
-     function yA() {
-       if (jA) return vA.exports;
-       jA = 1;
-       var PP = String,
-         JP = function() {
-           return {
-             isColorSupported: !1,
-             reset: PP,
-             bold: PP,
-             dim: PP,
-             italic: PP,
-             underline: PP,
-             inverse: PP,
-             hidden: PP,
-             strikethrough: PP,
-             black: PP,
- ... (19 more removed lines; see GitHub link above)
+     function Qt(tt, pt, ht) {
+       ht.BAKED_VERTEX_ANIMATION_TEXTURE && ht.INSTANCES && tt.push("bakedVertexAnimationSettingsInstanced")
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3695-L3735` → after: `L1871-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1871-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1871-L1880) · [Before (L3695-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3695-L3735)

```diff
-     function LA() {
-       if (xA) return pA;
-       xA = 1;
-       let PP = yA(),
-         JP = zA;
-       class RP extends Error {
-         constructor(PP, JP, AP, fP, sP, SP) {
-           super(PP), this.name = "CssSyntaxError", this.reason = PP, sP && (this.file = sP), fP && (this.source = fP), SP && (this.plugin = SP), "undefined" !== typeof JP && "undefined" !== typeof AP && ("number" === typeof JP ? (this.line = JP, this.column = AP) : (this.line = J … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(RP) {
-           if (!this.source) return "";
-           let AP = this.source;
-           null == RP && (RP = PP.isColorSupported), JP && RP && (AP = JP(AP));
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

#### 183. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3742-L3743` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1885-L1887) · [Before (L3742-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3742-L3743)

```diff
-     function nf() {
-       return HA || (HA = 1, Zf.isClean = Symbol("isClean"), Zf.my = Symbol("my")), Zf
+     function Bt(tt, pt, ht, Lt, Rt) {
+       let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       tt._bindLight(pt, ht, Lt, Rt, At)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3746-L3910` → after: `L1892-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1892-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1892-L1896) · [Before (L3746-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3746-L3910)

```diff
-     function Df() {
-       if (nA) return ZA;
-       nA = 1;
-       const PP = {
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

#### 185. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3915-L3918` → after: `L1900-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1900-L1902) · [Before (L3915-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3915-L3918)

```diff
-     function Tf() {
-       if (TA) return DA;
-       TA = 1;
-       let PP = Df();
+     function jt(tt, pt, ht, Lt) {
+       ht.NUM_BONE_INFLUENCERS > 0 && (Lt.addCPUSkinningFallback(0, pt), tt.push("matricesIndices"), tt.push("matricesWeights"), ht.NUM_BONE_INFLUENCERS > 4 && (tt.push("matricesIndicesExtra"), tt.push("matricesWeightsExtra")))
+     }
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3920-L3923` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1904-L1905) · [Before (L3920-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3920-L3923)

```diff
-       function JP(JP, RP) {
-         new PP(RP).stringify(JP)
-       }
-       return DA = JP, JP.default = JP, DA
+     function lt(tt, pt) {
+       (pt.INSTANCES || pt.THIN_INSTANCES) && rt(tt, !!pt.PREPASS_VELOCITY), pt.INSTANCESCOLOR && tt.push("instanceColor")
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3926-L3932` → after: `L1908-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1908-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1908-L1914) · [Before (L3926-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3926-L3932)

```diff
-     function hf() {
-       if (aA) return hA;
-       aA = 1;
-       let {
-         isClean: PP,
-         my: JP
-       } = nf(), RP = LA(), AP = Df(), fP = Tf();
+     function Xt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Rt = 0;
+       for (let At = 0; At < ht && tt["LIGHT" + At]; At++) At > 0 && (Rt = Lt + At, pt.addFallback(Rt, "LIGHT" + At)), tt.SHADOWS || (tt["SHADOW" + At] && pt.addFallback(Lt, "SHADOW" + At), tt["SHADOWPCF" + At] && pt.addFallback(Lt, "SHADOWPCF" + At), tt["SHADOWPCSS" + At] && pt.a … [truncated]
+       return Rt
+     }
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L3934-L3943` → after: `L1916-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1916-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1916-L1927) · [Before (L3934-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L3934-L3943)

```diff
-       function sP(PP, JP) {
-         let RP = new PP.constructor;
-         for (let AP in PP) {
-           if (!Object.prototype.hasOwnProperty.call(PP, AP)) continue;
-           if ("proxyCache" === AP) continue;
-           let fP = PP[AP],
-             SP = typeof fP;
-           "parent" === AP && "object" === SP ? JP && (RP[AP] = JP) : "source" === AP ? RP[AP] = fP : Array.isArray(fP) ? RP[AP] = fP.map((PP => sP(PP, RP))) : ("object" === SP && null !== fP && (fP = sP(fP)), RP[AP] = fP)
-         }
-         return RP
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

#### 189. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4148-L4163` → after: `L1931-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1931-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1931-L1938) · [Before (L4148-L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4148-L4163)

```diff
-     function af() {
-       if (iA) return YA;
-       iA = 1;
-       let PP = hf();
-       class JP extends PP {
-         constructor(PP) {
-           PP && "undefined" !== typeof PP.value && "string" !== typeof PP.value && (PP = {
-             ...PP,
-             value: String(PP.value)
-           }), super(PP), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
-       }
-       return YA = JP, JP.default = JP, YA
+     function dt(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!tt.lightsEnabled || Lt) return !0;
+       const Rt = pt.lightSources,
+         At = Math.min(Rt.length, ht);
+       for (let bt = 0; bt < At; bt++)
+         if (!Rt[bt].areLightTexturesReady()) return !1;
+       return !0
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4166-L4185` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1941-L1973) · [Before (L4166-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4166-L4185)

```diff
-     function Yf() {
-       if (mA) return WA;
-       mA = 1;
-       return WA = {
-         nanoid: function() {
-           let PP = "",
-             JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; JP--;) PP += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return PP
-         },
-         customAlphabet: function(PP) {
-           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let RP = "",
-               AP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JP;
-             for (; AP--;) RP += PP[Math.random() * PP.length | 0];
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

#### 191. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4188-L4264` → after: `L1976-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1976-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L1976-L2010) · [Before (L4188-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4188-L4264)

```diff
-     function Wf() {
-       if (rA) return OA;
-       rA = 1;
-       let {
-         SourceMapConsumer: PP,
-         SourceMapGenerator: JP
-       } = zA, {
-         existsSync: RP,
-         readFileSync: AP
-       } = zA, {
-         dirname: fP,
-         join: sP
-       } = zA;
-       class SP {
-         constructor(PP, JP) {
-           if (!1 === JP.map) return;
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

#### 192. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4266-L4267` → after: `L2012-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2012-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2012-L2014) · [Before (L4266-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4266-L4267)

```diff
-       }
-       return OA = SP, SP.default = SP, OA
+         5 !== pt.coordinatesMode && (pt.irradianceTexture ? (ht.USEIRRADIANCEMAP = !0, ht.USESPHERICALFROMREFLECTIONMAP = !1, ht.USESPHERICALINVERTEX = !1, pt.irradianceTexture._dominantDirection ? ht.USE_IRRADIANCE_DOMINANT_DIRECTION = !0 : ht.USE_IRRADIANCE_DOMINANT_DIRECTION = … [truncated]
+       } else ht.REFLECTION = !1, ht.REFLECTIONMAP_3D = !1, ht.REFLECTIONMAP_SPHERICAL = !1, ht.REFLECTIONMAP_PLANAR = !1, ht.REFLECTIONMAP_CUBIC = !1, ht.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, ht.REFLECTIONMAP_PROJECTION = !1, ht.REFLECTIONMAP_SKYBOX = !1, ht.REFLECTIONMAP_EXPLICIT  … [truncated]
+       return !0
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4270-L4404` → after: `L2017-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2017-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2017-L2032) · [Before (L4270-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4270-L4404)

```diff
-     function mf() {
-       if (oA) return XA;
-       oA = 1;
-       let {
-         SourceMapConsumer: PP,
-         SourceMapGenerator: JP
-       } = zA, {
-         fileURLToPath: RP,
-         pathToFileURL: AP
-       } = zA, {
-         isAbsolute: fP,
-         resolve: sP
-       } = zA, {
-         nanoid: SP
-       } = Yf(), GP = zA, lP = LA(), wP = Wf(), IP = Symbol("fromOffsetCache"), gP = Boolean(PP && JP), jP = Boolean(sP && fP);
-       class vP {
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

#### 194. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4407` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2035) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4407)

```diff
-       return XA = vP, vP.default = vP, GP && GP.registerInput && GP.registerInput(vP), XA
+       ht.lightmapMode != At.b.LIGHTMAP_DEFAULT ? (Ut.lightmapMode = !0, Rt["LIGHTMAPEXCLUDED" + Lt] = !0, Rt["LIGHTMAPNOSPECULAR" + Lt] = ht.lightmapMode == At.b.LIGHTMAP_SHADOWSONLY) : (Rt["LIGHTMAPEXCLUDED" + Lt] = !1, Rt["LIGHTMAPNOSPECULAR" + Lt] = !1)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4410-L4577` → after: `L2038-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2038-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2038-L2048) · [Before (L4410-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4410-L4577)

```diff
-     function Of() {
-       if (cA) return NA;
-       cA = 1;
-       let {
-         SourceMapConsumer: PP,
-         SourceMapGenerator: JP
-       } = zA, {
-         dirname: RP,
-         relative: AP,
-         resolve: fP,
-         sep: sP
-       } = zA, {
-         pathToFileURL: SP
-       } = zA, GP = mf(), lP = Boolean(PP && JP), wP = Boolean(RP && fP && AP && sP);
-       return NA = class {
-         constructor(PP, JP, RP, AP) {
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

#### 196. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4579-L4588` → after: `L2050-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2050-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2050-L2103) · [Before (L4579-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4579-L4588)

```diff
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
-         }
-         toUrl(PP) {
-           let JP = this.memoizedURLs.get(PP);
-           if (JP) return JP;
-           "\\" === sP && (PP = PP.replace(/\\/g, "/"));
-           let RP = encodeURI(PP).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(PP, RP), RP
-         }
-       }
+           return ht
+         }(tt, Lt);
+       !1 !== At && (Gt = (0, bt.m)(ht, tt, Lt)), Lt.DEPTHPREPASS !== !pt.getColorWrite() && (Lt.DEPTHPREPASS = !Lt.DEPTHPREPASS, Gt = !0), Lt.INSTANCES !== Rt && (Lt.INSTANCES = Rt, Gt = !0), Lt.THIN_INSTANCES !== Ut && (Lt.THIN_INSTANCES = Ut, Gt = !0), Gt && Lt.markAsUnprocesse … [truncated]
+     }
+     const Ft = 40,
+       nt = 64,
+       vt = new WeakMap,
+       Zt = new WeakSet;
+ 
+     function yt(tt, pt, ht, Rt) {
+       let At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         Ut = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!pt._areAttributesDirty && pt._needNormals === pt._normals && pt._needUVs === pt._uvs) return !1;
+       pt._normals = pt._needNormals, pt._uvs = pt._needUVs, pt.NORMAL = pt._needNormals && tt.isVerticesDataPresent("normal"), pt._needNormals && tt.isVerticesDataPresent("tangent") && (pt.TANGENT = !0);
+       for (let Lt = 1; Lt <= 6; ++Lt) pt["UV" + Lt] = !!pt._needUVs && tt.isVerticesDataPresent(`uv${1===Lt?"":Lt}`);
+ ... (38 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4591-L4598` → after: `L2106-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2106-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2106-L2109) · [Before (L4591-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4591-L4598)

```diff
-     function rf() {
-       if (kA) return FA;
-       kA = 1;
-       let PP = hf();
-       class JP extends PP {
-         constructor(PP) {
-           super(PP), this.type = "comment"
-         }
+     function Nt(tt, pt) {
+       if (tt.activeCamera) {
+         const ht = pt.MULTIVIEW;
+         pt.MULTIVIEW = null !== tt.activeCamera.outputRenderTarget && tt.activeCamera.outputRenderTarget.getViewCount() > 1, pt.MULTIVIEW != ht && pt.markAsUnprocessed()
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4603-L4612` → after: `L2113-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2113-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2113-L2117) · [Before (L4603-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4603-L4612)

```diff
-     function Xf() {
-       if (eA) return qA;
-       eA = 1;
-       let PP, JP, RP, AP, {
-           isClean: fP,
-           my: sP
-         } = nf(),
-         SP = af(),
-         GP = rf(),
-         lP = hf();
+     function wt(tt, pt, ht) {
+       const Lt = pt.ORDER_INDEPENDENT_TRANSPARENCY,
+         Rt = pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       pt.ORDER_INDEPENDENT_TRANSPARENCY = tt.useOrderIndependentTransparency && ht, pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !tt.Vr().getCaps().textureFloatLinearFiltering, Lt === pt.ORDER_INDEPENDENT_TRANSPARENCY && Rt === pt.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || pt.markAsU … [truncated]
+     }
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4614-L4615` → after: `L2119-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2119-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2119-L2178) · [Before (L4614-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4614-L4615)

```diff
-       function wP(PP) {
-         return PP.map((PP => (PP.nodes && (PP.nodes = wP(PP.nodes)), delete PP.source, PP)))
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

#### 200. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4618-L4795` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2183-L2190) · [Before (L4618-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4618-L4795)

```diff
-       function IP(PP) {
-         if (PP[fP] = !1, PP.proxyOf.nodes)
-           for (let JP of PP.proxyOf.nodes) IP(JP)
-       }
-       class gP extends lP {
-         append() {
-           for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-           for (let AP of JP) {
-             let PP = this.normalize(AP, this.last);
-             for (let JP of PP) this.proxyOf.nodes.push(JP)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(PP) {
-           if (super.cleanRaws(PP), this.nodes)
-             for (let JP of this.nodes) JP.cleanRaws(PP)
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

#### 201. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4798-L4818` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2193-L2196) · [Before (L4798-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4798-L4818)

```diff
-     function of() {
-       if (KA) return dA;
-       KA = 1;
-       let PP, JP, RP = Xf();
-       class AP extends RP {
-         constructor(PP) {
-           super({
-             type: "document",
-             ...PP
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new PP(new JP, this, RP).stringify()
-         }
-       }
- ... (5 more removed lines; see GitHub link above)
+     function Vt(tt, pt, ht) {
+       const Lt = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       ht && Lt.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       pt.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4821-L4827` → after: `L2199-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2199-L2207) · [Before (L4821-L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4821-L4827)

```diff
-     function Nf() {
-       if (QA) return BA;
-       QA = 1;
-       let PP = {};
-       return BA = function(JP) {
-         PP[JP] || (PP[JP] = !0, "undefined" !== typeof console && console.warn && console.warn(JP))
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

#### 203. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4830-L4848` → after: `L2210-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2210-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2210-L2259) · [Before (L4830-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4830-L4848)

```diff
-     function Ff() {
-       if (MA) return CA;
-       MA = 1;
-       class PP {
-         constructor(PP) {
-           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = PP, JP.node && JP.node.source) {
-             let PP = JP.node.rangeBy(JP);
-             this.line = PP.start.line, this.column = PP.start.column, this.endLine = PP.end.line, this.endColumn = PP.end.column
-           }
-           for (let RP in JP) this[RP] = JP[RP]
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

#### 204. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4853-L4874` → after: `L2270-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2270-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2270-L2294) · [Before (L4853-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4853-L4874)

```diff
-     function kf() {
-       if (tA) return UA;
-       tA = 1;
-       let PP = Ff();
-       class JP {
-         constructor(PP, JP, RP) {
-           this.processor = PP, this.messages = [], this.root = JP, this.opts = RP, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(JP) {
-           let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           RP.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (RP.plugin = this.lastPlugin.postcssPlugin);
-           let AP = new PP(JP, RP);
-           return this.messages.push(AP), AP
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

#### 205. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4877` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2297) · [Before (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4877)

```diff
-       return UA = JP, JP.default = JP, UA
+       return ht
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4880-L4895` → after: `L2300-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2300-L2304) · [Before (L4880-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4880-L4895)

```diff
-     function qf() {
-       if (uA) return EA;
-       uA = 1;
-       let PP = Xf();
-       class JP extends PP {
-         constructor(PP) {
-           super(PP), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
-       }
-       return EA = JP, JP.default = JP, PP.registerAtRule(JP), EA
+     function At(tt, pt) {
+       pt.forEach(((pt, ht) => {
+         const Lt = `vp_${ht}_info`;
+         tt.setFloat4(Lt, pt.offset, pt.stride, pt.type, pt.normalized ? 1 : 0)
+       }))
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4898-L4921` → after: `L2371-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2371-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2371-L2377) · [Before (L4898-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4898-L4921)

```diff
-     function ef() {
-       if (Jf) return Pf;
-       Jf = 1;
-       let PP, JP, RP = Xf();
-       class AP extends RP {
-         constructor(PP) {
-           super(PP), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(PP, JP, RP) {
-           let AP = super.normalize(PP);
-           if (JP)
-             if ("prepend" === RP) this.nodes.length > 1 ? JP.raws.before = this.nodes[1].raws.before : delete JP.raws.before;
-             else if (this.first !== JP)
-             for (let fP of AP) fP.raws.before = JP.raws.before;
-           return AP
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

#### 208. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4930-L4948` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2381-L2389) · [Before (L4930-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4930-L4948)

```diff
-     function df() {
-       if (Af) return Rf;
-       Af = 1;
-       let PP = {
-         comma: JP => PP.split(JP, [","], !0),
-         space: JP => PP.split(JP, [" ", "\n", "\t"]),
-         split(PP, JP, RP) {
-           let AP = [],
-             fP = "",
-             sP = !1,
-             SP = 0,
-             GP = !1,
-             lP = "",
-             wP = !1;
-           for (let IP of PP) wP ? wP = !1 : "\\" === IP ? wP = !0 : GP ? IP === lP && (GP = !1) : '"' === IP || "'" === IP ? (GP = !0, lP = IP) : "(" === IP ? SP += 1 : ")" === IP ? SP > 0 && (SP -= 1) : 0 === SP && JP.includes(IP) && (sP = !0), sP ? ("" !== fP && AP.push(fP.trim … [truncated]
-           return (RP || "" !== fP) && AP.push(fP.trim()), AP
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

#### 209. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4950-L4961` → after: `L2391-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2391-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2391-L2443) · [Before (L4950-L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4950-L4961)

```diff
- 
-     function Kf() {
-       if (sf) return ff;
-       sf = 1;
-       let PP = Xf(),
-         JP = df();
-       class RP extends PP {
-         constructor(PP) {
-           super(PP), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return JP.comma(this.selector)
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

#### 210. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4963-L4966` → after: `L2445-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2445-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2445-L2483) · [Before (L4963-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4963-L4966)

```diff
-         set selectors(PP) {
-           let JP = this.selector ? this.selector.match(/,\s*/) : null,
-             RP = JP ? JP[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = PP.join(RP)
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

#### 211. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4969-L5117` → after: `L2487-L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2487-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2487-L2500) · [Before (L4969-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L4969-L5117)

```diff
-       return ff = RP, RP.default = RP, PP.registerRule(RP), ff
-     }
- 
-     function Bf() {
-       if (Gf) return Sf;
-       Gf = 1;
-       let PP = af(),
-         JP = function() {
-           if (VA) return bA;
-           VA = 1;
-           const PP = "'".charCodeAt(0),
-             JP = '"'.charCodeAt(0),
-             RP = "\\".charCodeAt(0),
-             AP = "/".charCodeAt(0),
-             fP = "\n".charCodeAt(0),
-             sP = " ".charCodeAt(0),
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

#### 212. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L5120-L9461` → after: `L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2534) · [Before (L5120-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L5120-L9461)

```diff
-         atrule(PP) {
-           let JP, RP, fP, sP = new AP;
-           sP.name = PP[1].slice(1), "" === sP.name && this.unnamedAtrule(sP, PP), this.init(sP, PP[2]);
-           let SP = !1,
-             GP = !1,
-             lP = [],
-             wP = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (JP = (PP = this.tokenizer.nextToken())[0], "(" === JP || "[" === JP ? wP.push("(" === JP ? ")" : "]") : "{" === JP && wP.length > 0 ? wP.push("}") : JP === wP[wP.length - 1] && wP.pop(), 0 === wP.length) {
-               if (";" === JP) {
-                 sP.source.end = this.YH(PP[2]), sP.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === JP) {
-                 GP = !0;
-                 break
- ... (4326 more removed lines; see GitHub link above)
+         return this._linesIndexBuffer
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L9463-L9492` → after: `L2536-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2536-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2536-L2538) · [Before (L9463-L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L9463-L9492)

```diff
-     }
- 
-     function KG(PP, JP) {
-       return "string" == typeof(PP = "string" == typeof PP && JP && JP[PP] ? JP[PP] : PP) ? {
-         type: PP
-       } : "function" == typeof PP ? {
-         type: PP.name,
-         exec: PP
-       } : PP
-     }
- 
-     function BG(PP) {
-       return function(JP) {
-         return PP === JP
-       }
-     }
- ... (14 more removed lines; see GitHub link above)
+       canIntersects(tt) {
+         const pt = this.I6();
+         return !!pt && tt.intersectsBox(pt.boundingBox)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L9494-L9870` → after: `L2540-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2540-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2540-L2562) · [Before (L9494-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L9494-L9870)

```diff
-     }
- 
-     function MG(PP, JP, RP) {
-       var AP = JP,
-         fP = !1;
-       return [PP.filter((function(PP) {
-         if ("xstate.assign" === PP.type) {
-           fP = !0;
-           var JP = Object.assign({}, AP);
-           return "function" == typeof PP.assignment ? JP = PP.assignment(AP, RP) : Object.keys(PP.assignment).forEach((function(fP) {
-             JP[fP] = "function" == typeof PP.assignment[fP] ? PP.assignment[fP](AP, RP) : PP.assignment[fP]
-           })), AP = JP, !1
-         }
-         return !0
-       })), AP, fP]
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

#### 215. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L9874-L10144` → after: `L2566-L2572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2566-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2566-L2572) · [Before (L9874-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L9874-L10144)

```diff
-     }
-     const Jl = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function Rl(PP) {
-       let {
-         mutation: JP,
-         target: RP,
-         type: AP,
-         imageMap: fP,
-         errorHandler: sP
-       } = PP;
-       try {
-         const PP = function(PP, JP) {
-           try {
-             return JP === cS.WebGL ? PP.getContext("webgl") || PP.getContext("experimental-webgl") : PP.getContext("webgl2")
-           } catch (RP) {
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

#### 216. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L10146-L10487` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2574) · [Before (L10146-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L10146-L10487)

```diff
-       },
-       ll = "[replayer]",
-       wl = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function Il(PP) {
-       return PP.type == rS.IncrementalSnapshot && (PP.data.source == XS.TouchMove || PP.data.source == XS.MouseInteraction && PP.data.type == oS.TouchStart)
-     }
-     class gl {
-       constructor(PP, JP) {
-         var RP = this;
-         if (sP(this, "wrapper"), sP(this, "iframe"), sP(this, "UNSAFE_replayCanvas", !1), sP(this, "service"), sP(this, "speedService"), sP(this, "config"), sP(this, "usingVirtualDom", !1), sP(this, "virtualDom", new Ys), sP(this, "mouse"), sP(this, "mouseTail", null), sP(this, " … [truncated]
- ... (326 more removed lines; see GitHub link above)
+         return bt
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L10489-L10574` → after: `L2576-L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2576-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2576-L2586) · [Before (L10489-L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L10489-L10574)

```diff
-       addEvent(PP) {
-         const JP = this.config.unpackFn ? this.config.unpackFn(PP) : PP;
-         Il(JP) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: JP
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

#### 218. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L10576-L10607` → after: `L2588-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2588-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2588-L2596) · [Before (L10576-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L10576-L10607)

```diff
-       }
-       attachDocumentToIframe(PP, JP) {
-         const RP = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           AP = [],
-           fP = new Set,
-           sP = (PP, sP) => {
-             "DIALOG" === PP.nodeName && fP.add(PP), this.collectIframeAndAttachDocument(AP, PP);
-             const SP = RP.getMeta(PP);
-             if ((null == SP ? void 0 : SP.type) === qS.Element && "HTML" === (null == SP ? void 0 : SP.tagName.toUpperCase())) {
-               const {
-                 documentElement: PP,
-                 head: RP
-               } = JP.contentDocument;
-               this.insertStyleRules(PP, RP)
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

#### 219. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L10663-L10685` → after: `L2601-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2601-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2601-L2611) · [Before (L10663-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L10663-L10685)

```diff
-       async deserializeAndPreloadCanvasEvents(PP, JP) {
-         if (!this.canvasEventMap.has(JP)) {
-           const RP = {
-             isUnchanged: !0
-           };
-           if ("commands" in PP) {
-             const AP = await Promise.all(PP.commands.map((async PP => {
-               const JP = await Promise.all(PP.args.map(Pl(this.imageMap, null, RP)));
-               return {
-                 ...PP,
-                 args: JP
-               }
-             })));
-             !1 === RP.isUnchanged && this.canvasEventMap.set(JP, {
-               ...PP,
-               commands: AP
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

#### 220. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L10689-L11078` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2616-L2617) · [Before (L10689-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L10689-L11078)

```diff
-       applyIncremental(PP, JP) {
-         var RP, AP, fP;
-         const {
-           data: sP
-         } = PP;
-         switch (sP.source) {
-           case XS.Mutation:
-             try {
-               this.applyMutation(sP, JP)
-             } catch (SP) {
-               this.warn(`Exception in mutation ${SP.message||SP}`, sP)
-             }
-             break;
-           case XS.Drag:
-           case XS.TouchMove:
-           case XS.MouseMove:
- ... (374 more removed lines; see GitHub link above)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L11080-L11166` → after: `L2619-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2619-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2619-L2624) · [Before (L11080-L11166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L11080-L11166)

```diff
-       applyStyleSheetMutation(PP) {
-         var JP;
-         let RP = null;
-         PP.styleId ? RP = this.styleMirror.getStyle(PP.styleId) : PP.id && (RP = (null == (JP = this.mirror.hSP(PP.id)) ? void 0 : JP.sheet) || null), RP && (PP.source === XS.StyleSheetRule ? this.applyStyleSheetRule(PP, RP) : PP.source === XS.StyleDeclaration && this.applyStyleD … [truncated]
-       }
-       applyStyleSheetRule(PP, JP) {
-         var RP, AP, fP, sP;
-         if (null == (RP = PP.adds) || RP.forEach((PP => {
-             let {
-               rule: RP,
-               index: AP
-             } = PP;
-             try {
-               if (Array.isArray(AP)) {
-                 const {
-                   positions: PP,
- ... (71 more removed lines; see GitHub link above)
+       clone(tt, pt) {
+         const ht = new kt(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, tt, pt, !1);
+         if (!this.IsGlobal) {
+           const tt = this.I6();
+           if (!tt) return ht;
+           ht._boundingInfo = new bt.b(tt.minimum, tt.maximum)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L11168-L11239` → after: `L2626-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2626-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2626-L2644) · [Before (L11168-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L11168-L11239)

```diff
-         if (GP) {
-           const {
-             node: AP,
-             mutation: fP
-           } = GP;
-           JP.insertBefore(AP, RP.nextSibling), delete PP[fP.node.id], delete this.legacy_missingNodeRetryMap[fP.node.id], (fP.previousId || fP.nextId) && this.legacy_resolveMissingNode(PP, JP, AP, fP)
-         }
-       }
-       moveAndHover(PP, JP, RP, AP, fP) {
-         const sP = this.mirror.hSP(RP);
-         if (!sP) return this.debugNodeNotFound(fP, RP);
-         const SP = nS(sP, this.iframe),
-           GP = PP * SP.absoluteScale + SP.x,
-           lP = JP * SP.absoluteScale + SP.y;
-         this.mouse.style.left = `${GP}px`, this.mouse.style.top = `${lP}px`, AP || this.drawMouseTail({
-           x: GP,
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

#### 223. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L11242-L11249` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/336.js#L2648) · [Before (L11242-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/336.js#L11242-L11249)

```diff
-     }
-     const {
-       addCustomEvent: jl
-     } = rG, {
-       freezePage: vl
-     } = rG, {
-       takeFullSnapshot: yl
-     } = rG
+     }(Lt = kt.prototype).projectToRef ?? (Lt.projectToRef = (0, et.j)("SubMesh", "projectToRef"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L26` → after: `L4-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L229) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L26)

```diff
-   45042: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => jP,
-       installListedShaderPack: () => gP
-     });
-     var AP = RP(8653),
-       fP = RP(5006),
-       sP = RP(1453),
-       SP = RP(8718),
-       GP = RP(5002),
-       lP = RP(4997),
-       wP = RP(8754),
-       IP = RP(8746);
-     async function gP(PP) {
-       const JP = await (0, SP.loadPageShaderPackCompiler)();
-       if (null === JP) return {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L29-L82` → after: `L232-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L232-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/337.js#L232-L349) · [Before (L29-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/337.js#L29-L82)

```diff
-     async function jP(PP, JP) {
-       const RP = await async function(PP) {
-         let {
-           packId: JP,
-           sourceHash: RP
-         } = PP;
-         try {
-           const PP = await fetch(`${sP.clientSideServerUrls.s3Url}/${(0,AP.U)(JP,RP)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!PP.ok) return console.error(`Failed to download shader pack ${JP} (${PP.status})`), null;
-           const fP = await PP.json();
-           return "object" !== typeof fP || null === fP ? (console.error(`Shader pack ${JP}'s source isn't an object`), null) : fP
-         } catch (fP) {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L5-L24` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L11) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/338.js#L5-L24)

```diff
-   45046: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       FirebaseError: () => AP.c,
-       SDK_VERSION: () => AP.g,
-       _DEFAULT_ENTRY_NAME: () => AP.i,
-       mSP: () => AP.m,
-       _addOrOverwriteComponent: () => AP.n,
-       _apps: () => AP.o,
-       _clearComponents: () => AP.s,
-       _components: () => AP.t,
-       _getProvider: () => AP.u,
-       _registerComponent: () => AP.w,
-       _removeServiceInstance: () => AP.z,
-       deleteApp: () => AP.D,
-       getApp: () => AP.I,
-       getApps: () => AP.E,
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L27` → after: `L13-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L13-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/338.js#L13-L569) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L27)

```diff
-     var AP = RP(45053);
-     (0, AP.Q)("firebase", "9.23.0", "app")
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L6) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L5-L30)

```diff
-   45064: (PP, JP, RP) => {
-     RP.d(JP, {
-       $: () => zP,
-       A: () => gP,
-       D: () => IP,
-       H: () => jP,
-       L: () => eP,
-       M: () => yP,
-       O: () => pP,
-       Q: () => aP,
-       T: () => LP,
-       X: () => HP,
-       ab: () => xP,
-       bb: () => mP,
-       c: () => vP,
-       cb: () => WP,
- ... (10 more removed lines; see GitHub link above)
+   45327: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => vh
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L32-L132` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L15) · [Before (L32-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L32-L132)

```diff
-     const AP = function(PP) {
-         const JP = [];
-         let RP = 0;
-         for (let AP = 0; AP < PP.length; AP++) {
-           let fP = PP.charCodeAt(AP);
-           fP < 128 ? JP[RP++] = fP : fP < 2048 ? (JP[RP++] = fP >> 6 | 192, JP[RP++] = 63 & fP | 128) : 55296 === (64512 & fP) && AP + 1 < PP.length && 56320 === (64512 & PP.charCodeAt(AP + 1)) ? (fP = 65536 + ((1023 & fP) << 10) + (1023 & PP.charCodeAt(++AP)), JP[RP++] = fP >> 1 … [truncated]
-         }
-         return JP
-       },
-       fP = {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L134-L194` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L17-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L17-L23) · [Before (L134-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L134-L194)

```diff
-     const SP = function(PP) {
-         return function(PP) {
-           const JP = AP(PP);
-           return fP.encodeByteArray(JP, !0)
-         }(PP).replace(/\./g, "")
-       },
-       GP = function(PP) {
-         try {
-           return fP.decodeString(PP, !0)
-         } catch (JP) {
-           console.error("base64Decode failed: ", JP)
-         }
-         return null
-       };
-     const lP = () => function() {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L198-L199` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L28-L33) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L198-L199)

```diff
-     function yP() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function kt(tt) {
+       let {
+         code: pt,
+         unbound: ht
+       } = tt;
+       return `${pt}:${ht}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L202-L203` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L36-L37) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L202-L203)

```diff
-     function zP() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(yP())
+     function mt(tt, pt) {
+       return pt[1] - tt[1] || (tt[0] < pt[0] ? -1 : 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L206-L208` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L74-L79) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L206-L208)

```diff
-     function pP() {
-       const PP = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof PP && void 0 !== PP.id
+     function Ot(tt) {
+       var pt;
+       const ht = Tt[tt];
+       if (void 0 !== ht) return ht;
+       const Lt = null !== (pt = /^(?:Key|Digit)(.)$/.exec(tt)) && void 0 !== pt ? pt : /^Numpad(.+)$/.exec(tt);
+       return null !== Lt ? tt.startsWith("Numpad") ? `Num ${Lt[1]}` : Lt[1] : tt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L211-L212` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L86-L91) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L211-L212)

```diff
-     function xP() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function qt(tt) {
+       const pt = Math.max(0, Math.floor(tt / 1e3)),
+         ht = Math.floor(pt / 3600),
+         Lt = Math.floor(pt % 3600 / 60),
+         Rt = String(pt % 60).padStart(2, "0");
+       return ht > 0 ? `${ht}:${String(Lt).padStart(2,"0")}:${Rt}` : `${Lt}:${Rt}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L215-L217` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L94-L95) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L215-L217)

```diff
-     function LP() {
-       const PP = yP();
-       return PP.indexOf("MSIE ") >= 0 || PP.indexOf("Trident/") >= 0
+     function ot(tt, pt) {
+       return getComputedStyle(tt).getPropertyValue(pt).trim()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L220-L224` → after: `L98-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L98-L105) · [Before (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L220-L224)

```diff
-     function HP() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (PP) {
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L228-L238` → after: `L109-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L109-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L109-L147) · [Before (L228-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L228-L238)

```diff
-     function ZP() {
-       return new Promise(((PP, JP) => {
-         try {
-           let RP = !0;
-           const AP = "validate-browser-context-for-indexeddb-analytics-module",
-             fP = self.indexedDB.open(AP);
-           fP.onsuccess = () => {
-             fP.result.close(), RP || self.indexedDB.deleteDatabase(AP), PP(!0)
-           }, fP.onupgradeneeded = () => {
-             RP = !1
-           }, fP.onerror = () => {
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L240` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L149-L154) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L240)

```diff
-             JP((null === (PP = fP.error) || void 0 === PP ? void 0 : PP.message) || "")
+             Lt = requestAnimationFrame(At);
+             const Ut = (null !== (bt = pt.current) && void 0 !== bt ? bt : tt.getPositionMs()) / Math.max(1, tt.timeline.durationMs) * 100;
+             Ut !== Rt && (Rt = Ut, ht.current.style.setProperty("--brv-position", `${Ut}%`))
+           };
+           return At(), () => {
+             cancelAnimationFrame(Lt)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L242-L243` → after: `L156-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L156-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L156-L163) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L242-L243)

```diff
-         } catch (RP) {
-           JP(RP)
+         }), [tt])
+       }(pt, jt, Yt), (0, Lt.useEffect)((() => {
+         const tt = Yt.current,
+           pt = new ResizeObserver((() => {
+             Dt(tt.clientWidth)
+           }));
+         return pt.observe(tt), () => {
+           pt.disconnect()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L245` → after: `L165-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L165-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L165-L350) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L245)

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

#### 14. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L248-L253` → after: `L364-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L364-L371) · [Before (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L248-L253)

```diff
-     function nP() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class DP extends Error {
-       constructor(PP, JP, RP) {
-         super(JP), this.code = PP, this.customData = RP, this.name = "FirebaseError", Object.setPrototypeOf(this, DP.prototype), Error.captureStackTrace && Error.captureStackTrace(this, TP.prototype.create)
+     function Pt(tt) {
+       const pt = tt.filter((tt => tt.endMs > tt.startMs)).sort(((tt, pt) => tt.startMs - pt.startMs)),
+         ht = [];
+       for (const Lt of pt) {
+         const tt = ht.at(-1);
+         void 0 !== tt && Lt.startMs <= tt.endMs ? tt.endMs = Math.max(tt.endMs, Lt.endMs) : ht.push({
+           ...Lt
+         })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L257-L271` → after: `L376-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L376-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L376-L411) · [Before (L257-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L257-L271)

```diff
-       constructor(PP, JP, RP) {
-         this.service = PP, this.serviceName = JP, this.errors = RP
-       }
-       create(PP) {
-         const JP = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           RP = `${this.service}/${PP}`,
-           AP = this.errors[PP],
-           fP = AP ? function(PP, JP) {
-             return PP.replace(hP, ((PP, RP) => {
-               const AP = JP[RP];
-               return null != AP ? String(AP) : `<${RP}?>`
-             }))
-           }(AP, JP) : "Error",
-           sP = `${this.serviceName}: ${fP} (${RP}).`;
-         return new DP(RP, sP, JP)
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L277-L279` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L416) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L277-L279)

```diff
-       for (const JP in PP)
-         if (Object.prototype.hasOwnProperty.call(PP, JP)) return !1;
-       return !0
+       return [...tt].sort(((tt, pt) => tt.startMs - pt.startMs))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L283-L292` → after: `L420-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L420-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L420-L496) · [Before (L283-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L283-L292)

```diff
-       if (PP === JP) return !0;
-       const RP = Object.keys(PP),
-         AP = Object.keys(JP);
-       for (const fP of RP) {
-         if (!AP.includes(fP)) return !1;
-         const RP = PP[fP],
-           sP = JP[fP];
-         if (iP(RP) && iP(sP)) {
-           if (!YP(RP, sP)) return !1
-         } else if (RP !== sP) return !1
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L299-L300` → after: `L510-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L510-L535) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L299-L300)

```diff
-     function iP(PP) {
-       return null !== PP && "object" === typeof PP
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L304-L308` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L539-L540) · [Before (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L304-L308)

```diff
-       const JP = [];
-       for (const [RP, AP] of Object.entries(PP)) Array.isArray(AP) ? AP.forEach((PP => {
-         JP.push(encodeURIComponent(RP) + "=" + encodeURIComponent(PP))
-       })) : JP.push(encodeURIComponent(RP) + "=" + encodeURIComponent(AP));
-       return JP.length ? "&" + JP.join("&") : ""
+       var pt, ht, Lt;
+       return tt.type === ut.b.IncrementalSnapshot ? Nt.has(null !== (ht = null === (Lt = tt.data) || void 0 === Lt ? void 0 : Lt.source) && void 0 !== ht ? ht : -1) : tt.type === ut.b.Custom && (null === (pt = tt.data) || void 0 === pt ? void 0 : pt.tag) === wt
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L312-L318` → after: `L553-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L553-L561) · [Before (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L312-L318)

```diff
-       const JP = {};
-       return PP.replace(/^\?/, "").split("&").forEach((PP => {
-         if (PP) {
-           const [RP, AP] = PP.split("=");
-           JP[decodeURIComponent(RP)] = decodeURIComponent(AP)
-         }
-       })), JP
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L322-L325` → after: `L565-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L565-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L565-L601) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L322-L325)

```diff
-       const JP = PP.indexOf("?");
-       if (!JP) return "";
-       const RP = PP.indexOf("#", JP);
-       return PP.substring(JP, RP > 0 ? RP : void 0)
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L329-L330` → after: `L605-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L605-L623) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L329-L330)

```diff
-       const RP = new XP(PP, JP);
-       return RP.subscribe.bind(RP)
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L334-L335` → after: `L628-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L628-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L628-L652) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L334-L335)

```diff
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = JP, this.task.then((() => {
-           PP(this)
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L337` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L654-L656) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L337)

```diff
-           this.error(PP)
+           console.error("Failed to refresh the replay's URLs.", tt), ht = !0
+         })).finally((() => {
+           this.inFlight = !1, ht && this.request()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L340-L342` → after: `L659-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L659-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L659-L708) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L340-L342)

```diff
-       next(PP) {
-         this.forEachObserver((JP => {
-           JP.next(PP)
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L345-L373` → after: `L711-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L711-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L711-L751) · [Before (L345-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L345-L373)

```diff
-       error(PP) {
-         this.forEachObserver((JP => {
-           JP.error(PP)
-         })), this.close(PP)
-       }
-       complete() {
-         this.forEachObserver((PP => {
-           PP.complete()
-         })), this.close()
-       }
-       subscribe(PP, JP, RP) {
-         let AP;
-         if (void 0 === PP && void 0 === JP && void 0 === RP) throw new Error("Missing Observer.");
-         AP = function(PP, JP) {
-           if ("object" !== typeof PP || null === PP) return !1;
-           for (const RP of JP)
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L375-L376` → after: `L753-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L753-L758) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L375-L376)

```diff
-       unsubscribeOne(PP) {
-         void 0 !== this.observers && void 0 !== this.observers[PP] && (delete this.observers[PP], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       replaceUrls(tt) {
+         this.urls.reset(kp(tt));
+         for (const pt of this.chunks) {
+           const ht = tt.find((tt => tt.startMs === pt.chunk.startMs && tt.endMs === pt.chunk.endMs));
+           void 0 !== ht && (pt.chunk = ht, "failed" === pt.status && (pt.status = "idle"))
+         }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L378-L380` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L760-L761) · [Before (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L378-L380)

```diff
-       forEachObserver(PP) {
-         if (!this.finalized)
-           for (let JP = 0; JP < this.observers.length; JP++) this.sendOne(JP, PP)
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L382-L388` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L763-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L763-L775) · [Before (L382-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L382-L388)

```diff
-       sendOne(PP, JP) {
-         this.task.then((() => {
-           if (void 0 !== this.observers && void 0 !== this.observers[PP]) try {
-             JP(this.observers[PP])
-           } catch (RP) {
-             "undefined" !== typeof console && console.error && console.error(RP)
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

#### 30. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L391-L394` → after: `L778-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L778-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L778-L814) · [Before (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L391-L394)

```diff
-       close(PP) {
-         this.finalized || (this.finalized = !0, void 0 !== PP && (this.finalError = PP), this.task.then((() => {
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L398-L402` → after: `L818-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L818-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L818-L851) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L398-L402)

```diff
-     function oP() {}
-     const NP = 1e3,
-       cP = 2,
-       FP = 144e5,
-       kP = .5;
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L405-L408` → after: `L854-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L854-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L854-L961) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L405-L408)

```diff
-       let JP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cP;
-       const RP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NP) * Math.pow(JP, PP),
-         AP = Math.round(kP * RP * (Math.random() - .5) * 2);
-       return Math.min(FP, RP + AP)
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

#### 33. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L412-L450` → after: `L965-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L965-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L965-L977) · [Before (L412-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L412-L450)

```diff
-       return PP && PP._delegate ? PP._delegate : PP
-     }
-   },
-   45053: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => sP.j,
-       g: () => gJ,
-       i: () => EP,
-       m: () => RJ,
-       n: () => AJ,
-       o: () => PJ,
-       s: () => GJ,
-       t: () => JJ,
-       u: () => sJ,
-       w: () => fJ,
-       z: () => SJ,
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

#### 34. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L452-L456` → after: `L979-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L979-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L979-L1018) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L452-L456)

```diff
-         return pP(PP[JP])
-       },
-       set: (PP, JP, RP) => (PP[JP] = RP, !0),
-       has: (PP, JP) => PP instanceof IDBTransaction && ("done" === JP || "store" === JP) || JP in PP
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L458-L468` → after: `L1020-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1020-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1020-L1031) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L458-L468)

```diff
-     function yP(PP) {
-       return PP !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (GP || (GP = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(PP) ? function() {
-         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
-         return PP.apply(xP(this), RP), pP(lP.get(this))
-       } : function() {
-         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
-         return pP(PP.apply(xP(this), RP))
-       } : function(JP) {
-         for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
-         const sP = PP.call(xP(this), JP, ...AP);
-         return IP.set(sP, JP.sort ? JP.sort() : [JP]), pP(sP)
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

#### 36. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L473-L489` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1046) · [Before (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L473-L489)

```diff
-       return "function" === typeof PP ? yP(PP) : (PP instanceof IDBTransaction && function(PP) {
-         if (wP.has(PP)) return;
-         const JP = new Promise(((JP, RP) => {
-           const AP = () => {
-               PP.removeEventListener("complete", fP), PP.removeEventListener("error", sP), PP.removeEventListener("abort", sP)
-             },
-             fP = () => {
-               JP(), AP()
-             },
-             sP = () => {
-               RP(PP.error || new DOMException("AbortError", "AbortError")), AP()
-             };
-           PP.addEventListener("complete", fP), PP.addEventListener("error", sP), PP.addEventListener("abort", sP)
-         }));
-         wP.set(PP, JP)
-       }(PP), JP = PP, (SP || (SP = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((PP => JP instanceof PP)) ? new Proxy(PP, vP) : PP);
- ... (1 more removed lines; see GitHub link above)
+       return Yp.test(tt.replace(op, '""'))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L493-L517` → after: `L1050-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1050-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1050-L1063) · [Before (L493-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L493-L517)

```diff
-       if (PP instanceof IDBRequest) return function(PP) {
-         const JP = new Promise(((JP, RP) => {
-           const AP = () => {
-               PP.removeEventListener("success", fP), PP.removeEventListener("error", sP)
-             },
-             fP = () => {
-               JP(pP(PP.result)), AP()
-             },
-             sP = () => {
-               RP(PP.error), AP()
-             };
-           PP.addEventListener("success", fP), PP.addEventListener("error", sP)
-         }));
-         return JP.then((JP => {
-           JP instanceof IDBCursor && lP.set(JP, PP)
-         })).catch((() => {})), jP.set(JP, PP), JP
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

#### 38. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L520-L532` → after: `L1066-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1066-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1066-L1072) · [Before (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L520-L532)

```diff
-       if (!(PP instanceof IDBDatabase) || JP in PP || "string" !== typeof JP) return;
-       if (ZP.get(JP)) return ZP.get(JP);
-       const RP = JP.replace(/FromIndex$/, ""),
-         AP = JP !== RP,
-         fP = HP.includes(RP);
-       if (!(RP in (AP ? IDBIndex : IDBObjectStore).prototype) || !fP && !LP.includes(RP)) return;
-       const sP = async function(PP) {
-         const JP = this.transaction(PP, fP ? "readwrite" : "readonly");
-         let sP = JP.store;
-         for (var SP = arguments.length, GP = new Array(SP > 1 ? SP - 1 : 0), lP = 1; lP < SP; lP++) GP[lP - 1] = arguments[lP];
-         return AP && (sP = sP.index(GP.shift())), (await Promise.all([sP[RP](...GP), fP && JP.done]))[0]
-       };
-       return ZP.set(JP, sP), sP
+       const ht = jp(tt, pt);
+       if (lp(ht) || "open" === Xp(ht)) return "";
+       if (!ht.includes("\\")) return ht;
+       const Lt = function(tt) {
+         return tt.replace(Qp, ((tt, pt, ht) => void 0 !== pt ? String.fromCodePoint(Math.min(parseInt(pt, 16), 1114111)) : null !== ht && void 0 !== ht ? ht : ""))
+       }(ht);
+       return jp(Lt, pt) !== Lt || lp(Lt) ? "" : ht
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L616-L619` → after: `L1076-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1076-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1076-L1108) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L616-L619)

```diff
-       try {
-         PP.container.oV(JP)
-       } catch (RP) {
-         aP.debug(`Component ${JP.name} failed to register with FirebaseApp ${PP.name}`, RP)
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

#### 40. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L624` → after: `L1114-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1114-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1114-L1125) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L624)

```diff
-       PP.container.addOrOverwriteComponent(JP)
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

#### 41. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L628-L632` → after: `L1129-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1129-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1129-L1147) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L628-L632)

```diff
-       const JP = PP.name;
-       if (JJ.has(JP)) return aP.debug(`There were multiple attempts to register component ${JP}.`), !1;
-       JJ.set(JP, PP);
-       for (const RP of PJ.values()) RJ(RP, PP);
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

#### 42. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L635-L639` → after: `L1176-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1176-L1180) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L635-L639)

```diff
-     function sJ(PP, JP) {
-       const RP = PP.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return RP && RP.triggerHeartbeat(), PP.container.getProvider(JP)
+     function Hp(tt) {
+       const pt = tt.attributes,
+         ht = null === pt || void 0 === pt ? void 0 : pt.rel,
+         Lt = null === pt || void 0 === pt ? void 0 : pt.href;
+       return "link" === tt.tagName && "string" === typeof ht && ht.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Lt ? Lt : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L642-L644` → after: `L1183-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1183-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1183-L1200) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L642-L644)

```diff
-     function SJ(PP, JP) {
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EP;
-       sJ(PP, JP).clearInstance(RP)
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

#### 44. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L647-L648` → after: `L1203-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1203-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1203-L1252) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L647-L648)

```diff
-     function GJ() {
-       JJ.clear()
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

#### 45. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L650-L663` → after: `L1254-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1254-L1256) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L650-L663)

```diff
-     const lJ = {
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
-       wJ = new sP.f("app", "Firebase", lJ);
+     const zp = "brv-styles",
+       ap = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       Ep = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L665-L666` → after: `L1258-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1258-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1258-L1316) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L665-L666)

```diff
-       constructor(PP, JP, RP) {
-         this._isDeleted = !1, this._options = Object.assign({}, PP), this._config = Object.assign({}, JP), this._name = JP.name, this._automaticDataCollectionEnabled = JP.automaticDataCollectionEnabled, this._container = RP, this.container.oV(new AP.h("app", (() => this), "PUBLIC … [truncated]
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

#### 47. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L668-L669` → after: `L1318-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1318-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1318-L1324) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L668-L669)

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

#### 48. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L671-L672` → after: `L1326-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1326-L1327) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(PP) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = PP
+       destroy() {
+         this.replayer.destroy()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L674-L675` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1329-L1330) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       domOffsetAt(tt) {
+         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(tt)) - this.firstDomMs)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L677-L678` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1332-L1334) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       checkDrift(tt) {
+         const pt = this.domOffsetAt(tt);
+         pt >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - pt) > 400 && this.replayer.play(pt)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L680-L681` → after: `L1336-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1336-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1336-L1346) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L680-L681)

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

#### 52. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L683-L684` → after: `L1348-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1348-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1348-L1357) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L683-L684)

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

#### 53. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L686-L687` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1359-L1361) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       setViewport(tt) {
+         var pt;
+         null === tt || tt.width <= 0 || tt.height <= 0 || tt.width === (null === (pt = this.viewport) || void 0 === pt ? void 0 : pt.width) && tt.height === this.viewport.height || (this.viewport = tt, this.element.style.width = `${tt.width}px`, this.element.style.height = `${tt. … [truncated]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L689-L690` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1363-L1364) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L689-L690)

```diff
-       set isDeleted(PP) {
-         this._isDeleted = PP
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L692-L695` → after: `L1366-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1366-L1373) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw wJ.create("app-deleted", {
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

#### 56. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L698-L706` → after: `L1376-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1376-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1376-L1394) · [Before (L698-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L698-L706)

```diff
-     const gJ = "9.23.0";
- 
-     function jJ(PP) {
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         RP = PP;
-       if ("object" !== typeof JP) {
-         JP = {
-           name: JP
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

#### 57. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L708-L722` → after: `L1396-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1396-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1396-L1405) · [Before (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L708-L722)

```diff
-       const fP = Object.assign({
-           name: EP,
-           automaticDataCollectionEnabled: !1
-         }, JP),
-         SP = fP.name;
-       if ("string" !== typeof SP || !SP) throw wJ.create("bad-app-name", {
-         appName: String(SP)
-       });
-       if (RP || (RP = (0, sP.A)()), !RP) throw wJ.create("no-options");
-       const GP = PJ.get(SP);
-       if (GP) {
-         if ((0, sP.y)(RP, GP.options) && (0, sP.y)(fP, GP.config)) return GP;
-         throw wJ.create("duplicate-app", {
-           appName: SP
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

#### 58. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L729-L737` → after: `L1408-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1408-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1408-L1424) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L729-L737)

```diff
- 
-     function vJ() {
-       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EP;
-       const JP = PJ.get(PP);
-       if (!JP && PP === EP && (0, sP.A)()) return jJ();
-       if (!JP) throw wJ.create("no-app", {
-         appName: PP
-       });
-       return JP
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

#### 59. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L740-L741` → after: `L1427-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1427-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1427-L1452) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L740-L741)

```diff
-     function yJ() {
-       return Array.from(PJ.values())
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

#### 60. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L743-L745` → after: `L1454-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1454-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1454-L1459) · [Before (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L743-L745)

```diff
-     async function zJ(PP) {
-       const JP = PP.name;
-       PJ.has(JP) && (PJ.delete(JP), await Promise.all(PP.container.getProviders().map((PP => PP.delete()))), PP.isDeleted = !0)
+     async function Rh(tt, pt) {
+       const ht = await fetch(tt, {
+         signal: pt
+       });
+       if (!ht.ok) throw new Error(`HTTP ${ht.status}`);
+       return ht.arrayBuffer()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L747-L761` → after: `L1461-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1461-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1461-L1493) · [Before (L747-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L747-L761)

```diff
- 
-     function pJ(PP, JP, RP) {
-       var fP;
-       let sP = null !== (fP = uP[PP]) && void 0 !== fP ? fP : PP;
-       RP && (sP += `-${RP}`);
-       const SP = sP.match(/\s|\//),
-         GP = JP.match(/\s|\//);
-       if (SP || GP) {
-         const PP = [`Unable to register library "${sP}" with version "${JP}":`];
-         return SP && PP.push(`library name "${sP}" contains illegal characters (whitespace or "/")`), SP && GP && PP.push("and"), GP && PP.push(`version name "${JP}" contains illegal characters (whitespace or "/")`), void aP.warn(PP.join(" "))
-       }
-       fJ(new AP.h(`${sP}-version`, (() => ({
-         library: sP,
-         version: JP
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

#### 62. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L765-L766` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1497) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L765-L766)

```diff
-       if (null !== PP && "function" !== typeof PP) throw wJ.create("invalid-log-argument");
-       (0, fP.m)(PP, JP)
+       return `${tt}/${pt}`
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L770` → after: `L1501-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1501-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1501-L1510) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L770)

```diff
-       (0, fP.i)(PP)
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

#### 64. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L775-L806` → after: `L1513-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1513-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1513-L1519) · [Before (L775-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L775-L806)

```diff
-     function nJ() {
-       return ZJ || (ZJ = function(PP, JP) {
-         let {
-           blocked: RP,
-           upgrade: AP,
-           blocking: fP,
-           terminated: sP
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const SP = indexedDB.open(PP, JP),
-           GP = pP(SP);
-         return AP && SP.addEventListener("upgradeneeded", (PP => {
-           AP(pP(SP.result), PP.oldVersion, PP.newVersion, pP(SP.transaction), PP)
-         })), RP && SP.addEventListener("blocked", (PP => RP(PP.oldVersion, PP.newVersion, PP))), GP.then((PP => {
-           sP && PP.addEventListener("close", (() => sP())), fP && PP.addEventListener("versionchange", (PP => fP(PP.oldVersion, PP.newVersion, PP)))
-         })).catch((() => {})), GP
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

#### 65. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L808-L811` → after: `L1521-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1521-L1522) · [Before (L808-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L808-L811)

```diff
-           const PP = wJ.create("idb-set", {
-             originalErrorMessage: null === RP || void 0 === RP ? void 0 : RP.message
-           });
-           aP.warn(PP.message)
+           if (!(pt >= At.endMs)) return At;
+           ht = Rt + 1
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L816-L872` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1528-L1529) · [Before (L816-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L816-L872)

```diff
-     function TJ(PP) {
-       return `${PP.name}!${PP.options.appId}`
-     }
-     class hJ {
-       constructor(PP) {
-         this.container = PP, this._heartbeatsCache = null;
-         const JP = this.container.getProvider("app").getImmediate();
-         this.Oz = new YJ(JP), this._heartbeatsCachePromise = this.Oz.read().then((PP => (this._heartbeatsCache = PP, PP)))
-       }
-       async triggerHeartbeat() {
-         const PP = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           JP = aJ();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== JP && !this._heartbeatsCache.heartbeats.some((PP => PP.date === JP))) return this._heartbeatsCache.heartbeats.push({
-           date: JP,
-           agent: PP
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((PP => {
- ... (41 more removed lines; see GitHub link above)
+     function eh(tt, pt) {
+       return (pt - tt.startMs) / 1e3
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L875-L927` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1532-L1533) · [Before (L875-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L875-L927)

```diff
-     function aJ() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class YJ {
-       constructor(PP) {
-         this.app = PP, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, sP.X)() && (0, sP.eb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(PP) {
-             try {
-               const JP = await nJ();
-               return await JP.transaction(HJ).objectStore(HJ).get(TJ(PP))
- ... (37 more removed lines; see GitHub link above)
+     function kh(tt) {
+       return Math.max(.4, .1 * tt)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L931-L944` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1537-L1538) · [Before (L931-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L931-L944)

```diff
-       return (0, sP.s)(JSON.stringify({
-         version: 2,
-         heartbeats: PP
-       })).length
-     }
-     var WJ;
-     WJ = "", fJ(new AP.h("platform-logger", (PP => new DP(PP)), "PRIVATE")), fJ(new AP.h("heartbeat", (PP => new hJ(PP)), "PRIVATE")), pJ(TP, hP, WJ), pJ(TP, hP, "esm2017"), pJ("fire-js", "")
-   },
-   45062: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => GP,
-       h: () => fP
-     });
-     var AP = RP(45064);
+       return Math.max(.0625, Math.min(16, tt))
+     }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L946-L956` → after: `L1540-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1540-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1540-L1560) · [Before (L946-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L946-L956)

```diff
-       constructor(PP, JP, RP) {
-         this.name = PP, this.instanceFactory = JP, this.type = RP, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(PP) {
-         return this.instantiationMode = PP, this
-       }
-       setMultipleInstances(PP) {
-         return this.multipleInstances = PP, this
-       }
-       setServiceProps(PP) {
-         return this.serviceProps = PP, this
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

#### 70. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L958-L959` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1562-L1564) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L958-L959)

```diff
-       setInstanceCreatedCallback(PP) {
-         return this.onInstanceCreated = PP, this
+       failedAt(tt) {
+         const pt = Gh(this.segments, tt);
+         return null !== pt && this.failed.has(pt.sequence)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L961-L965` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1566-L1568) · [Before (L961-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L961-L965)

```diff
-     }
-     const sP = "[DEFAULT]";
-     class SP {
-       constructor(PP, JP) {
-         this.name = PP, this.container = JP, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       replaceSegments(tt, pt) {
+         for (const ht of this.slots.values()) this.release(ht);
+         this.slots.clear(), this.failed.clear(), this.segments = Uh(tt), this.segmentUrls.reset(this.segments), this.still = pt
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L967-L976` → after: `L1570-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1570-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1570-L1589) · [Before (L967-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L967-L976)

```diff
-       get(PP) {
-         const JP = this.normalizeInstanceIdentifier(PP);
-         if (!this.instancesDeferred.has(JP)) {
-           const PP = new AP.c;
-           if (this.instancesDeferred.set(JP, PP), this.isInitialized(JP) || this.shouldAutoInitialize()) try {
-             const RP = this.getOrInitializeService({
-               instanceIdentifier: JP
-             });
-             RP && PP.resolve(RP)
-           } catch (RP) {}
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

#### 73. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L980-L994` → after: `L1592-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1592-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1592-L1605) · [Before (L980-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L980-L994)

```diff
-       getImmediate(PP) {
-         var JP;
-         const RP = this.normalizeInstanceIdentifier(null === PP || void 0 === PP ? void 0 : PP.identifier),
-           AP = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.optional) && void 0 !== JP && JP;
-         if (!this.isInitialized(RP) && !this.shouldAutoInitialize()) {
-           if (AP) return null;
-           throw Error(`Service ${this.name} is not available`)
-         }
-         try {
-           return this.getOrInitializeService({
-             instanceIdentifier: RP
-           })
-         } catch (fP) {
-           if (AP) return null;
-           throw fP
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

#### 74. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L997-L1019` → after: `L1608-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1608-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1608-L1614) · [Before (L997-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L997-L1019)

```diff
-       getComponent() {
-         return this.component
-       }
-       setComponent(PP) {
-         if (PP.name !== this.name) throw Error(`Mismatching Component ${PP.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = PP, this.shouldAutoInitialize()) {
-           if (function(PP) {
-               return "EAGER" === PP.instantiationMode
-             }(PP)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: sP
-             })
-           } catch (JP) {}
-           for (const [PP, RP] of this.instancesDeferred.entries()) {
-             const AP = this.normalizeInstanceIdentifier(PP);
- ... (7 more removed lines; see GitHub link above)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1022-L1031` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1617-L1618) · [Before (L1022-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1022-L1031)

```diff
-       clearInstance() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
-         this.instancesDeferred.delete(PP), this.instancesOptions.delete(PP), this.instances.delete(PP)
-       }
-       async delete() {
-         const PP = Array.from(this.instances.values());
-         await Promise.all([...PP.filter((PP => "INTERNAL" in PP)).map((PP => PP.INTERNAL.delete())), ...PP.filter((PP => "_delete" in PP)).map((PP => PP._delete()))])
-       }
-       isComponentSet() {
-         return null != this.component
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1033-L1035` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1620-L1622) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1033-L1035)

```diff
-       isInitialized() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
-         return this.instances.has(PP)
+       destroy() {
+         for (const tt of this.slots.values()) this.release(tt);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1037-L1042` → after: `L1624-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1624-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1624-L1628) · [Before (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1037-L1042)

```diff
-       getOptions() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
-         return this.instancesOptions.get(PP) || {}
-       }
-       initialize() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       sync(tt, pt) {
+         const {
+           video: ht
+         } = tt;
+         if (ht.seeking) return;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1044-L1050` → after: `L1630-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1630-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1630-L1665) · [Before (L1044-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1044-L1050)

```diff
-           options: JP = {}
-         } = PP, RP = this.normalizeInstanceIdentifier(PP.instanceIdentifier);
-         if (this.isInitialized(RP)) throw Error(`${this.name}(${RP}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const AP = this.getOrInitializeService({
-           instanceIdentifier: RP,
-           options: JP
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

#### 79. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1052-L1055` → after: `L1667-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1667-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1667-L1708) · [Before (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1052-L1055)

```diff
-         for (const [fP, sP] of this.instancesDeferred.entries()) {
-           RP === this.normalizeInstanceIdentifier(fP) && sP.resolve(AP)
-         }
-         return AP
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

#### 80. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1057-L1065` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1710-L1711) · [Before (L1057-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1057-L1065)

```diff
-       qg(PP, JP) {
-         var RP;
-         const AP = this.normalizeInstanceIdentifier(JP),
-           fP = null !== (RP = this.onInitCallbacks.get(AP)) && void 0 !== RP ? RP : new Set;
-         fP.add(PP), this.onInitCallbacks.set(AP, fP);
-         const sP = this.instances.get(AP);
-         return sP && PP(sP, AP), () => {
-           fP.delete(PP)
-         }
+       playBlob(tt, pt) {
+         tt.objectUrl = URL.createObjectURL(pt), tt.video.src = tt.objectUrl
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1067-L1072` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1713-L1714) · [Before (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1067-L1072)

```diff
-       invokeOnInitCallbacks(PP, JP) {
-         const RP = this.onInitCallbacks.get(JP);
-         if (RP)
-           for (const fP of RP) try {
-             fP(PP, JP)
-           } catch (AP) {}
+       markFailed(tt) {
+         this.failed.add(tt.sequence), this.onLoadFailed()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1074-L1084` → after: `L1716-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1716-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1716-L1722) · [Before (L1074-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1074-L1084)

```diff
-       getOrInitializeService(PP) {
-         let {
-           instanceIdentifier: JP,
-           options: RP = {}
-         } = PP, AP = this.instances.get(JP);
-         if (!AP && this.component && (AP = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (fP = JP, fP === sP ? void 0 : fP),
-             options: RP
-           }), this.instances.set(JP, AP), this.instancesOptions.set(JP, RP), this.invokeOnInitCallbacks(AP, JP), this.component.onInstanceCreated)) try {
-           this.component.onInstanceCreated(this.container, JP, AP)
-         } catch (SP) {}
+       showStill(tt) {
+         const pt = null !== tt && tt.url !== this.failedStillUrl ? tt : null;
+         null !== pt && this.stillImage.getAttribute("src") !== pt.url && (this.stillImage.src = pt.url);
+         const ht = null !== pt && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         ht !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", ht), this.stillShown = ht)
+       }
+       show(tt) {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1086` → after: `L1724-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1724-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1724-L1727) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1086)

```diff
-         return AP || null
+         this.shown !== tt && (null === (pt = this.shown) || void 0 === pt || pt.video.classList.remove("brv-video-shown"), null === tt || void 0 === tt || tt.video.classList.add("brv-video-shown"), this.shown = tt)
+       }
+       evictExcept(tt) {
+         for (const [pt, ht] of this.slots) tt.includes(ht.segment) || (this.release(ht), this.slots.delete(pt))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1088-L1090` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1729-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1729-L1730) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1088-L1090)

```diff
-       normalizeInstanceIdentifier() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP;
-         return this.component ? this.component.multipleInstances ? PP : sP : PP
+       release(tt) {
+         this.shown === tt && (this.shown = null), tt.abort.abort(), tt.video.pause(), tt.video.removeAttribute("src"), tt.video.load(), tt.video.remove(), null !== tt.objectUrl && URL.revokeObjectURL(tt.objectUrl)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1092-L1093` → after: `L1732-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1732-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1732-L1756) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1092-L1093)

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

#### 86. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1097-L1098` → after: `L1762-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1762-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1762-L1828) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1097-L1098)

```diff
-       constructor(PP) {
-         this.name = PP, this.providers = new Map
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

#### 87. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1100-L1103` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1830-L1831) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1100-L1103)

```diff
-       oV(PP) {
-         const JP = this.getProvider(PP.name);
-         if (JP.isComponentSet()) throw new Error(`Component ${PP.name} has already been registered with ${this.name}`);
-         JP.setComponent(PP)
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1105-L1106` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1833-L1834) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1105-L1106)

```diff
-       addOrOverwriteComponent(PP) {
-         this.getProvider(PP.name).isComponentSet() && this.providers.delete(PP.name), this.oV(PP)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1108-L1111` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1836-L1837) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1108-L1111)

```diff
-       getProvider(PP) {
-         if (this.providers.has(PP)) return this.providers.get(PP);
-         const JP = new SP(PP, this);
-         return this.providers.set(PP, JP), JP
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1113-L1114` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1839-L1840) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1116-L1156` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1842-L1843) · [Before (L1116-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1116-L1156)

```diff
-     }
-   },
-   45071: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => fP,
-       e: () => wP,
-       i: () => IP,
-       m: () => gP
-     });
-     const AP = [];
-     var fP;
-     ! function(PP) {
-       PP[PP.DEBUG = 0] = "DEBUG", PP[PP.VERBOSE = 1] = "VERBOSE", PP[PP.INFO = 2] = "INFO", PP[PP.WARN = 3] = "WARN", PP[PP.ERROR = 4] = "ERROR", PP[PP.SILENT = 5] = "SILENT"
-     }(fP || (fP = {}));
-     const sP = {
-         debug: fP.DEBUG,
- ... (25 more removed lines; see GitHub link above)
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1158-L1159` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1845-L1846) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1158-L1159)

```diff
-       get logLevel() {
-         return this._logLevel
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1161-L1163` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1848-L1849) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1161-L1163)

```diff
-       set logLevel(PP) {
-         if (!(PP in fP)) throw new TypeError(`Invalid value "${PP}" assigned to \`logLevel\``);
-         this._logLevel = PP
+       seekToPosition(tt) {
+         this.seekToTime(this.timeline.toTime(tt))
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1165-L1166` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1851-L1852) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1165-L1166)

```diff
-       setLogLevel(PP) {
-         this._logLevel = "string" === typeof PP ? sP[PP] : PP
+       seekBy(tt) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + tt)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1168-L1169` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1854-L1855) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       stepFrame(tt) {
+         this.clock.pause(), this.seekBy(tt * Oh * 1e3)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1171-L1173` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1857-L1859) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1171-L1173)

```diff
-       set logHandler(PP) {
-         if ("function" !== typeof PP) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = PP
+       setSpeed(tt) {
+         var pt;
+         this.clock.setSpeed(tt), null === (pt = this.domLayer) || void 0 === pt || pt.setSpeed(tt), this.emit()
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1175-L1176` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1861-L1862) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1175-L1176)

```diff
-       get userLogHandler() {
-         return this._userLogHandler
+       setSkipInactive(tt) {
+         this.skipInactive = tt, this.emit()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1178-L1179` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1864-L1867) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1178-L1179)

```diff
-       set userLogHandler(PP) {
-         this._userLogHandler = PP
+       goToChapter(tt) {
+         const pt = this.clock.timeMs(),
+           ht = 1 === tt ? this.chapters.find((tt => tt.startMs > pt + 500)) : this.chapters.findLast((tt => tt.startMs < pt - 2e3));
+         void 0 !== ht && this.seekToTime(ht.startMs)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1181-L1183` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1869-L1871) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1181-L1183)

```diff
-       debug() {
-         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-         this._userLogHandler && this._userLogHandler(this, fP.DEBUG, ...JP), this._logHandler(this, fP.DEBUG, ...JP)
+       destroy() {
+         var tt;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (tt = this.domLayer) || void 0 === tt || tt.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1185-L1187` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1873-L1874) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1185-L1187)

```diff
-       log() {
-         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-         this._userLogHandler && this._userLogHandler(this, fP.VERBOSE, ...JP), this._logHandler(this, fP.VERBOSE, ...JP)
+       getNotice(tt) {
+         return this.annotations.isHiddenAt(tt) ? "tabHidden" : this.videoLayer.failedAt(tt) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(tt) ? "videoGap" : null : "nothingToShow"
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1189-L1191` → after: `L1876-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1876-L1891) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1189-L1191)

```diff
-       info() {
-         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-         this._userLogHandler && this._userLogHandler(this, fP.INFO, ...JP), this._logHandler(this, fP.INFO, ...JP)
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

#### 102. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1193-L1195` → after: `L1893-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1893-L1894) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1193-L1195)

```diff
-       warn() {
-         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-         this._userLogHandler && this._userLogHandler(this, fP.WARN, ...JP), this._logHandler(this, fP.WARN, ...JP)
+       emit() {
+         this.emitState(this.getState())
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1197-L1199` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L1896-L1898) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1197-L1199)

```diff
-       error() {
-         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-         this._userLogHandler && this._userLogHandler(this, fP.ERROR, ...JP), this._logHandler(this, fP.ERROR, ...JP)
+       emitState(tt) {
+         this.lastState = tt;
+         for (const pt of this.listeners) pt(tt)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1204-L1205` → after: `L2109-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L2109-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L2109-L2111) · [Before (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1204-L1205)

```diff
-       AP.forEach((JP => {
-         JP.setLogLevel(PP)
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === tt ? document.exitFullscreen() : tt.requestFullscreen()).catch((tt => {
+         console.warn("Couldn't toggle fullscreen.", tt)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1209-L1222` → after: `L2115-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L2115-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L2115-L2221) · [Before (L1209-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1209-L1222)

```diff
-     function gP(PP, JP) {
-       for (const RP of AP) {
-         let AP = null;
-         JP && JP.level && (AP = sP[JP.level]), RP.userLogHandler = null === PP ? null : function(JP, RP) {
-           for (var sP = arguments.length, SP = new Array(sP > 2 ? sP - 2 : 0), GP = 2; GP < sP; GP++) SP[GP - 2] = arguments[GP];
-           const lP = SP.map((PP => {
-             if (null == PP) return null;
-             if ("string" === typeof PP) return PP;
-             if ("number" === typeof PP || "boolean" === typeof PP) return PP.toString();
-             if (PP instanceof Error) return PP.message;
-             try {
-               return JSON.stringify(PP)
-             } catch (JP) {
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

#### 106. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1224-L1229` → after: `L2223-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L2223-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/339.js#L2223-L2430) · [Before (L1224-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/339.js#L1224-L1229)

```diff
-           })).filter((PP => PP)).join(" ");
-           RP >= (null !== AP && void 0 !== AP ? AP : JP.logLevel) && PP({
-             level: fP[RP].toLowerCase(),
-             message: lP,
-             args: SP,
-             type: JP.name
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see i61msn.340.97dc7cba.chunk.js.LICENSE.txt */
+ /*! For license information please see 8wx45.340.aefd9640.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L18` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L10) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L18)

```diff
-   45075: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       getAnalytics: () => MJ,
-       getGoogleAnalyticsClientId: () => VJ,
-       initializeAnalytics: () => UJ,
-       isSupported: () => tJ,
-       logEvent: () => RR,
-       setAnalyticsCollectionEnabled: () => PR,
-       setConsent: () => AR,
-       setCurrentScreen: () => bJ,
-       setDefaultEventParameters: () => JR,
-       setUserId: () => EJ,
-       setUserProperties: () => uJ,
-       settings: () => QJ
+   45334: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Xb,
+       e: () => sb,
+       g: () => db,
+       k: () => eG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L20-L37` → after: `L12-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L12-L31) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L20-L37)

```diff
-     var AP = RP(45053),
-       fP = RP(45071),
-       sP = RP(45064),
-       SP = RP(45062);
-     let GP, lP;
-     const wP = new WeakMap,
-       IP = new WeakMap,
-       gP = new WeakMap,
-       jP = new WeakMap,
-       vP = new WeakMap;
-     let yP = {
-       get(PP, JP, RP) {
-         if (PP instanceof IDBTransaction) {
-           if ("done" === JP) return IP.get(PP);
-           if ("objectStoreNames" === JP) return PP.objectStoreNames || gP.get(PP);
-           if ("store" === JP) return RP.objectStoreNames[1] ? void 0 : RP.objectStore(RP.objectStoreNames[0])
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L39-L41` → after: `L33-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L33-L40) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L39-L41)

```diff
-       set: (PP, JP, RP) => (PP[JP] = RP, !0),
-       has: (PP, JP) => PP instanceof IDBTransaction && ("done" === JP || "store" === JP) || JP in PP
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L44-L53` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L43-L67) · [Before (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L44-L53)

```diff
-       return PP !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (lP || (lP = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(PP) ? function() {
-         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
-         return PP.apply(LP(this), RP), xP(wP.get(this))
-       } : function() {
-         for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
-         return xP(PP.apply(LP(this), RP))
-       } : function(JP) {
-         for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
-         const sP = PP.call(LP(this), JP, ...AP);
-         return gP.set(sP, JP.sort ? JP.sort() : [JP]), xP(sP)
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L57-L74` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/340.js#L72-L78) · [Before (L57-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/340.js#L57-L74)

```diff
-     function pP(PP) {
-       return "function" === typeof PP ? zP(PP) : (PP instanceof IDBTransaction && function(PP) {
-         if (IP.has(PP)) return;
-         const JP = new Promise(((JP, RP) => {
-           const AP = () => {
-               PP.removeEventListener("complete", fP), PP.removeEventListener("error", sP), PP.removeEventListener("abort", sP)
-             },
-             fP = () => {
-               JP(), AP()
-             },
-             sP = () => {
-               RP(PP.error || new DOMException("AbortError", "AbortError")), AP()
-             };
-           PP.addEventListener("complete", fP), PP.addEventListener("error", sP), PP.addEventListener("abort", sP)
-         }));
-         IP.set(PP, JP)
- ... (2 more removed lines; see GitHub link above)
+     function ft(tt, pt, ht) {
+       var Lt, Rt;
+       const At = null == (Lt = rt[tt]) ? void 0 : Lt[ht];
+       if (At) return At.call(pt);
+       const bt = Ot(tt),
+         Ut = null == (Rt = Object.getOwnPropertyDescriptor(bt, ht)) ? void 0 : Rt.get;
+       return Ut ? ((rt[tt] || (rt[tt] = {}))[ht] = Ut, Ut.call(pt)) : pt[ht]
```
