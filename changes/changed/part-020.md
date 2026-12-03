# Changed — Bundle Modifications Report (Part 020 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `20 / 87` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 42. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2216-L2220` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L359-L360) · [Before (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2216-L2220)

```diff
-       fractToRef(UU) {
-         const oU = this._m,
-           yU = UU._m;
-         for (let qU = 0; qU < 16; qU++) yU[qU] = oU[qU] - Math.floor(oU[qU]);
-         return UU.markAsUpdated(), UU
+       toGlobalToRef(UU, uU, FU) {
+         return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
```

#### 43. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2223-L2232` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L363) · [Before (L2223-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2223-L2232)

```diff
-         const UU = new mU;
-         return UU.Av(this), UU
-       }
-       getClassName() {
-         return "Matrix"
-       }
-       getHashCode() {
-         let UU = nU(this._m[0]);
-         for (let oU = 1; oU < 16; oU++) UU = 397 * UU ^ nU(this._m[oU]);
-         return UU
+         return new tU(this.x, this.y, this.width, this.height)
```

#### 44. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2234-L2252` → after: `L365-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L365-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L365-L482) · [Before (L2234-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2234-L2252)

```diff
-       decomposeToTransformNode(UU) {
-         return UU.rotationQuaternion = UU.rotationQuaternion || new pU, this.decompose(UU.AT, UU.rotationQuaternion, UU.position)
-       }
-       decompose(UU, oU, yU, qU) {
-         let RU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return yU && yU.jyU(0), UU && UU.jyU(1), oU && oU.KqU(0, 0, 0, 1), !0;
-         const DU = this._m;
-         if (yU && yU.KqU(DU[12], DU[13], DU[14]), (UU = UU || CU.cp[0]).x = Math.sqrt(DU[0] * DU[0] + DU[1] * DU[1] + DU[2] * DU[2]), UU.y = Math.sqrt(DU[4] * DU[4] + DU[5] * DU[5] + DU[6] * DU[6]), UU.z = Math.sqrt(DU[8] * DU[8] + DU[9] * DU[9] + DU[10] * DU[10]), qU) {
-           const oU = (RU ? qU.absoluteScaling.x : qU.AT.x) < 0 ? -1 : 1,
-             yU = (RU ? qU.absoluteScaling.y : qU.AT.y) < 0 ? -1 : 1,
-             DU = (RU ? qU.absoluteScaling.z : qU.AT.z) < 0 ? -1 : 1;
-           UU.x *= oU, UU.y *= yU, UU.z *= DU
-         } else this.determinant() <= 0 && (UU.y *= -1);
-         if (0 === UU._x || 0 === UU._y || 0 === UU._z) return oU && oU.KqU(0, 0, 0, 1), !1;
-         if (oU) {
-           const yU = 1 / UU._x,
- ... (3 more removed lines; see GitHub link above)
+     }
+   },
+   44174: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU
+     });
+     var tU = FU(40401),
+       aU = FU(40516),
+       gU = FU(44183),
+       pU = FU(44188),
+       nU = FU(44207);
+ 
+     function NU(UU) {
+       let uU = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const FU = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         gU = [],
+ ... (102 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2256-L2264` → after: `L485-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L485-L523) · [Before (L2256-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2256-L2264)

```diff
-       getRow(UU) {
-         if (UU < 0 || UU > 3) return null;
-         const oU = 4 * UU;
-         return new PU(this._m[oU + 0], this._m[oU + 1], this._m[oU + 2], this._m[oU + 3])
-       }
-       getRowToRef(UU, oU) {
-         if (UU >= 0 && UU <= 3) {
-           const yU = 4 * UU;
-           oU.x = this._m[yU + 0], oU.y = this._m[yU + 1], oU.z = this._m[yU + 2], oU.w = this._m[yU + 3]
+       const NU = new gU.e;
+       return NU.indices = uU, NU.positions = FU, aU && (NU.colors = pU), NU
+     }
+ 
+     function AU(UU) {
+       const uU = UU.dashSize || 3,
+         FU = UU.gapSize || 1,
+         aU = UU.dashNb || 200,
+         pU = UU.points,
+         nU = [],
+         NU = [],
+         dU = tU.p.Zero();
+       let AU, oU, WU, KU = 0,
+         xU = 0;
+       for (WU = 0; WU < pU.length - 1; WU++) pU[WU + 1].subtractToRef(pU[WU], dU), KU += dU.length();
+       const LU = KU / aU,
+ ... (23 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2266-L2269` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L525) · [Before (L2266-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2266-L2269)

```diff
-         return oU
-       }
-       setRow(UU, oU) {
-         return this.setRowFromFloats(UU, oU.x, oU.y, oU.z, oU.w)
+         return tU.updateVerticesData(nU.n.PositionKind, UU, !1, !1), gU && uU && tU.updateVerticesData(nU.n.ColorKind, uU, !1, !1), tU.refreshBoundingInfo(), tU
```

#### 47. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2271-L2276` → after: `L527-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L527-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L527-L565) · [Before (L2271-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2271-L2276)

```diff
-       transpose() {
-         const UU = new mU;
-         return mU.TransposeToRef(this, UU), UU
-       }
-       transposeToRef(UU) {
-         return mU.TransposeToRef(this, UU), UU
+       const NU = !!gU,
+         AU = new pU.d(UU, FU, null, void 0, void 0, NU, uU.useVertexAlpha, uU.material);
+       return dU(uU).applyToMesh(AU, uU.updatable), AU
+     }
+ 
+     function WU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const tU = uU.colors ? [uU.colors] : null;
+       return oU(UU, {
+         lines: [uU.points],
+         updatable: uU.updatable,
+         instance: uU.instance,
+         colors: tU,
+         useVertexAlpha: uU.useVertexAlpha,
+         material: uU.material
+       }, FU)
+ ... (23 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2278-L2281` → after: `L567-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L567-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L567-L602) · [Before (L2278-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2278-L2281)

```diff
-       setRowFromFloats(UU, oU, yU, qU, RU) {
-         if (UU < 0 || UU > 3) return this;
-         const DU = 4 * UU;
-         return this._m[DU + 0] = oU, this._m[DU + 1] = yU, this._m[DU + 2] = qU, this._m[DU + 3] = RU, this.markAsUpdated(), this
+       const WU = new pU.d(UU, FU, null, void 0, void 0, void 0, uU.useVertexAlpha, uU.material);
+       return AU(uU).applyToMesh(WU, uU.updatable), WU._creationDataStorage = new aU.i, WU._creationDataStorage.dashSize = oU, WU._creationDataStorage.gapSize = dU, WU
+     }
+     let xU = !1;
+     xU || (xU = !0, gU.e.CreateLineSystem = dU, gU.e.CreateDashedLines = AU, aU.e.CreateLines = function(UU, uU) {
+       return WU(UU, {
+         points: uU,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, aU.e.CreateDashedLines = function(UU, uU, FU, tU, aU) {
+       return KU(UU, {
+         points: uU,
+         dashSize: FU,
+         gapSize: tU,
+         dashNb: aU,
+ ... (20 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2283-L2285` → after: `L604-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L604-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L604-L625) · [Before (L2283-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2283-L2285)

```diff
-       scale(UU) {
-         const oU = new mU;
-         return this.scaleToRef(UU, oU), oU
+       constructor(UU) {
+         let uU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           tU = arguments.length > 5 ? arguments[5] : void 0,
+           aU = arguments.length > 6 ? arguments[6] : void 0,
+           nU = arguments.length > 7 ? arguments[7] : void 0;
+         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, uU, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = tU, this.useVertexAlpha = aU, this.color = new  … [truncated]
+         const NU = {
+           attributes: [pU.n.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? NU.defines.push("#define VERTEXALPHA") : NU.needAlphaBlending = !1, this.useVertexColor ? (NU.defines.push("#define VERTEXCOLOR"), NU.attributes.push(pU.n.ColorKind)) : (NU.uniforms.push("color"), this._color4 = new gU.e), nU) this.material = nU;
+         else {
+ ... (6 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2287-L2289` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L627-L628) · [Before (L2287-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2287-L2289)

```diff
-       scaleToRef(UU, oU) {
-         for (let yU = 0; yU < 16; yU++) oU._m[yU] = this._m[yU] * UU;
-         return oU.markAsUpdated(), oU
+       getClassName() {
+         return "LinesMesh"
```

#### 51. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2291-L2293` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L630-L631) · [Before (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2291-L2293)

```diff
-       scaleAndAddToRef(UU, oU) {
-         for (let yU = 0; yU < 16; yU++) oU._m[yU] += this._m[yU] * UU;
-         return oU.markAsUpdated(), oU
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 52. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2295-L2298` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L633-L637) · [Before (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2295-L2298)

```diff
-       scaleInPlace(UU) {
-         const oU = this._m;
-         for (let yU = 0; yU < 16; yU++) oU[yU] *= UU;
-         return this.markAsUpdated(), this
+       set material(UU) {
+         const uU = this.material;
+         if (uU === UU) return;
+         const FU = uU && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(UU), FU && uU?.dispose()
```

#### 53. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2300-L2304` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L639-L640) · [Before (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2300-L2304)

```diff
-       toNormalMatrix(UU) {
-         const oU = CU.Matrix[0];
-         this.invertToRef(oU), oU.transposeToRef(UU);
-         const yU = UU._m;
-         return mU.FromValuesToRef(yU[0], yU[1], yU[2], 0, yU[4], yU[5], yU[6], 0, yU[8], yU[9], yU[10], 0, 0, 0, 0, 1, UU), UU
+       _setInternalMaterial(UU) {
+         this._setMaterial(UU), this.material && (this.material.fillMode = dU.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 54. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2306-L2308` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L642-L643) · [Before (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2306-L2308)

```diff
-       getRotationMatrix() {
-         const UU = new mU;
-         return this.getRotationMatrixToRef(UU), UU
+       get checkCollisions() {
+         return !1
```

#### 55. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2310-L2317` → after: `L645-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L645-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L645-L657) · [Before (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2310-L2317)

```diff
-       getRotationMatrixToRef(UU) {
-         const oU = CU.cp[0];
-         if (!this.decompose(oU)) return mU.IdentityToRef(UU), UU;
-         const yU = this._m,
-           qU = 1 / oU._x,
-           RU = 1 / oU._y,
-           DU = 1 / oU._z;
-         return mU.FromValuesToRef(yU[0] * qU, yU[1] * qU, yU[2] * qU, 0, yU[4] * RU, yU[5] * RU, yU[6] * RU, 0, yU[8] * DU, yU[9] * DU, yU[10] * DU, 0, 0, 0, 0, 1, UU), UU
+       set checkCollisions(UU) {}
+       _bind(UU, uU) {
+         if (!this._geometry) return this;
+         const FU = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(uU, FU) : this._geometry._bind(uU, FU, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: UU,
+             g: uU,
+             b: FU
+           } = this.color;
+           this._color4.set(UU, uU, FU, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
```

#### 56. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2319-L2321` → after: `L659-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L659-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L659-L662) · [Before (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2319-L2321)

```diff
-       toggleModelMatrixHandInPlace() {
-         const UU = this._m;
-         return UU[2] *= -1, UU[6] *= -1, UU[8] *= -1, UU[9] *= -1, UU[14] *= -1, this.markAsUpdated(), this
+       _draw(UU, uU, FU) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const tU = this.vY().uL();
+         return this._unIndexed ? tU.drawArraysType(dU.c.LineListDrawMode, UU.verticesStart, UU.verticesCount, FU) : tU.drawElementsType(dU.c.LineListDrawMode, UU.indexStart, UU.indexCount, FU), this
```

#### 57. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2323-L2325` → after: `L664-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L664-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L664-L666) · [Before (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2323-L2325)

```diff
-       toggleProjectionMatrixHandInPlace() {
-         const UU = this._m;
-         return UU[8] *= -1, UU[9] *= -1, UU[10] *= -1, UU[11] *= -1, this.markAsUpdated(), this
+       dispose(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || uU) && this.material?.dispose(!1, !1, !0), super.dispose(UU)
```

#### 58. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2327-L2328` → after: `L668-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L668-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L668-L675) · [Before (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2327-L2328)

```diff
-       _convertProjectionToHalfZRangeInPlace() {
-         return this.multiplyToRef(KU, this), this
+       clone(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         if (uU && void 0 === uU._addToSceneRootNodes) {
+           const FU = uU;
+           return FU.source = this, new WU(UU, this.vY(), FU.parent, FU.source, FU.doNotCloneChildren)
+         }
+         return new WU(UU, this.vY(), uU, this, FU)
```

#### 59. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2330-L2443` → after: `L677-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L677-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L677-L681) · [Before (L2330-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2330-L2443)

```diff
-       static FromArray(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const yU = new mU;
-         return mU.FromArrayToRef(UU, oU, yU), yU
-       }
-       static FromArrayToRef(UU, oU, yU) {
-         for (let qU = 0; qU < 16; qU++) yU._m[qU] = UU[qU + oU];
-         return yU.markAsUpdated(), yU
-       }
-       static FromFloat32ArrayToRefScaled(UU, oU, yU, qU) {
-         return qU._m[0] = UU[0 + oU] * yU, qU._m[1] = UU[1 + oU] * yU, qU._m[2] = UU[2 + oU] * yU, qU._m[3] = UU[3 + oU] * yU, qU._m[4] = UU[4 + oU] * yU, qU._m[5] = UU[5 + oU] * yU, qU._m[6] = UU[6 + oU] * yU, qU._m[7] = UU[7 + oU] * yU, qU._m[8] = UU[8 + oU] * yU, qU._m[9] = UU … [truncated]
-       }
-       static get IdentityReadOnly() {
-         return mU._IdentityReadOnly
-       }
-       static FromValuesToRef(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU) {
- ... (98 more removed lines; see GitHub link above)
+       createInstance(UU) {
+         const uU = new KU(UU, this);
+         if (this.pD) {
+           uU.pD = {};
+           for (const UU in this.pD) uU.pD[UU] = this.pD[UU]
```

#### 60. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2445-L2674` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L683) · [Before (L2445-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2445-L2674)

```diff
-         return VU[12] = 0, VU[13] = 0, VU[14] = 0, VU[15] = 1, yU.markAsUpdated(), yU
-       }
-       static RotationYawPitchRoll(UU, oU, yU) {
-         const qU = new mU;
-         return mU.RotationYawPitchRollToRef(UU, oU, yU, qU), qU
-       }
-       static RotationYawPitchRollToRef(UU, oU, yU, qU) {
-         return pU.RotationYawPitchRollToRef(UU, oU, yU, CU.Quaternion[0]), CU.Quaternion[0].toRotationMatrix(qU), qU
-       }
-       static Scaling(UU, oU, yU) {
-         const qU = new mU;
-         return mU.ScalingToRef(UU, oU, yU, qU), qU
-       }
-       static ScalingToRef(UU, oU, yU, qU) {
-         return mU.FromValuesToRef(UU, 0, 0, 0, 0, oU, 0, 0, 0, 0, yU, 0, 0, 0, 0, 1, qU), qU._updateIdentityStatus(1 === UU && 1 === oU && 1 === yU), qU
-       }
- ... (214 more removed lines; see GitHub link above)
+         return uU
```

#### 61. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2676-L2679` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L685-L686) · [Before (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2676-L2679)

```diff
-       static GetAsMatrix3x3(UU) {
-         const oU = UU.m,
-           yU = [oU[0], oU[1], oU[2], oU[4], oU[5], oU[6], oU[8], oU[9], oU[10]];
-         return DU.d.MatrixUse64Bits ? yU : new Float32Array(yU)
+       serialize(UU) {
+         super.serialize(UU), UU.color = this.color.opU(), UU.alpha = this.alpha
```

#### 62. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2681-L2683` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L688-L690) · [Before (L2681-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2681-L2683)

```diff
-       static Transpose(UU) {
-         const oU = new mU;
-         return mU.TransposeToRef(UU, oU), oU
+       static Parse(UU, uU) {
+         const FU = new WU(UU.name, uU);
+         return FU.color = gU.c.FromArray(UU.color), FU.alpha = UU.alpha, FU
```

#### 63. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2685-L2733` → after: `L692-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L692-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L692-L699) · [Before (L2685-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2685-L2733)

```diff
-       static TransposeToRef(UU, oU) {
-         const yU = UU.m,
-           qU = yU[0],
-           RU = yU[4],
-           DU = yU[8],
-           VU = yU[12],
-           kU = yU[1],
-           MU = yU[5],
-           ZU = yU[9],
-           nU = yU[13],
-           TU = yU[2],
-           hU = yU[6],
-           PU = yU[10],
-           pU = yU[14],
-           mU = yU[3],
-           CU = yU[7],
- ... (33 more removed lines; see GitHub link above)
+     }
+     WU.ForceGLSL = !1;
+     class KU extends NU.e {
+       constructor(UU, uU) {
+         super(UU, uU), this.intersectionThreshold = uU.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 64. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2745-L2781` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L705-L706) · [Before (L2745-L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2745-L2781)

```diff
-       FU || (FU = !0, Object.defineProperties(TU.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(hU.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(PU.prototype, {
-         dimension: {
- ... (21 more removed lines; see GitHub link above)
+       xU || (xU = !0, nU.e._LinesMeshParser = (UU, uU) => WU.Parse(UU, uU))
+     }(tU = WU.prototype).enableEdgesRendering ?? (tU.enableEdgesRendering = (0, oU.g)("LinesMesh", "enableEdgesRendering")), (aU = KU.prototype).enableEdgesRendering ?? (aU.enableEdgesRendering = (0, oU.g)("InstancedLinesMesh", "enableEdgesRendering"))
```

#### 65. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2783` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L708) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2783)

```diff
-   40003: (UU, oU, yU) => {
+   42042: (UU, uU, FU) => {
```

#### 66. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2787` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L712-L715) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2787)

```diff
-     const qU = "undefined" !== typeof WeakRef;
+     var tU = FU(42047);
+     const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(uU) : null;
```

#### 67. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2789-L2799` → after: `L717-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L717-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L717-L747) · [Before (L2789-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2789-L2799)

```diff
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = arguments.length > 2 ? arguments[2] : void 0,
-           qU = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(UU, oU, yU, qU)
-       }
-       initialize(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           yU = arguments.length > 2 ? arguments[2] : void 0,
-           qU = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = UU, this.skipNextObservers = oU, this.target = yU, this.currentTarget = qU, this
+       static DeepCopy(UU, uU, FU, gU) {
+         let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const nU = function(UU) {
+           const uU = [];
+           do {
+             const FU = Object.getOwnPropertyNames(UU);
+             for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return uU
+         }(UU);
+         for (const dU of nU) {
+           if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
+           if (dU.endsWith("Observable")) continue;
+           if (FU && -1 !== FU.indexOf(dU)) continue;
+           const nU = UU[dU],
+             AU = typeof nU;
+ ... (15 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2802-L2810` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L750-L756) · [Before (L2802-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2802-L2810)

```diff
-     class DU {
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = UU, this.mask = oU, this.scope = yU, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(UU)
-       }
+   },
+   41232: (UU, uU, FU) => {
+     function tU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+       }))
```

#### 69. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2813-L2915` → after: `L767-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L767-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L767-L816) · [Before (L2813-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2813-L2915)

```diff
-       static FromPromise(UU, oU) {
-         const yU = new VU;
-         return UU.then((UU => {
-           yU.notifyObservers(UU)
-         })).catch((UU => {
-           if (!oU) throw UU;
-           oU.notifyObservers(UU)
-         })), yU
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = oU, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new RU(0), UU && (this._onObserverAdded = UU)
-       }
- ... (87 more removed lines; see GitHub link above)
+       static _CheckLimit(UU, uU) {
+         let FU = tU._LogLimitOutputs[UU];
+         return FU ? FU.current++ : (FU = {
+           limit: uU,
+           current: 1
+         }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const FU = tU._LogLimitOutputs[UU];
+         if (!FU || !tU.MessageLimitReached) return;
+         const aU = this._Levels[uU];
+         FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+         tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
+ ... (34 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (125 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L2)

```diff
- export const ids = [290];
+ export const ids = [290, 295];
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   40088: (UU, oU, yU) => {
+   56891: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L6-L9)

```diff
-       d: () => TU,
-       e: () => hU,
-       g: () => mU,
-       j: () => PU
+       c: () => pU
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L11-L26` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L8-L10) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L11-L26)

```diff
-     var qU = yU(39985),
-       RU = yU(39979),
-       DU = yU(40012),
-       VU = yU(40021);
- 
-     function kU(UU) {
-       return Math.pow(UU, RU.h)
-     }
- 
-     function MU(UU) {
-       return UU <= .04045 ? .0773993808 * UU : Math.pow(.947867299 * (UU + .055), 2.4)
-     }
- 
-     function ZU(UU) {
-       return Math.pow(UU, RU.d)
-     }
+     var tU = FU(56837),
+       aU = FU(43761);
+     let gU = !1;
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L28-L29` → after: `L12-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L12-L30) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L28-L29)

```diff
-     function nU(UU) {
-       return UU <= .0031308 ? 12.92 * UU : 1.055 * Math.pow(UU, .41666) - .055
+     function pU() {
+       gU || (gU = !0, aU.e.prototype._sphericalPolynomialTargetSize = 0, aU.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(aU.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = tU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+         },
+         set: function(UU) {
+           this._texture && (this._texture._sphericalPolynomial = UU)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L32-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L47-L50) · [Before (L32-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L32-L50)

```diff
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = UU, this.g = oU, this.b = yU
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
-         let UU = 255 * this.r | 0;
-         return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU
-       }
- ... (3 more removed lines; see GitHub link above)
+       static GetPlanes(UU) {
+         const uU = [];
+         for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
+         return aU.GetPlanesToRef(UU, uU), uU
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L52-L149` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L52-L54) · [Before (L52-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L52-L149)

```diff
-       nT(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return TU.FromArrayToRef(UU, oU, this), this
-       }
-       toColor4() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         return new hU(this.r, this.g, this.b, UU)
-       }
-       LVU() {
-         return [this.r, this.g, this.b]
-       }
-       toLuminance() {
-         return .3 * this.r + .59 * this.g + .11 * this.b
-       }
-       multiply(UU) {
-         return new TU(this.r * UU.r, this.g * UU.g, this.b * UU.b)
- ... (82 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L151-L152` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L56-L58) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L151-L152)

```diff
-       add(UU) {
-         return new TU(this.r + UU.r, this.g + UU.g, this.b + UU.b)
+       static GetFarPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L154-L155` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L60-L62) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L154-L155)

```diff
-       addInPlace(UU) {
-         return this.r += UU.r, this.g += UU.g, this.b += UU.b, this
+       static GetLeftPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L157-L158` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L64-L66) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L157-L158)

```diff
-       addInPlaceFromFloats(UU, oU, yU) {
-         return this.r += UU, this.g += oU, this.b += yU, this
+       static GetRightPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L160-L161` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L68-L70) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L160-L161)

```diff
-       addToRef(UU, oU) {
-         return oU.r = this.r + UU.r, oU.g = this.g + UU.g, oU.b = this.b + UU.b, oU
+       static GetTopPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L163-L164` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L72-L74) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L163-L164)

```diff
-       subtract(UU) {
-         return new TU(this.r - UU.r, this.g - UU.g, this.b - UU.b)
+       static GetBottomPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L166-L167` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L76-L77) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L166-L167)

```diff
-       subtractToRef(UU, oU) {
-         return oU.r = this.r - UU.r, oU.g = this.g - UU.g, oU.b = this.b - UU.b, oU
+       static GetPlanesToRef(UU, uU) {
+         aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L169-L170` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L79-L82) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L169-L170)

```diff
-       zZU(UU) {
-         return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this
+       static IsPointInFrustum(UU, uU) {
+         for (let FU = 0; FU < 6; FU++)
+           if (uU[FU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L172-L173` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L84-L93) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L172-L173)

```diff
-       subtractFromFloats(UU, oU, yU) {
-         return new TU(this.r - UU, this.g - oU, this.b - yU)
+     }
+   },
+   41083: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
+     });
+     var tU = FU(40401);
+     class aU {
+       constructor(UU, uU, FU, aU) {
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L175-L176` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L95-L96) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L175-L176)

```diff
-       subtractFromFloatsToRef(UU, oU, yU, qU) {
-         return qU.r = this.r - UU, qU.g = this.g - oU, qU.b = this.b - yU, qU
+       opU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L179` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L99) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L179)

```diff
-         return new TU(this.r, this.g, this.b)
+         return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L181-L185` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L101-L102) · [Before (L181-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L181-L185)

```diff
-       Av(UU) {
-         return this.r = UU.r, this.g = UU.g, this.b = UU.b, this
-       }
-       KqU(UU, oU, yU) {
-         return this.r = UU, this.g = oU, this.b = yU, this
+       getClassName() {
+         return "Plane"
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L187-L188` → after: `L104-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L104-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L104-L125) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L187-L188)

```diff
-       set(UU, oU, yU) {
-         return this.KqU(UU, oU, yU)
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
+       }
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let uU = 0;
+         return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
+       }
+       transform(UU) {
+         const uU = aU._TmpMatrix;
+         UU.invertToRef(uU);
+         const FU = uU.m,
+           tU = this.normal.x,
+           gU = this.normal.y,
+           pU = this.normal.z,
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L190-L191` → after: `L127-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L127-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L127-L148) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L190-L191)

```diff
-       jyU(UU) {
-         return this.r = this.g = this.b = UU, this
+       dotCoordinate(UU) {
+         return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
+       }
+       copyFromPoints(UU, uU, FU) {
+         const tU = uU.x - UU.x,
+           aU = uU.y - UU.y,
+           gU = uU.z - UU.z,
+           pU = FU.x - UU.x,
+           nU = FU.y - UU.y,
+           NU = FU.z - UU.z,
+           dU = aU * NU - gU * nU,
+           AU = gU * pU - tU * NU,
+           oU = tU * nU - aU * pU,
+           WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
+         let KU;
+         return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L193-L197` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L150-L151) · [Before (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L193-L197)

```diff
-       toHexString() {
-         const UU = Math.round(255 * this.r),
-           oU = Math.round(255 * this.g),
-           yU = Math.round(255 * this.b);
-         return "#" + (0, DU.ToHex)(UU) + (0, DU.ToHex)(oU) + (0, DU.ToHex)(yU)
+       static FromArray(UU) {
+         return new aU(UU[0], UU[1], UU[2], UU[3])
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L199-L200` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L153-L155) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L199-L200)

```diff
-       fromHexString(UU) {
-         return "#" !== UU.substring(0, 1) || 7 !== UU.length || (this.r = parseInt(UU.substring(1, 3), 16) / 255, this.g = parseInt(UU.substring(3, 5), 16) / 255, this.b = parseInt(UU.substring(5, 7), 16) / 255), this
+       static FromPoints(UU, uU, FU) {
+         const tU = new aU(0, 0, 0, 0);
+         return tU.copyFromPoints(UU, uU, FU), tU
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L202-L203` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L157-L159) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L202-L203)

```diff
-       toHSV() {
-         return this.toHSVToRef(new TU)
+       static FromPositionAndNormal(UU, uU) {
+         const FU = new aU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, uU, FU)
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L205-L215` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L161-L162) · [Before (L205-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L205-L215)

```diff
-       toHSVToRef(UU) {
-         const oU = this.r,
-           yU = this.g,
-           qU = this.b,
-           RU = Math.max(oU, yU, qU),
-           DU = Math.min(oU, yU, qU);
-         let VU = 0,
-           kU = 0;
-         const MU = RU,
-           ZU = RU - DU;
-         return 0 !== RU && (kU = ZU / RU), RU != DU && (RU == oU ? (VU = (yU - qU) / ZU, yU < qU && (VU += 6)) : RU == yU ? VU = (qU - oU) / ZU + 2 : RU == qU && (VU = (oU - yU) / ZU + 4), VU *= 60), UU.r = VU, UU.g = kU, UU.b = MU, UU
+       static FromPositionAndNormalToRef(UU, uU, FU) {
+         return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L217-L220` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L164-L166) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L217-L220)

```diff
-       toLinearSpace() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = new TU;
-         return this.toLinearSpaceToRef(oU, UU), oU
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
+         const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
+         return tU.p.Dot(FU, uU) + aU
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L222-L223` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L168-L190) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L222-L223)

```diff
-       toLinearSpaceToRef(UU) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = MU(this.r), UU.g = MU(this.g), UU.b = MU(this.b)) : (UU.r = kU(this.r), UU.g = kU(this.g), UU.b = kU(this.b)), this
+     }
+     aU._TmpMatrix = tU.e.Identity()
+   },
+   40392: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       Matrix: () => tU.e,
+       Quaternion: () => tU.h,
+       RegisterMathVector: () => tU.j,
+       TmpVectors: () => tU.m,
+       Vector2: () => tU.n,
+       tL: () => tU.p,
+       Vector4: () => tU.s
+     });
+     var tU = FU(40401);
+     (0, tU.j)()
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L225-L228` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L192-L193) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L225-L228)

```diff
-       toGammaSpace() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = new TU;
-         return this.toGammaSpaceToRef(oU, UU), oU
+       toGlobal(UU, uU) {
+         return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L230-L231` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L195-L196) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L230-L231)

```diff
-       toGammaSpaceToRef(UU) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = nU(this.r), UU.g = nU(this.g), UU.b = nU(this.b)) : (UU.r = ZU(this.r), UU.g = ZU(this.g), UU.b = ZU(this.b)), this
+       toGlobalToRef(UU, uU, FU) {
+         return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L233-L242` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L198-L199) · [Before (L233-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L233-L242)

```diff
-       static HSVtoRGBToRef(UU, oU, yU, qU) {
-         const RU = yU * oU,
-           DU = UU / 60,
-           VU = RU * (1 - Math.abs(DU % 2 - 1));
-         let kU = 0,
-           MU = 0,
-           ZU = 0;
-         DU >= 0 && DU <= 1 ? (kU = RU, MU = VU) : DU >= 1 && DU <= 2 ? (kU = VU, MU = RU) : DU >= 2 && DU <= 3 ? (MU = RU, ZU = VU) : DU >= 3 && DU <= 4 ? (MU = VU, ZU = RU) : DU >= 4 && DU <= 5 ? (kU = VU, ZU = RU) : DU >= 5 && DU <= 6 && (kU = RU, ZU = VU);
-         const nU = yU - RU;
-         return qU.r = kU + nU, qU.g = MU + nU, qU.b = ZU + nU, qU
+       clone() {
+         return new tU(this.x, this.y, this.width, this.height)
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L244-L246` → after: `L201-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L201-L214) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L244-L246)

```diff
-       static FromHSV(UU, oU, yU) {
-         const qU = new TU(0, 0, 0);
-         return TU.HSVtoRGBToRef(UU, oU, yU, qU), qU
+     }
+   },
+   56837: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => dU
+     });
+     var tU = FU(40401),
+       aU = FU(40429),
+       gU = FU(43759),
+       pU = FU(40409),
+       nU = FU(40516);
+     class NU {
+       constructor(UU, uU, FU, tU) {
+         this.name = UU, this.worldAxisForNormal = uU, this.worldAxisForFileX = FU, this.worldAxisForFileY = tU
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L248-L249` → after: `L216-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L216-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L216-L289) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L248-L249)

```diff
-       static FromHexString(UU) {
-         return new TU(0, 0, 0).fromHexString(UU)
+     }
+     class dU {
+       static _NearestPow2Floor(UU) {
+         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
+         if (!UU.isCube) return null;
+         UU.vY()?.uL().flushFramebuffer();
+         const uU = UU.getSize().width,
+           FU = UU._sphericalPolynomialTargetSize,
+           tU = FU > 0 ? this._NearestPow2Floor(FU) : 0,
+           aU = !UU.noMipmap && !0 === UU._texture?.generateMipMaps,
+           gU = tU > 0 && tU < uU && aU,
+           pU = gU ? Math.max(0, Math.round(Math.log2(uU / tU))) : 0,
+           nU = gU ? Math.max(1, Math.floor(uU / Math.pow(2, pU))) : uU,
+           NU = UU.readPixels(0, pU, void 0, !1),
+ ... (58 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L251` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L291) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L251)

```diff
-       static FromArray(UU) {
+       static ConvertCubeMapToSphericalPolynomial(UU) {
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L253-L306` → after: `L293-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L293-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L293-L341) · [Before (L253-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L253-L306)

```diff
-         return new TU(UU[oU], UU[oU + 1], UU[oU + 2])
-       }
-       static FromArrayToRef(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         yU.r = UU[oU], yU.g = UU[oU + 1], yU.b = UU[oU + 2]
-       }
-       static FromInts(UU, oU, yU) {
-         return new TU(UU / 255, oU / 255, yU / 255)
-       }
-       static Lerp(UU, oU, yU) {
-         const qU = new TU(0, 0, 0);
-         return TU.LerpToRef(UU, oU, yU, qU), qU
-       }
-       static LerpToRef(UU, oU, yU, qU) {
-         qU.r = UU.r + (oU.r - UU.r) * yU, qU.g = UU.g + (oU.g - UU.g) * yU, qU.b = UU.b + (oU.b - UU.b) * yU
- ... (38 more removed lines; see GitHub link above)
+         const FU = uU > 0 ? this._NearestPow2Floor(uU) : 0;
+         if (FU > 0 && UU.size > FU) {
+           const uU = 5 === UU.format ? 4 : 3,
+             tU = ["right", "left", "up", "down", "front", "back"],
+             aU = {};
+           for (const gU of tU) aU[gU] = this._DownsampleFace(UU[gU], UU.size, FU, uU);
+           UU = {
+             ...UU,
+             ...aU,
+             size: FU
+           }
+         }
+         const tU = new gU.b;
+         let NU = 0;
+         const dU = 2 / UU.size,
+           AU = dU,
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L308-L309` → after: `L343-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L343-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L343-L402) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L308-L309)

```diff
-       static Purple() {
-         return new TU(.5, 0, .5)
+     }
+     dU._FileFaces = [new NU("right", new tU.p(1, 0, 0), new tU.p(0, 0, -1), new tU.p(0, -1, 0)), new NU("left", new tU.p(-1, 0, 0), new tU.p(0, 0, 1), new tU.p(0, -1, 0)), new NU("up", new tU.p(0, 1, 0), new tU.p(1, 0, 0), new tU.p(0, 0, 1)), new NU("down", new tU.p(0, -1, 0), ne … [truncated]
+   },
+   56723: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU.g,
+       d: () => tU.o
+     });
+     var tU = FU(43811);
+     (0, tU.t)()
+   },
+   41232: (UU, uU, FU) => {
+     function tU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+ ... (44 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L311-L312` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L404-L406) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L311-L312)

```diff
-       static Magenta() {
-         return new TU(1, 0, 1)
+       static async EncodeTextureToRGBD(UU, uU) {
+         let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return uU.uL().isWebGPU ? await FU.e(696).then((() => FU(67478))) : await FU.e(678).then((() => FU(67472))), await (0, aU.c)("rgbdEncode", UU, uU, tU, 1, 5)
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L314-L315` → after: `L408-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L408-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L408-L451) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L314-L315)

```diff
-       static Yellow() {
-         return new TU(1, 1, 0)
+     }
+   },
+   67270: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       AsyncLoop: () => tU.d,
+       RegisterTools: () => tU.f,
+       Tools: () => tU.i,
+       className: () => tU.m
+     });
+     var tU = FU(43859);
+     (0, tU.f)()
+   },
+   56909: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => aU
+     });
+ ... (28 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L317-L318` → after: `L453-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L453-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L453-L479) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L317-L318)

```diff
-       static Gray() {
-         return new TU(.5, .5, .5)
+     }
+     class aU extends tU {
+       constructor(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aU.DefaultOptions;
+         super([]), this._maxWorkers = UU, this._createWorkerAsync = uU, this._options = FU
+       }
+       push(UU) {
+         if (!this._executeOnIdleWorker(UU))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const uU = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(uU), this._execute(uU, UU)
+           } else this._pendingActions.push(UU)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L321` → after: `L481-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L481-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L481-L671) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L320-L321)

```diff
-       static Teal() {
-         return new TU(0, 1, 1)
+     }
+     aU.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     }
+   },
+   67306: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       AbstractThreeMfSerializer: () => Yn,
+       BVHExporter: () => yp,
+       ContentTypeFileName: () => en,
+       DefaultXmlSerializerFormatOptions: () => fp,
+       DefaultXmlSerializerNumberOptions: () => Rp,
+       EXT_lights_area: () => ba,
+       EXT_mesh_gpu_instancing: () => Bt,
+       EXT_texture_avif: () => pp,
+       EXT_texture_webp: () => Fp,
+ ... (175 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L323-L324` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L673-L679) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L323-L324)

```diff
-       static Random() {
-         return new TU(Math.random(), Math.random(), Math.random())
+       static MTL(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const FU = [],
+           tU = UU.material;
+         FU.push("newmtl " + uU), FU.push("  Ns " + tU.specularPower.toFixed(4)), FU.push("  Ni 1.5000"), FU.push("  d " + tU.alpha.toFixed(4)), FU.push("  Tr 0.0000"), FU.push("  Tf 1.0000 1.0000 1.0000"), FU.push("  illum 2"), FU.push("  Ka " + tU.ambientColor.r.toFixed(4) + " " … [truncated]
+         tU.ambientTexture && FU.push("  map_Ka " + tU.ambientTexture.name), tU.diffuseTexture && FU.push("  map_Kd " + tU.diffuseTexture.name), tU.specularTexture && FU.push("  map_Ks " + tU.specularTexture.name), tU.bumpTexture && FU.push("  map_bump -imfchan z " + tU.bumpTextur … [truncated]
+         return FU.join("\n")
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L327` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L682-L683) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L327)

```diff
-     TU._V8PerformanceHack = new TU(.5, .5, .5), TU._BlackReadOnly = TU.Black();
+     var nU = 0,
+       NU = FU(56723);
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L330-L351` → after: `L686-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L686-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L686-L698) · [Before (L330-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L330-L351)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = UU, this.g = oU, this.b = yU, this.a = qU
-       }
-       LVU() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return UU[oU] = this.r, UU[oU + 1] = this.g, UU[oU + 2] = this.b, UU[oU + 3] = this.a, this
-       }
-       nT(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this.r = UU[oU], this.g = UU[oU + 1], this.b = UU[oU + 2], this.a = UU[oU + 3], this
- ... (6 more removed lines; see GitHub link above)
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const UU in this.files) {
+           const uU = this.files[UU],
+             FU = new Blob([uU], {
+               type: (0, NU.c)(UU)
+             });
+           aU.Tools.Download(FU, UU)
+         }
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L353-L354` → after: `L700-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L700-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L700-L762) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L353-L354)

```diff
-       addToRef(UU, oU) {
-         return oU.r = this.r + UU.r, oU.g = this.g + UU.g, oU.b = this.b + UU.b, oU.a = this.a + UU.a, oU
+     }
+     var AU = FU(44914),
+       oU = FU(44877),
+       WU = FU(56714),
+       KU = FU(44883),
+       xU = FU(43605),
+       LU = FU(40425),
+       eU = FU(40512),
+       bU = FU(40429);
+     const qU = bU.HighestCommonFactor,
+       CU = {
+         ...bU,
+         TwoPi: 2 * Math.PI,
+         Sign: Math.sign,
+         Log2: Math.log2,
+         HCF: qU
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L356-L357` → after: `L764-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L764-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L764-L994) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L356-L357)

```diff
-       addInPlace(UU) {
-         return this.r += UU.r, this.g += UU.g, this.b += UU.b, this.a += UU.a, this
+     }
+     let fU = (() => {
+       var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU;
+       let AU, oU, WU, KU, xU, LU, eU, bU, qU, CU = XU.e,
+         vU = [],
+         iU = [],
+         sU = [],
+         GU = [],
+         PU = [],
+         yU = [],
+         cU = [],
+         zU = [],
+         JU = [],
+         SU = [],
+         ZU = [],
+         jU = [],
+ ... (215 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L359-L360` → after: `L996-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L996-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L996-L1392) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L359-L360)

```diff
-       addInPlaceFromFloats(UU, oU, yU, qU) {
-         return this.r += UU, this.g += oU, this.b += yU, this.a += qU, this
+     }
+     let Uu = (() => {
+       var UU, uU, FU, tU, aU, gU, pU, nU, NU, dU;
+       let AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU = XU.e,
+         yU = [],
+         cU = [],
+         zU = [],
+         JU = [],
+         SU = [],
+         ZU = [],
+         jU = [],
+         QU = [],
+         rU = [],
+         IU = [],
+         kU = [],
+         BU = [],
+ ... (381 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L362-L363` → after: `L1394-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1394-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L1394-L1602) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L362-L363)

```diff
-       subtract(UU) {
-         return new hU(this.r - UU.r, this.g - UU.g, this.b - UU.b, this.a - UU.a)
+     }
+     let Fu = (() => {
+       var UU, uU, FU, tU;
+       let aU, gU, pU, nU, NU, dU, AU, oU = XU.e,
+         WU = [],
+         KU = [],
+         xU = [],
+         LU = [],
+         eU = [],
+         bU = [],
+         qU = [],
+         CU = [],
+         vU = [],
+         iU = [],
+         sU = [],
+         GU = [],
+ ... (193 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L365-L366` → after: `L1604-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1604-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L1604-L2844) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L365-L366)

```diff
-       subtractToRef(UU, oU) {
-         return oU.r = this.r - UU.r, oU.g = this.g - UU.g, oU.b = this.b - UU.b, oU.a = this.a - UU.a, oU
+     }
+     let au = (() => {
+       var UU, uU, FU, tU;
+       let aU, gU, pU, nU, NU, dU = XU.e,
+         AU = [],
+         oU = [],
+         WU = [],
+         KU = [],
+         xU = [],
+         LU = [],
+         eU = [],
+         bU = [],
+         qU = [],
+         CU = [];
+       return UU = class extends dU {
+         get isEnabled() {
+ ... (1225 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L368-L369` → after: `L2846-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L2846-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L2846-L3409) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L368-L369)

```diff
-       zZU(UU) {
-         return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this.a -= UU.a, this
+     }
+     class iu extends((0, eu.d)(mU.e)) {}
+     let su = (() => {
+       var UU, uU;
+       let tU, aU = iu,
+         pU = [],
+         nU = [];
+       return UU = class extends aU {
+         get realTimeFiltering() {
+           return this._realTimeFiltering
+         }
+         set realTimeFiltering(UU) {
+           this._realTimeFiltering = UU, this.SaU(1)
+         }
+         get realTimeFilteringQuality() {
+           return this._realTimeFilteringQuality
+ ... (548 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L371-L372` → after: `L3411-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3411-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3411-L3423) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L371-L372)

```diff
-       subtractFromFloats(UU, oU, yU, qU) {
-         return new hU(this.r - UU, this.g - oU, this.b - yU, this.a - qU)
+       _rebuild() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+         if (this._count < 1 || UU) return;
+         const tU = this._createInternaTextureIndexMapping();
+         this.releaseInternalTextures(), this._createInternalTextures(), uU && (this._releaseTextures(), this._createTextures(FU));
+         const aU = this._renderTarget.textures;
+         for (let gU = 0; gU < aU.length; gU++) {
+           const UU = this._textures[gU];
+           void 0 !== tU[gU] && this._renderTarget.setTexture(aU[tU[gU]], gU), UU._texture = aU[gU], UU._texture && (UU._noMipmap = !UU._texture.useMipMaps, UU._useSRGBBuffer = UU._texture._useSRGBBuffer)
+         }
+         1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L374-L375` → after: `L3425-L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3425-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3425-L3426) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L374-L375)

```diff
-       subtractFromFloatsToRef(UU, oU, yU, qU, RU) {
-         return RU.r = this.r - UU, RU.g = this.g - oU, RU.b = this.b - yU, RU.a = this.a - qU, RU
+       _createInternalTextures() {
+         this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L377-L378` → after: `L3428-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3428-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3428-L3430) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L377-L378)

```diff
-       scale(UU) {
-         return new hU(this.r * UU, this.g * UU, this.b * UU, this.a * UU)
+       _releaseTextures() {
+         if (this._textures)
+           for (let UU = 0; UU < this._textures.length; UU++) this._textures[UU]._texture = null, this._textures[UU].dispose()
```

#### 51. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L380-L381` → after: `L3432-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3432-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3432-L3438) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L380-L381)

```diff
-       scaleInPlace(UU) {
-         return this.r *= UU, this.g *= UU, this.b *= UU, this.a *= UU, this
+       _createTextures(UU) {
+         const uU = this._renderTarget.textures;
+         this._textures = [];
+         for (let FU = 0; FU < uU.length; FU++) {
+           const tU = new zU.h(null, this.vY());
+           UU?.[FU] && (tU.name = UU[FU]), tU._texture = uU[FU], tU._texture && (tU._noMipmap = !tU._texture.useMipMaps, tU._useSRGBBuffer = tU._texture._useSRGBBuffer), this._textures.push(tU)
+         }
```

#### 52. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L383-L384` → after: `L3440-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3440-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3440-L3445) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L383-L384)

```diff
-       scaleToRef(UU, oU) {
-         return oU.r = this.r * UU, oU.g = this.g * UU, oU.b = this.b * UU, oU.a = this.a * UU, oU
+       setInternalTexture(UU, uU) {
+         let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this.renderTarget && (0 === uU && (this._texture = UU), this.renderTarget.setTexture(UU, uU, FU), this.textures[uU] || (this.textures[uU] = new zU.h(null, this.vY()), this.textures[uU].name = this._textureNames?.[uU] ?? this.textures[uU].name), this.textures[uU]._text … [truncated]
+           let FU;
+           FU = UU.is2DArray ? 35866 : UU.isCube ? 34067 : UU.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[uU] = FU
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L386-L387` → after: `L3447-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3447-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3447-L3483) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L386-L387)

```diff
-       scaleAndAddToRef(UU, oU) {
-         return oU.r += this.r * UU, oU.g += this.g * UU, oU.b += this.b * UU, oU.a += this.a * UU, oU
+       setLayerAndFaceIndex(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+         this.textures[UU] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[UU] = uU), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[UU] = FU), this.renderTarget.setLayerAndFace … [truncated]
+       }
+       setLayerAndFaceIndices(UU, uU) {
+         this.renderTarget && (this._multiRenderTargetOptions.layerIndex = UU, this._multiRenderTargetOptions.faceIndex = uU, this.renderTarget.setLayerAndFaceIndices(UU, uU))
+       }
+       get samples() {
+         return this._samples
+       }
+       set samples(UU) {
+         this._renderTarget ? this._samples = this._renderTarget.setSamples(UU) : this._samples = UU
+       }
+       resize(UU) {
+         this._processSizeParameter(UU), this._rebuild(!1, void 0, this._textureNames)
+ ... (21 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L389-L393` → after: `L3485-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3485-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3485-L3490) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L389-L393)

```diff
-       clampToRef() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         return yU.r = (0, DU.Clamp)(this.r, UU, oU), yU.g = (0, DU.Clamp)(this.g, UU, oU), yU.b = (0, DU.Clamp)(this.b, UU, oU), yU.a = (0, DU.Clamp)(this.a, UU, oU), yU
+       releaseInternalTextures() {
+         const UU = this._renderTarget?.textures;
+         if (UU) {
+           for (let uU = UU.length - 1; uU >= 0; uU--) this._textures[uU]._texture = null;
+           this._renderTarget?.dispose(), this._renderTarget = null
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L395-L396` → after: `L3492-L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3492-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3492-L3496) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L395-L396)

```diff
-       multiply(UU) {
-         return new hU(this.r * UU.r, this.g * UU.g, this.b * UU.b, this.a * UU.a)
+     }
+     var ju = FU(43929);
+     class Qu {
+       constructor(UU) {
+         this.name = ju.e.NAME_GEOMETRYBUFFERRENDERER, this.de = UU
```

#### 56. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L398-L399` → after: `L3498-L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3498-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3498-L3499) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L398-L399)

```diff
-       multiplyToRef(UU, oU) {
-         return oU.r = this.r * UU.r, oU.g = this.g * UU.g, oU.b = this.b * UU.b, oU.a = this.a * UU.a, oU
+       register() {
+         this.de._gatherRenderTargetsStage.registerStep(ju.e.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
```

#### 57. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L401-L402` → after: `L3501-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3501-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3501-L3504) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L401-L402)

```diff
-       multiplyInPlace(UU) {
-         return this.r *= UU.r, this.g *= UU.g, this.b *= UU.b, this.a *= UU.a, this
+       rebuild() {}
+       dispose() {}
+       _gatherRenderTargets(UU) {
+         this.de._geometryBufferRenderer && UU.push(this.de._geometryBufferRenderer.getGBuffer())
```

#### 58. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L404-L405` → after: `L3506-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3506-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3506-L3577) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L404-L405)

```diff
-       multiplyByFloats(UU, oU, yU, qU) {
-         return new hU(this.r * UU, this.g * oU, this.b * yU, this.a * qU)
+     }
+     let ru = !1;
+     var Iu;
+     ! function(UU) {
+       UU[UU.Small = 0] = "Small", UU[UU.Medium = 1] = "Medium", UU[UU.Large = 2] = "Large", UU[UU.ExtraLarge = 3] = "ExtraLarge"
+     }(Iu || (Iu = {}));
+     const ku = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
+       Bu = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", … [truncated]
+     class Mu {
+       get renderTransparentMeshes() {
+         return this._renderTransparentMeshes
+       }
+       set renderTransparentMeshes(UU) {
+         if (UU && this._enableMeshBlendTag && !this._scene.uL().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
+         this._renderTransparentMeshes = UU
+       }
+ ... (56 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L407-L408` → after: `L3579-L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3579-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3579-L3580) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L407-L408)

```diff
-       divide(UU) {
-         throw new ReferenceError("Can not divide a color")
+       get enableDepth() {
+         return this._enableDepth
```

#### 60. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L410-L411` → after: `L3582-L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3582-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3582-L3583) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L410-L411)

```diff
-       divideToRef(UU, oU) {
-         throw new ReferenceError("Can not divide a color")
+       set enableDepth(UU) {
+         this._enableDepth = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 61. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L413-L414` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3585-L3586) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L413-L414)

```diff
-       divideInPlace(UU) {
-         throw new ReferenceError("Can not divide a color")
+       get enableNormal() {
+         return this._enableNormal
```

#### 62. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L416-L417` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3588-L3589) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L416-L417)

```diff
-       minimizeInPlace(UU) {
-         return this.r = Math.min(this.r, UU.r), this.g = Math.min(this.g, UU.g), this.b = Math.min(this.b, UU.b), this.a = Math.min(this.a, UU.a), this
+       set enableNormal(UU) {
+         this._enableNormal = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 63. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L419-L420` → after: `L3591-L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3591-L3592) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L419-L420)

```diff
-       maximizeInPlace(UU) {
-         return this.r = Math.max(this.r, UU.r), this.g = Math.max(this.g, UU.g), this.b = Math.max(this.b, UU.b), this.a = Math.max(this.a, UU.a), this
+       get enablePosition() {
+         return this._enablePosition
```

#### 64. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L422-L423` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3594-L3595) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L422-L423)

```diff
-       minimizeInPlaceFromFloats(UU, oU, yU, qU) {
-         return this.r = Math.min(UU, this.r), this.g = Math.min(oU, this.g), this.b = Math.min(yU, this.b), this.a = Math.min(qU, this.a), this
+       set enablePosition(UU) {
+         this._enablePosition = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 65. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L425-L426` → after: `L3597-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3597-L3598) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L425-L426)

```diff
-       maximizeInPlaceFromFloats(UU, oU, yU, qU) {
-         return this.r = Math.max(UU, this.r), this.g = Math.max(oU, this.g), this.b = Math.max(yU, this.b), this.a = Math.max(qU, this.a), this
+       get enableVelocity() {
+         return this._enableVelocity
```

#### 66. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L428-L429` → after: `L3600-L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3600-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3600-L3601) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L428-L429)

```diff
-       floorToRef(UU) {
-         throw new ReferenceError("Can not floor a color")
+       set enableVelocity(UU) {
+         this._enableVelocity = UU, UU || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = UU
```

#### 67. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L431-L432` → after: `L3603-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3603-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3603-L3604) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L431-L432)

```diff
-       floor() {
-         throw new ReferenceError("Can not floor a color")
+       get enableVelocityLinear() {
+         return this._enableVelocityLinear
```

#### 68. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L434-L435` → after: `L3606-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3606-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3606-L3607) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L434-L435)

```diff
-       fractToRef(UU) {
-         throw new ReferenceError("Can not fract a color")
+       set enableVelocityLinear(UU) {
+         this._enableVelocityLinear = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 69. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L437-L438` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3609-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3609-L3610) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L437-L438)

```diff
-       fract() {
-         throw new ReferenceError("Can not fract a color")
+       get enableReflectivity() {
+         return this._enableReflectivity
```

#### 70. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L440-L441` → after: `L3612-L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3612-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3612-L3613) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L440-L441)

```diff
-       fp() {
-         throw new ReferenceError("Can not negate a color")
+       set enableReflectivity(UU) {
+         this._enableReflectivity = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 71. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L443-L444` → after: `L3615-L3616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3615-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3615-L3616) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L443-L444)

```diff
-       negateInPlace() {
-         throw new ReferenceError("Can not negate a color")
+       get enableScreenspaceDepth() {
+         return this._enableScreenspaceDepth
```

#### 72. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L446-L447` → after: `L3618-L3619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3618-L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3618-L3619) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L446-L447)

```diff
-       negateToRef(UU) {
-         throw new ReferenceError("Can not negate a color")
+       set enableScreenspaceDepth(UU) {
+         this._enableScreenspaceDepth = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 73. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L449-L451` → after: `L3621-L3622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3621-L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3621-L3622) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L449-L451)

```diff
-       equalsWithEpsilon(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RU.b;
-         return (0, DU.WithinEpsilon)(this.r, UU.r, oU) && (0, DU.WithinEpsilon)(this.g, UU.g, oU) && (0, DU.WithinEpsilon)(this.b, UU.b, oU) && (0, DU.WithinEpsilon)(this.a, UU.a, oU)
+       get enableIrradiance() {
+         return this._enableIrradiance
```

#### 74. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L453-L454` → after: `L3624-L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3624-L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3624-L3625) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L453-L454)

```diff
-       PnU(UU, oU, yU, qU) {
-         return this.r === UU && this.g === oU && this.b === yU && this.a === qU
+       set enableIrradiance(UU) {
+         this._enableIrradiance = UU, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
```

#### 75. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L456-L457` → after: `L3627-L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3627-L3628) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L456-L457)

```diff
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
+       get enableObjectId() {
+         return this._enableObjectId
```

#### 76. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L459-L460` → after: `L3630-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3630-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3630-L3661) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L459-L460)

```diff
-       getClassName() {
-         return "Color4"
+       set enableObjectId(UU) {
+         if (UU && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
+         if (UU && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
+         if (UU && !this._enableObjectId && !this._linkedWithPrePass) {
+           const UU = this._scene.uL(),
+             uU = Math.min(UU.getCaps().maxDrawBuffers ?? 1, 8),
+             FU = this._assignRenderTargetIndices()[0] + 1;
+           if (UU.getCaps().drawBuffersExtension && FU > uU) throw new Error(`GeometryBufferRenderer: ${FU} color attachments were requested, but this engine supports at most ${uU}`)
+         }
+         this._enableObjectId = UU, UU || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
+       }
+       get enableMeshBlendingTag() {
+         return this._enableMeshBlendTag
+       }
+       set enableMeshBlendingTag(UU) {
+         if (this._enableMeshBlendTag !== UU) {
+ ... (16 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L462-L464` → after: `L3663-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3663-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3663-L3958) · [Before (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L462-L464)

```diff
-       getHashCode() {
-         let UU = 255 * this.r | 0;
-         return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU = 397 * UU ^ 255 * this.a, UU
+       get de() {
+         return this._scene
+       }
+       get ratio() {
+         return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
+       }
+       get shaderLanguage() {
+         return this._shaderLanguage
+       }
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
+           tU = arguments.length > 3 ? arguments[3] : void 0;
+         var aU;
+         this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, t … [truncated]
+           get: function() {
+ ... (280 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L466-L467` → after: `L3960-L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3960-L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3960-L3969) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L466-L467)

```diff
-       clone() {
-         return (new hU).Av(this)
+       _getRenderTargetDimensions() {
+         if ("object" === typeof this._ratioOrDimensions) return {
+           width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
+           height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
+         };
+         const UU = this._scene.uL();
+         return {
+           width: Math.max(1, Math.floor(UU.getRenderWidth() * this._ratioOrDimensions)),
+           height: Math.max(1, Math.floor(UU.getRenderHeight() * this._ratioOrDimensions))
+         }
```

#### 79. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L469-L470` → after: `L3971-L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3971-L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3971-L3973) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L469-L470)

```diff
-       Av(UU) {
-         return this.r = UU.r, this.g = UU.g, this.b = UU.b, this.a = UU.a, this
+       _copyBonesTransformationMatrices(UU, uU) {
+         for (let FU = 0; FU < UU.length; FU++) uU[FU] = UU[FU];
+         return uU
```

#### 80. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L472-L473` → after: `L3975-L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L3975-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L3975-L4001) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L472-L473)

```diff
-       KqU(UU, oU, yU, qU) {
-         return this.r = UU, this.g = oU, this.b = yU, this.a = qU, this
+     }
+     Mu.ForceGLSL = !1, Mu.DEPTH_TEXTURE_TYPE = 0, Mu.NORMAL_TEXTURE_TYPE = 1, Mu.POSITION_TEXTURE_TYPE = 2, Mu.VELOCITY_TEXTURE_TYPE = 3, Mu.REFLECTIVITY_TEXTURE_TYPE = 4, Mu.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, Mu.VELOCITY_LINEAR_TEXTURE_TYPE = 6, Mu.IRRADIANCE_TEXTURE_TYPE = 7,  … [truncated]
+       throw (0, bu.i)("GeometryBufferRendererSceneComponent")
+     };
+     var Xu = FU(40440);
+     const Ru = {
+       effect: null,
+       subMesh: null
+     };
+ 
+     function fu(UU) {
+       if ("number" === typeof UU) return 1;
+       if (UU instanceof kU.n) return 2;
+       if (UU instanceof kU.p || UU instanceof OU.c) return 3;
+       if (UU instanceof kU.s || UU instanceof OU.e) return 4;
+       throw new Error("Unsupported OpenPBR property type.")
+ ... (11 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L475-L476` → after: `L4003-L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4003-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4003-L4004) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L475-L476)

```diff
-       set(UU, oU, yU, qU) {
-         return this.KqU(UU, oU, yU, qU)
+       constructor(UU, uU) {
+         this.linkedProperties = {}, this.firstLinkedKey = "", this.name = UU, this.numComponents = uU
```

#### 82. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L478-L479` → after: `L4006-L4012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4006-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4006-L4012) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L478-L479)

```diff
-       jyU(UU) {
-         return this.r = this.g = this.b = this.a = UU, this
+     }
+     lu._tmpArray = [0, 0, 0, 0];
+     class Ou {
+       constructor(UU, uU, FU, tU) {
+         let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+           gU = arguments.length > 5 ? arguments[5] : void 0;
+         this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = UU, this.targetUniformName = FU, this.defaultValue = uU, this.value = uU, this.targetUniformComponentNum = tU, this.targetUniformComponentOffset = aU, this.requiredDefine = gU
```

#### 83. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L481-L488` → after: `L4014-L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4014-L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4014-L4015) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L481-L488)

```diff
-       toHexString() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = Math.round(255 * this.r),
-           yU = Math.round(255 * this.g),
-           qU = Math.round(255 * this.b);
-         if (UU) return "#" + (0, DU.ToHex)(oU) + (0, DU.ToHex)(yU) + (0, DU.ToHex)(qU);
-         const RU = Math.round(255 * this.a);
-         return "#" + (0, DU.ToHex)(oU) + (0, DU.ToHex)(yU) + (0, DU.ToHex)(qU) + (0, DU.ToHex)(RU)
+       get numComponents() {
+         return "number" === typeof this.defaultValue ? 1 : fu(this.defaultValue)
```

#### 84. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L490-L491` → after: `L4017-L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4017-L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4017-L4020) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L490-L491)

```diff
-       fromHexString(UU) {
-         return "#" !== UU.substring(0, 1) || 9 !== UU.length && 7 !== UU.length || (this.r = parseInt(UU.substring(1, 3), 16) / 255, this.g = parseInt(UU.substring(3, 5), 16) / 255, this.b = parseInt(UU.substring(5, 7), 16) / 255, 9 === UU.length && (this.a = parseInt(UU.substrin … [truncated]
+     }
+     class Tu {
+       get samplerName() {
+         return this.samplerPrefix + "Sampler"
```

#### 85. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L493-L496` → after: `L4022-L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4022-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4022-L4023) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L493-L496)

```diff
-       toLinearSpace() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = new hU;
-         return this.toLinearSpaceToRef(oU, UU), oU
+       get samplerInfoName() {
+         return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
```

#### 86. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L498-L499` → after: `L4025-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4025-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4025-L4026) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L498-L499)

```diff
-       toLinearSpaceToRef(UU) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = MU(this.r), UU.g = MU(this.g), UU.b = MU(this.b)) : (UU.r = kU(this.r), UU.g = kU(this.g), UU.b = kU(this.b)), UU.a = this.a, this
+       get samplerMatrixName() {
+         return this.samplerPrefix + "Matrix"
```

#### 87. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L501-L529` → after: `L4028-L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4028-L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4028-L4029) · [Before (L501-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L501-L529)

```diff
-       toGammaSpace() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const oU = new hU;
-         return this.toGammaSpaceToRef(oU, UU), oU
-       }
-       toGammaSpaceToRef(UU) {
-         return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = nU(this.r), UU.g = nU(this.g), UU.b = nU(this.b)) : (UU.r = ZU(this.r), UU.g = ZU(this.g), UU.b = ZU(this.b)), UU.a = this.a, this
-       }
-       static FromHexString(UU) {
-         return "#" !== UU.substring(0, 1) || 9 !== UU.length && 7 !== UU.length ? new hU(0, 0, 0, 0) : new hU(0, 0, 0, 1).fromHexString(UU)
-       }
-       static Lerp(UU, oU, yU) {
-         return hU.LerpToRef(UU, oU, yU, new hU)
-       }
-       static LerpToRef(UU, oU, yU, qU) {
-         return qU.r = UU.r + (oU.r - UU.r) * yU, qU.g = UU.g + (oU.g - UU.g) * yU, qU.b = UU.b + (oU.b - UU.b) * yU, qU.a = UU.a + (oU.a - UU.a) * yU, qU
- ... (13 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU) {
+         this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = UU, this.samplerPrefix = uU, this.textureDefine = FU
```

#### 88. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L531-L533` → after: `L4031-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4031-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4031-L4037) · [Before (L531-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L531-L533)

```diff
-       static Hermite1stDerivative(UU, oU, yU, qU, RU) {
-         const DU = new hU;
-         return this.Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU), DU
+     }
+     class Hu extends((0, Lu.c)((0, xu.b)(MU.b))) {}
+     class mu extends(function(UU) {
+       return class extends UU {
+         constructor() {
+           super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBO … [truncated]
+         }
```

#### 89. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L537` → after: `L4039-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4039-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4039-L4042) · [Before (L535-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L535-L537)

```diff
-       static Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU) {
-         const VU = RU * RU;
-         DU.r = 6 * (VU - RU) * UU.r + (3 * VU - 4 * RU + 1) * oU.r + 6 * (-VU + RU) * yU.r + (3 * VU - 2 * RU) * qU.r, DU.g = 6 * (VU - RU) * UU.g + (3 * VU - 4 * RU + 1) * oU.g + 6 * (-VU + RU) * yU.g + (3 * VU - 2 * RU) * qU.g, DU.b = 6 * (VU - RU) * UU.b + (3 * VU - 4 * RU + 1 … [truncated]
+     }(Hu)) {}
+     class wu extends((0, TU.g)(mu)) {
+       constructor(UU) {
+         super(UU), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, th … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L539-L541` → after: `L4044-L4045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4044-L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4044-L4045) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L539-L541)

```diff
-       static FromColor3(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new hU(UU.r, UU.g, UU.b, oU)
+       reset() {
+         super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
```

#### 91. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L543-L545` → after: `L4047-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4047-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L4047-L14162) · [Before (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L543-L545)

```diff
-       static FromArray(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new hU(UU[oU], UU[oU + 1], UU[oU + 2], UU[oU + 3])
+     }
+     class Yu extends((0, eu.d)(mU.e)) {}
+     let Vu = (() => {
+         var UU, uU, tU, aU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, JU, SU, ZU, jU, IU, MU, XU, RU, fU, TU, mU, DU, Uu, uu, Fu, tu, au, gu, pu, nu, Nu, du, xu, Lu, eu, bu, qu, Cu, vu, iu, su, hu, Eu, yu, cu, zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku,  … [truncated]
+         let zF, JF, SF, ZF, jF, QF, rF, IF, kF, BF, MF, XF, RF, fF, lF, OF, TF, HF, mF, wF, YF, VF, DF, Ut, ut, Ft, tt, gt, pt, nt, Nt, dt, At, ot, Wt, Kt, xt, Lt, et, bt, qt, Ct, vt, it, st, Gt, Pt, ht, Et, yt, ct, zt, Jt, St, Zt, jt, Qt, rt, It, kt, Bt, Mt, Xt, Rt, ft, lt, Ot,  … [truncated]
+           Za = [],
+           ja = [],
+           Qa = [],
+           ra = [],
+           Ia = [],
+           ka = [],
+           Ba = [],
+           Ma = [],
+           Xa = [],
+           Ra = [],
+           fa = [],
+ ... (10100 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L547-L550` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14164-L14165) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L547-L550)

```diff
-       static FromArrayToRef(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         yU.r = UU[oU], yU.g = UU[oU + 1], yU.b = UU[oU + 2], yU.a = UU[oU + 3]
+       static _IsEndSite(UU) {
+         return 0 === UU.children.length
```

#### 93. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L552-L553` → after: `L14167-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14167-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14167-L14173) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L552-L553)

```diff
-       static FromInts(UU, oU, yU, qU) {
-         return new hU(UU / 255, oU / 255, yU / 255, qU / 255)
+       static _GetBoneOffset(UU) {
+         try {
+           if (!UU.getParent()) return UU.getRestMatrix().getTranslation();
+           return UU.getLocalMatrix().getTranslation()
+         } catch (uU) {
+           return tU.tL.Zero()
+         }
```

#### 94. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L555-L556` → after: `L14175-L14177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14175-L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14175-L14177) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L555-L556)

```diff
-       static CheckColors4(UU, oU) {
-         if (UU.length === 3 * oU) {
+       static _ExportMotionData(UU, uU, FU, tU) {
+         let aU = "";
+         for (let gU = 0; gU < uU; gU++) {
```

#### 95. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L558-L562` → after: `L14179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14179) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L558-L562)

```diff
-           for (let yU = 0; yU < UU.length; yU += 3) {
-             const qU = yU / 3 * 4;
-             oU[qU] = UU[yU], oU[qU + 1] = UU[yU + 1], oU[qU + 2] = UU[yU + 2], oU[qU + 3] = 1
-           }
-           return oU
+           this._CollectFrameValues(UU, gU + FU, uU, tU), aU += uU.map((UU => UU.toFixed(6))).join(" ") + "\n"
```

#### 96. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L603` → after: `L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14217) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L603)

```diff
-       return parseInt(UU.toString().replace(/\W/g, ""))
+       return "string" === typeof UU?.name
```

#### 97. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L608` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14223) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L607-L608)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(UU - oU) <= yU
+       Object.prototype.hasOwnProperty.call(UU.metadata, zp) || (UU.metadata[zp] = []), UU.metadata[zp].push(uU)
```

#### 98. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L611-L613` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14226-L14229) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L611-L613)

```diff
-     function DU(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return UU < oU - qU || UU > yU + qU
+     function Zp(UU) {
+       return (uU, FU) => {
+         uU[Jp] = UU
+       }
```

#### 99. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L616-L617` → after: `L14232-L14237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14232-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14232-L14237) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L616-L617)

```diff
-     function VU(UU, oU) {
-       return UU === oU ? UU : Math.random() * (oU - UU) + UU
+     function jp() {
+       return (UU, uU) => Sp(uU, {
+         kind: "none",
+         prop: String(uU.name),
+         ignore: !0
+       })
```

#### 100. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L620-L621` → after: `L14240-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14240-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14240-L14245) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L620-L621)

```diff
-     function kU(UU, oU, yU) {
-       return UU + (oU - UU) * yU
+     function Qp(UU) {
+       return (uU, FU) => Sp(FU, {
+         kind: "attr",
+         prop: String(FU.name),
+         ...UU
+       })
```

#### 101. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L624-L626` → after: `L14248-L14253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14248-L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14248-L14253) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L624-L626)

```diff
-     function MU(UU, oU, yU) {
-       let qU = CU(oU - UU, 360);
-       return qU > 180 && (qU -= 360), UU + qU * hU(yU)
+     function rp(UU) {
+       return (uU, FU) => Sp(FU, {
+         kind: "elem",
+         prop: String(FU.name),
+         ...UU
+       })
```

#### 102. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L629-L631` → after: `L14256-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14256-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14256-L14263) · [Before (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L629-L631)

```diff
-     function ZU(UU, oU, yU) {
-       let qU;
-       return qU = UU != oU ? hU((yU - UU) / (oU - UU)) : 0, qU
+     function Ip(UU) {
+       const uU = "function" === typeof UU ? UU : UU?.constructor,
+         FU = uU?.[Symbol.metadata];
+       if (!FU) return [];
+       const tU = [];
+       let aU = FU;
+       for (; aU;) Object.prototype.hasOwnProperty.call(aU, zp) && tU.push(...aU[zp]), aU = Object.getPrototypeOf(aU);
+       return tU
```

#### 103. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L634-L637` → after: `L14266-L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14266-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14266-L14268) · [Before (L634-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L634-L637)

```diff
-     function nU(UU, oU, yU, qU, RU) {
-       const DU = RU * RU,
-         VU = RU * DU;
-       return UU * (2 * VU - 3 * DU + 1) + yU * (-2 * VU + 3 * DU) + oU * (VU - 2 * DU + RU) + qU * (VU - DU)
+     function kp(UU) {
+       const uU = UU?.constructor?.[Jp];
+       return uU || void 0
```

#### 104. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L640-L642` → after: `L14271-L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14271-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14271-L14272) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L640-L642)

```diff
-     function TU(UU, oU, yU, qU, RU) {
-       const DU = RU * RU;
-       return 6 * (DU - RU) * UU + (3 * DU - 4 * RU + 1) * oU + 6 * (-DU + RU) * yU + (3 * DU - 2 * RU) * qU
+     function Bp(UU) {
+       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(UU)
```

#### 105. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L646-L648` → after: `L14276-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14276-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14276-L14295) · [Before (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L646-L648)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(yU, Math.max(oU, UU))
+       if (cp(UU)) return UU;
+       const uU = (UU ?? "").trim();
+       if (!uU) return {
+         name: ""
+       };
+       const FU = uU.indexOf(":");
+       if (-1 === FU) return {
+         name: uU
+       };
+       if (-1 !== uU.indexOf(":", FU + 1)) return {
+         name: uU
+       };
+       const tU = uU.slice(0, FU),
+         aU = uU.slice(FU + 1);
+       return Bp(tU) && Bp(aU) ? {
+         ns: tU,
+ ... (4 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L651-L652` → after: `L14298-L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14298-L14299) · [Before (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L651-L652)

```diff
-     function PU(UU) {
-       return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
+     function Xp(UU, uU) {
+       return uU ? `${uU}:${UU}` : UU
```

#### 107. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L656-L657` → after: `L14313-L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14313-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14313-L14323) · [Before (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L656-L657)

```diff
-       const oU = UU.toString(16);
-       return UU <= 15 ? ("0" + oU).toUpperCase() : oU.toUpperCase()
+       const uU = UU?.eps ?? Rp.eps;
+       return {
+         eps: uU,
+         maxDecimalsCap: UU?.maxDecimalsCap ?? Rp.maxDecimalsCap,
+         trimTrailingZeros: UU?.trimTrailingZeros ?? Rp.trimTrailingZeros,
+         fixedDecimals: UU?.fixedDecimals,
+         allowScientific: UU?.allowScientific ?? Rp.allowScientific,
+         snapNearZero: UU?.snapNearZero ?? Rp.snapNearZero,
+         zeroThreshold: UU?.zeroThreshold ?? uU,
+         perAttributeEps: UU?.perAttributeEps
+       }
```

#### 108. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L661-L670` → after: `L14327-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14327-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14327-L14329) · [Before (L661-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L661-L670)

```diff
-       if (Math.log2) return Math.floor(Math.log2(UU));
-       if (UU < 0) return NaN;
-       if (0 === UU) return -1 / 0;
-       let oU = 0;
-       if (UU < 1) {
-         for (; UU < 1;) oU++, UU *= 2;
-         oU = -oU
-       } else if (UU > 1)
-         for (; UU > 1;) oU++, UU = Math.floor(UU / 2);
-       return oU
+       return {
+         number: lp(UU?.number)
+       }
```

#### 109. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L672-L674` → after: `L14331-L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14331-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14331-L14351) · [Before (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L672-L674)

```diff
- 
-     function CU(UU, oU) {
-       return UU - Math.floor(UU / oU) * oU
+     class Tp {
+       constructor(UU) {
+         if (this.o = UU, this._o = UU.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(UU) {
+         if (!Number.isFinite(UU)) throw new Error(`Cannot format non-finite number: ${UU}`);
+         const uU = this._o,
+           FU = this._clampInt(uU.maxDecimalsCap ?? 15, 0, 20),
+           tU = uU.trimTrailingZeros ?? !0,
+           aU = uU.snapNearZero ?? !0,
+           gU = uU.zeroThreshold ?? uU.eps,
+           pU = 1 / uU.eps;
+         let nU, NU = Math.round(UU * pU) / pU;
+         if (Object.is(NU, -0) && (NU = 0), aU && Math.abs(NU) <= gU && (NU = 0), nU = void 0 !== uU.fixedDecimals ? this._clampInt(uU.fixedDecimals, 0, FU) : this._clampInt(Math.ceil(-Math.log10(uU.eps)), 0, FU), uU.allowScientific, 0 === nU) return String(Math.trunc(NU));
+         let dU = NU.toFixed(nU);
+         if (tU && void 0 === uU.fixedDecimals && (dU = dU.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(dU)) throw new Error(`Scientific notation not allowed in XML output: ${dU}`);
+ ... (5 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L677-L678` → after: `L14354-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14354-L14355) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L677-L678)

```diff
-     function wU(UU, oU, yU) {
-       return (UU - oU) / (yU - oU)
+     function Hp(UU) {
+       return UU instanceof Date
```

#### 111. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L681-L682` → after: `L14358-L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14358-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14358-L14359) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L681-L682)

```diff
-     function KU(UU, oU, yU) {
-       return UU * (yU - oU) + oU
+     function mp(UU) {
+       return "string" === typeof UU
```

#### 112. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L685-L687` → after: `L14362-L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14362-L14363) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L685-L687)

```diff
-     function FU(UU, oU) {
-       let yU = CU(oU - UU, 360);
-       return yU > 180 && (yU -= 360), yU
+     function wp(UU) {
+       return "string" === typeof UU || "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || Hp(UU)
```

#### 113. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L690-L692` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14366-L14367) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L690-L692)

```diff
-     function eU(UU, oU) {
-       const yU = CU(UU, 2 * oU);
-       return oU - Math.abs(yU - oU)
+     function Yp(UU) {
+       return "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || Hp(UU)
```

#### 114. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L694-L697` → after: `L14369-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14369-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14369-L14491) · [Before (L694-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L694-L697)

```diff
- 
-     function lU(UU, oU, yU) {
-       let qU = hU(yU);
-       return qU = -2 * qU * qU * qU + 3 * qU * qU, oU * qU + UU * (1 - qU)
+     class Vp {
+       constructor(UU, uU) {
+         this._ns = new Map, this._prefixCount = 0, this._builder = UU, this._format = Op(uU), this._nFmt = new Tp(this._format)
+       }
+       withNamespace() {
+         for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+         for (const tU of uU) this._assignNamespace(tU);
+         return this
+       }
+       serialize(UU, uU) {
+         if (!(uU = uU ?? kp(UU))) throw new Error("can not find name for given object");
+         const FU = Mp(uU);
+         FU.ns && this._assignNamespace(FU.ns, "xmlns"), this._gatherNamespaces(UU, new WeakSet);
+         const tU = this._builder.ele(null, FU.name);
+         for (const [aU, gU] of Array.from(this._ns.entries())) tU.att("xmlns", gU, aU);
+         this._writeObjectContent(tU, UU, (new WeakSet).add(UU)), this._builder.end()
+ ... (107 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L699-L702` → after: `L14493-L14602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14493-L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14493-L14602) · [Before (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L699-L702)

```diff
- 
-     function sU(UU, oU, yU) {
-       let qU;
-       return qU = Math.abs(oU - UU) <= yU ? oU : UU + Math.sign(oU - UU) * yU, qU
+     class Dp {}
+     var Un;
+     Dp.OpenTag = "<", Dp.CloseTag = ">", Dp.Slash = "/", Dp.Question = "?", Dp.Quote = '"', Dp.Equal = "=", Dp.Space = " ", Dp.Semicolon = ":", Dp.Dec = "<?xml", Dp.Xml = "xml", Dp.Xmlns = "xmlns", Dp.Xsi = "xsi", Dp.VersionKeyword = "version", Dp.EncodingKeyword = "encoding", Dp … [truncated]
+       function(UU) {
+         UU[UU.Declaration = 0] = "Declaration", UU[UU.Tag = 1] = "Tag", UU[UU.Attribute = 2] = "Attribute", UU[UU.Text = 3] = "Text"
+       }(Un || (Un = {}));
+     class un {
+       constructor(UU) {
+         this._ctxStack = [], this._d = 0, this._w = UU
+       }
+       dec(UU, uU, FU) {
+         return this._w.write(Dp.Dec), this._writeAttStr(Dp.VersionKeyword, UU), uU && this._writeAttStr(Dp.EncodingKeyword, uU), void 0 !== FU && this._writeAttStr(Dp.StandaloneKeyword, FU ? "yes" : "no"), this._w.write(Dp.Question, Dp.CloseTag), this
+       }
+       att(UU, uU, FU) {
+         const tU = this._peekContext();
+         if (!tU) throw new Error("att() without open element");
+ ... (94 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L704-L708` → after: `L14604-L14624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14604-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14604-L14624) · [Before (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L704-L708)

```diff
- 
-     function rU(UU, oU, yU) {
-       const qU = FU(UU, oU);
-       let RU;
-       return RU = -yU < qU && qU < yU ? oU : sU(UU, oU = UU + qU, yU), RU
+     un.Context = class {
+       constructor(UU, uU) {
+         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = UU, this.depth = uU
+       }
+     };
+     class Fn {
+       constructor() {
+         this.count = 0, this._chunks = []
+       }
+       write() {
+         for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+         if (0 === uU.length) return this;
+         const tU = uU.join("");
+         return this._chunks.push(tU), this.count += tU.length, this
+       }
+       toString() {
+ ... (5 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L710-L712` → after: `L14626-L14650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14626-L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14626-L14650) · [Before (L710-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L710-L712)

```diff
- 
-     function aU(UU, oU, yU) {
-       return (UU - oU) / (yU - oU)
+     class tn {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this._sink = UU, this._opts = uU, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
+       }
+       write() {
+         for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
+         if (0 === uU.length) return this;
+         const tU = uU.join("");
+         if (0 === tU.length) return this;
+         this._pending += tU, this._pendingChars += tU.length;
+         const aU = this._opts.flushChars ?? 65536;
+         return this._pendingChars >= aU && this.flush(), this
+       }
+       flush() {
+         if (0 === this._pendingChars) return this;
+ ... (9 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L714-L716` → after: `L14652-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14652-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14652-L14678) · [Before (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L714-L716)

```diff
- 
-     function OU(UU, oU, yU) {
-       return (yU - oU) * UU + oU
+     const an = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
+       gn = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
+     var pn, nn;
+     ! function(UU) {
+       UU.micron = "micron", UU.millimeter = "millimeter", UU.centimeter = "centimeter", UU.inch = "inch", UU.foot = "foot", UU.meter = "meter"
+     }(pn || (pn = {})),
+     function(UU) {
+       UU.model = "model", UU.solidsupport = "solidsupport", UU.support = "support", UU.surface = "surface", UU.other = "other"
+     }(nn || (nn = {}));
+     const Nn = "http://schemas.openxmlformats.org/package/2006/content-types",
+       dn = "http://schemas.openxmlformats.org/package/2006/relationships";
+     var An;
+     ! function(UU) {
+       UU.Relationships = "application/vnd.openxmlformats-package.relationships+xml", UU.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", UU.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", UU.Colors = "application/vnd.ms-package.3dmanufactur … [truncated]
+     }(An || (An = {}));
+     const Wn = "_rels/",
+ ... (11 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L718-L721` → after: `L14680-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14680-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14680-L14883) · [Before (L718-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L718-L721)

```diff
- 
-     function JU(UU, oU) {
-       const yU = UU % oU;
-       return 0 === yU ? oU : JU(oU, yU)
+     bn.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", bn.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", bn.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", bn.MustPre … [truncated]
+     let qn = (() => {
+         let UU, uU, FU = [Zp({
+             ns: Nn,
+             name: "Types"
+           })],
+           tU = [];
+         uU = class {
+           constructor() {
+             this.items = []
+           }
+         };
+         return (0, hU.n)(uU, "ThreeMfContentTypes"), (() => {
+           const aU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           (0, hU.j)(null, UU = {
+             value: uU
+ ... (188 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L723-L754` → after: `L14885-L14894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14885-L14894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14885-L14894) · [Before (L723-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L723-L754)

```diff
-     yU.r(oU), yU.d(oU, {
-       Clamp: () => hU,
-       DeltaAngle: () => FU,
-       Denormalize: () => KU,
-       ExtractAsInt: () => qU,
-       Hermite: () => nU,
-       Hermite1stDerivative: () => TU,
-       HighestCommonFactor: () => JU,
-       ILog2: () => mU,
-       InverseLerp: () => ZU,
-       Lerp: () => kU,
-       LerpAngle: () => MU,
-       MoveTowards: () => sU,
-       MoveTowardsAngle: () => rU,
-       Normalize: () => wU,
-       NormalizeRadians: () => PU,
- ... (16 more removed lines; see GitHub link above)
+     class Pn {
+       static Zero() {
+         return new Pn([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
+       }
+       constructor(UU) {
+         this.values = UU
+       }
+       toString() {
+         return this.values.join(" ")
+       }
```

#### 121. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L756-L758` → after: `L14896-L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14896-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14896-L14902) · [Before (L756-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L756-L758)

```diff
- 
-     function RU(UU, oU) {
-       return qU(UU, oU)
+     class hn {
+       constructor(UU) {
+         this.o = UU, this._f = new Tp(UU)
+       }
+       toString(UU) {
+         return UU.values.map((UU => this._f.toString(UU))).join(" ")
+       }
```

#### 122. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L760-L780` → after: `L14904-L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14904-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L14904-L15959) · [Before (L760-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L760-L780)

```diff
-     yU.d(oU, {
-       c: () => qU,
-       g: () => RU,
-       k: () => VU
-     });
-     const DU = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function VU(UU, oU) {
-       const yU = DU.map((yU => function(UU, oU, yU) {
-         const qU = UU[oU];
-         if ("function" !== typeof qU) return null;
-         const RU = function() {
-           const qU = UU.length,
-             DU = RU.previous.apply(UU, arguments);
-           return yU(oU, qU), DU
-         };
- ... (5 more removed lines; see GitHub link above)
+     let En = (() => {
+         let UU, uU, FU, tU, aU, gU = [Zp({
+             ns: an,
+             name: "model"
+           })],
+           pU = [],
+           nU = [],
+           NU = [],
+           dU = [],
+           AU = [],
+           oU = [],
+           WU = [];
+         uU = class {
+           constructor() {
+             this.unit = (0, hU.l)(this, nU, pn.millimeter), this.requiredextensions = ((0, hU.l)(this, NU), (0, hU.l)(this, dU, void 0)), this.recommendedextensions = ((0, hU.l)(this, AU), (0, hU.l)(this, oU, void 0)), this.metadata = (0, hU.l)(this, WU)
+           }
+ ... (1040 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L782-L784` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L15961) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L782-L784)

```diff
-       }(UU, yU, oU)));
-       return () => {
-         for (const UU of yU) UU?.()
+         return `#${FU}${tU}${aU}`
```

#### 124. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L787-L796` → after: `L15964-L15993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR15964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L15964-L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L15964-L15993) · [Before (L787-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L787-L796)

```diff
-   },
-   40021: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       e: () => RU
-     });
-     const qU = {};
- 
-     function RU(UU, oU) {
-       qU[UU] = oU
+     class mn {
+       constructor() {
+         this._model = new En, this._objects = new Map
+       }
+       withMetaData(UU, uU, FU, tU) {
+         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new yn(UU, uU, FU, tU)), this
+       }
+       withMaterial(UU) {
+         return UU instanceof Hn && (UU = UU.build()), UU && (this._model.resources = this._model.resources ?? new zn, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(UU)), this
+       }
+       withMesh(UU) {
+         return UU instanceof Tn && (UU = UU.build()), this._model.resources = this._model.resources ?? new zn, this._model.resources.object.push(UU), this
+       }
+       withComponents(UU) {
+         return UU instanceof On && (UU = UU.build()), this._model.resources = this._model.resources ?? new zn, this._model.resources.object.push(UU), this
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L798-L800` → after: `L15995-L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L15995-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/290.js#L15995-L16192) · [Before (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/290.js#L798-L800)

```diff
- 
-     function DU(UU) {
-       return qU[UU]
+     mn.KnownMetaSet = new Set(En.KnownMeta.map((UU => UU.toLowerCase())));
+     class wn {
+       withContentType(UU) {
+         this._cts || (this._cts = new qn);
+         const uU = this._cts.items;
+         return uU.some((uU => uU.ext === UU.ext && uU.ct === UU.ct)) || uU.push(UU), this
+       }
+       withRelationship(UU) {
+         this._rs || (this._rs = new vn);
+         const uU = this._rs.items;
+         return uU.some((uU => uU.id === UU.id)) || uU.push(UU), this.withContentType(new Cn("rels", An.Relationships)), this
+       }
+       withModel(UU) {
+         return UU instanceof mn && (UU = UU.build()), this._m = UU, this.withContentType(new Cn("model", An.Model)), this
+       }
+       build() {
+ ... (182 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   39996: (UU, oU, yU) => {
+   40425: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L6)

```diff
-       c: () => RU
+       e: () => aU
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L8)

```diff
-     var qU = yU(40003);
+     var tU = FU(40427);
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L13-L14` → after: `L13-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L13-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L13-L1905) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L13-L14)

```diff
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     aU.Instances = [], aU.OnEnginesDisposedObservable = new tU.c, aU._LastCreatedScene = null, aU.UseFallbackTexture = !0, aU.FallbackTexture = ""
+   },
+   40420: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU
+     });
+     class tU {
+       static SetMatrixPrecision(UU) {
+         if (tU.MatrixTrackPrecisionChange = !1, UU && !tU.MatrixUse64Bits && tU.MatrixTrackedMatrices)
+           for (let uU = 0; uU < tU.MatrixTrackedMatrices.length; ++uU) {
+             const UU = tU.MatrixTrackedMatrices[uU],
+               FU = UU._m;
+ ... (1877 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L17-L26` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L1908) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L17-L26)

```diff
-     RU.Instances = [], RU.OnEnginesDisposedObservable = new qU.e, RU._LastCreatedScene = null, RU.UseFallbackTexture = !0, RU.FallbackTexture = ""
-   },
-   41678: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => DU
-     });
-     var qU = yU(41680);
-     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
-       ...UU
-     } : null : UU.clone(oU) : null;
+     xU._V8PerformanceHack = new xU(.5, .5, .5, .5);
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L28-L57` → after: `L1910-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L1910-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L1910-L2443) · [Before (L28-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L28-L57)

```diff
-       static DeepCopy(UU, oU, yU, DU) {
-         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const kU = function(UU) {
-           const oU = [];
-           do {
-             const yU = Object.getOwnPropertyNames(UU);
-             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
-           } while (UU = Object.getPrototypeOf(UU));
-           return oU
-         }(UU);
-         for (const ZU of kU) {
-           if ("_" === ZU[0] && (!DU || -1 === DU.indexOf(ZU))) continue;
-           if (ZU.endsWith("Observable")) continue;
-           if (yU && -1 !== yU.indexOf(ZU)) continue;
-           const kU = UU[ZU],
-             nU = typeof kU;
- ... (14 more removed lines; see GitHub link above)
+       static get Use64Bits() {
+         return gU.e.MatrixUse64Bits
+       }
+       get m() {
+         return this._m
+       }
+       markAsUpdated() {
+         this.updateFlag = NU.i._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
+       }
+       _updateIdentityStatus(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           tU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._isIdentity = UU, this._isIdentity3x2 = UU || FU, this._isIdentityDirty = !this._isIdentity && uU, this._isIdentity3x2Dirty = !this._isIdentity3x2 && tU
+       }
+       constructor() {
+ ... (518 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L61-L62` → after: `L2736-L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L2736-L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L2736-L2743) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L61-L62)

```diff
-   },
-   40832: (UU, oU, yU) => {
+     LU._IdentityReadOnly = LU.Identity();
+     class eU {}
+     eU.tL = (0, aU.f)(11, WU.Zero), eU.Matrix = (0, aU.f)(2, LU.Identity), eU.Quaternion = (0, aU.f)(3, xU.Zero);
+     class bU {}
+     bU.Vector2 = (0, aU.f)(3, oU.Zero), bU.tL = (0, aU.f)(13, WU.Zero), bU.Vector4 = (0, aU.f)(3, KU.Zero), bU.Quaternion = (0, aU.f)(3, xU.Zero), bU.Matrix = (0, aU.f)(8, LU.Identity);
+     const qU = LU.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
+     let CU = !1;
+ 
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L64-L128` → after: `L2745-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L2745-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L2745-L2780) · [Before (L64-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L64-L128)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
-         const oU = 16 * Math.random() | 0;
-         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
-       }))
-     }
-     yU.d(oU, {
-       c: () => qU
-     })
-   },
-   41680: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => qU
-     });
-     class qU {
-       static _CheckLimit(UU, oU) {
-         let yU = qU._LogLimitOutputs[UU];
- ... (49 more removed lines; see GitHub link above)
+       CU || (CU = !0, Object.defineProperties(oU.prototype, {
+         dimension: {
+           value: [2]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(WU.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(KU.prototype, {
+         dimension: {
+ ... (20 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L144` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L2783) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L144)

```diff
-   40003: (UU, oU, yU) => {
+   40427: (UU, uU, FU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L146` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/291.js#L2785) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/291.js#L146)

```diff
-       e: () => VU
+       c: () => pU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   40052: (UU, oU, yU) => {
+   40516: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6-L8` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L6-L9) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L6-L8)

```diff
-       d: () => kU,
-       h: () => VU,
-       k: () => RU
+       c: () => oU,
+       e: () => WU,
+       f: () => LU,
+       g: () => KU
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L10-L64` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L11-L17) · [Before (L10-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L10-L64)

```diff
-     const qU = 1024,
-       RU = 16,
-       DU = 36e4;
-     class VU {
-       constructor(UU) {
-         this.boneCount = UU, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scale = new Float64Array(3 * UU).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let UU = 0; UU < this.boneCount; UU++)
-           if (0 !== this.touched[UU])
-             for (let oU = 3 * UU; oU < 3 * UU + 3; oU++) {
-               const UU = this.rotation[oU],
-                 yU = this.position[oU],
-                 VU = this.scale[oU];
-               UU >= -36e4 && UU <= DU || (this.rotation[oU] = MU(UU, DU)), yU >= -1024 && yU <= qU || (this.position[oU] = MU(yU, qU)), VU >= -RU && VU <= RU || (this.scale[oU] = MU(VU, RU, 1))
-             }
- ... (39 more removed lines; see GitHub link above)
+     var tU = FU(40417),
+       aU = FU(40409),
+       gU = FU(40429),
+       pU = FU(40440);
+ 
+     function nU(UU) {
+       return Math.pow(UU, aU.k)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L67-L69` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L20-L21) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L67-L69)

```diff
-     function MU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(UU) ? yU : Math.min(oU, Math.max(-oU, UU))
+     function NU(UU) {
+       return UU <= .04045 ? .0773993808 * UU : Math.pow(.947867299 * (UU + .055), 2.4)
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L83-L84` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L25) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L83-L84)

```diff
-       if ("fU" in UU) return OU.createAnimationScript(UU);
-       return new nU(UU).createAnimationScript()
+       return Math.pow(UU, aU.h)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L87-L89` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L28-L29) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L87-L89)

```diff
-     function MU(UU, oU, yU, RU) {
-       const DU = UU.fU <= 0 ? 1 : oU + yU * Math.max(0, RU) / UU.fU;
-       return UU.Uo === qU.l.LoopOnLastFrame ? DU % 1 : UU.Uo === qU.l.NoLoop && DU >= 1 ? null : Math.min(1, DU)
+     function AU(UU) {
+       return UU <= .0031308 ? 12.92 * UU : 1.055 * Math.pow(UU, .41666) - .055
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L92-L102` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L32-L36) · [Before (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L92-L102)

```diff
-       createAnimationScript(UU) {
-         const {
-           fU: oU,
-           loop: yU,
-           oo: qU
-         } = UU;
-         return {
-           fU: Math.round(oU),
-           Uo: this.createLoopMode(null !== yU && void 0 !== yU && yU),
-           oo: this.createNodeSkeletonAnimationScript(null !== qU && void 0 !== qU ? qU : null)
-         }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = UU, this.g = uU, this.b = FU
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L104-L122` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L38-L39) · [Before (L104-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L104-L122)

```diff
-       createLoopMode(UU) {
-         switch (UU) {
-           case !1:
-             return qU.l.NoLoop;
-           case !0:
-             return qU.l.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return qU.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${UU}`)
-       }
-       createNodeSkeletonAnimationScript(UU) {
-         if (null === UU) return null;
-         const oU = {};
-         for (const yU in UU) {
-           const qU = UU[yU];
- ... (3 more removed lines; see GitHub link above)
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L124-L132` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L41-L42) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L124-L132)

```diff
-       createNodeAnimationScript(UU) {
-         const {
-           timeline: oU
-         } = UU, yU = oU.filter((UU => Number.isFinite(UU.timeFraction)));
-         return yU.sort(((UU, oU) => UU.timeFraction - oU.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(yU, "rotation", PU),
-           position: this.createTimelineFromKeyframes(yU, "position", mU),
-           scale: this.createTimelineFromKeyframes(yU, "scale", mU, wU)
-         }
+       getClassName() {
+         return "Color3"
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L134-L156` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L44-L46) · [Before (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L134-L156)

```diff
-       createTimelineFromKeyframes(UU, oU, yU) {
-         let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU;
-         const RU = [];
-         for (const ZU of UU) {
-           const UU = ZU[oU];
-           if (UU) {
-             const oU = this.createAnimationFrameWithoutPrecomputes(ZU.timeFraction, UU, qU);
-             TU(oU) && RU.push(oU)
-           }
-         }
-         const DU = [];
-         for (let ZU = 0; ZU < RU.length; ZU++) {
-           var VU, kU, MU;
-           const UU = RU[ZU],
-             oU = null !== (VU = RU[ZU - 1]) && void 0 !== VU ? VU : UU,
-             qU = null !== (kU = RU[ZU + 1]) && void 0 !== kU ? kU : UU,
- ... (7 more removed lines; see GitHub link above)
+       getHashCode() {
+         let UU = 255 * this.r | 0;
+         return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L158-L171` → after: `L48-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L48-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L48-L131) · [Before (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L158-L171)

```diff
-       createAnimationFrameWithoutPrecomputes(UU, oU, yU) {
-         let qU, RU, DU = null;
-         var VU;
-         if ("object" === typeof oU && "point" in oU) DU = null !== (VU = oU.Ro) && void 0 !== VU ? VU : null, qU = oU.point, RU = oU.point;
-         else if ("object" === typeof oU && "pre" in oU) {
-           var kU;
-           DU = null !== (kU = oU.Ro) && void 0 !== kU ? kU : null, qU = oU.pre, RU = oU.post
-         } else qU = oU, RU = oU;
-         return {
-           timeFraction: UU,
-           Ro: this.createLerpMode(DU),
-           pre: yU(qU),
-           post: yU(RU)
-         }
+       toArray(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return UU[uU] = this.r, UU[uU + 1] = this.g, UU[uU + 2] = this.b, this
+       }
+       Ao(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return oU.FromArrayToRef(UU, uU, this), this
+       }
+       toColor4() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new WU(this.r, this.g, this.b, UU)
+       }
+       opU() {
+         return [this.r, this.g, this.b]
+       }
+       toLuminance() {
+ ... (68 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L173-L174` → after: `L133-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L133-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L133-L324) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L173-L174)

```diff
-       createLerpMode(UU) {
-         return null === UU ? qU.h.Linear : ZU.LERP_MODE_SCHEMA_MAPPING[UU]
+       scale(UU) {
+         return new oU(this.r * UU, this.g * UU, this.b * UU)
+       }
+       scaleInPlace(UU) {
+         return this.r *= UU, this.g *= UU, this.b *= UU, this
+       }
+       scaleToRef(UU, uU) {
+         return uU.r = this.r * UU, uU.g = this.g * UU, uU.b = this.b * UU, uU
+       }
+       scaleAndAddToRef(UU, uU) {
+         return uU.r += this.r * UU, uU.g += this.g * UU, uU.b += this.b * UU, uU
+       }
+       clampToRef() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           FU = arguments.length > 2 ? arguments[2] : void 0;
+ ... (176 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L177-L180` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L327) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L177-L180)

```diff
-     ZU.LERP_MODE_SCHEMA_MAPPING = {
-       linear: qU.h.Linear,
-       "catmull-rom-spline": qU.h.CatmullRomSpline
-     };
+     oU._V8PerformanceHack = new oU(.5, .5, .5), oU._BlackReadOnly = oU.Black();
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L182-L195` → after: `L329-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L329-L334) · [Before (L182-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L182-L195)

```diff
-       constructor(UU) {
-         this.animationSchema = UU
-       }
-       createAnimationScript() {
-         const {
-           animation_length: UU,
-           loop: oU,
-           bones: yU
-         } = this.animationSchema;
-         return {
-           fU: Math.round(1e3 * UU),
-           Uo: this.createLoopMode(null !== oU && void 0 !== oU && oU),
-           oo: this.createNodeSkeletonAnimationScript(null !== yU && void 0 !== yU ? yU : null)
-         }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = UU, this.g = uU, this.b = FU, this.a = tU
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L197-L215` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L336-L337) · [Before (L197-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L197-L215)

```diff
-       createLoopMode(UU) {
-         switch (UU) {
-           case !1:
-             return qU.l.NoLoop;
-           case !0:
-             return qU.l.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return qU.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid Blockbench loop mode schema: ${UU}`)
-       }
-       createNodeSkeletonAnimationScript(UU) {
-         if (null === UU) return null;
-         const oU = {};
-         for (const yU in UU) {
-           const qU = UU[yU];
- ... (3 more removed lines; see GitHub link above)
+       opU() {
+         return [this.r, this.g, this.b, this.a]
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L217-L227` → after: `L339-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L339-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L339-L363) · [Before (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L217-L227)

```diff
-       createNodeAnimationScript(UU) {
-         const {
-           rotation: oU,
-           position: yU,
-           scale: qU
-         } = UU;
-         return {
-           rotation: this.createAnimationTimeline(null !== oU && void 0 !== oU ? oU : null, FU, PU, !0),
-           position: this.createAnimationTimeline(null !== yU && void 0 !== yU ? yU : null, lU, mU, !1),
-           scale: this.createAnimationTimeline(null !== qU && void 0 !== qU ? qU : null, CU, mU, !1)
-         }
+       toArray(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return UU[uU] = this.r, UU[uU + 1] = this.g, UU[uU + 2] = this.b, UU[uU + 3] = this.a, this
+       }
+       Ao(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.r = UU[uU], this.g = UU[uU + 1], this.b = UU[uU + 2], this.a = UU[uU + 3], this
+       }
+       equals(UU) {
+         return UU && this.r === UU.r && this.g === UU.g && this.b === UU.b && this.a === UU.a
+       }
+       add(UU) {
+         return new WU(this.r + UU.r, this.g + UU.g, this.b + UU.b, this.a + UU.a)
+       }
+       addToRef(UU, uU) {
+         return uU.r = this.r + UU.r, uU.g = this.g + UU.g, uU.b = this.b + UU.b, uU.a = this.a + UU.a, uU
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L229-L250` → after: `L365-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L365-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L365-L560) · [Before (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L229-L250)

```diff
-       createAnimationTimeline(UU, oU, yU, qU) {
-         if (null === UU) return [];
-         (Array.isArray(UU) || "number" === typeof UU) && (UU = {
-           "0.0": UU
-         });
-         const RU = Object.entries(UU).map((UU => {
-           let [yU, qU] = UU;
-           const RU = Number(yU) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(RU, qU, oU)
-         })).filter(TU);
-         RU.sort(((UU, oU) => UU.timeFraction - oU.timeFraction)), qU && function(UU) {
-           for (let oU = 1; oU < UU.length; oU++) {
-             const yU = UU[oU - 1].post,
-               qU = UU[oU],
-               RU = sU(qU.pre),
-               DU = sU(qU.post),
- ... (6 more removed lines; see GitHub link above)
+       subtractToRef(UU, uU) {
+         return uU.r = this.r - UU.r, uU.g = this.g - UU.g, uU.b = this.b - UU.b, uU.a = this.a - UU.a, uU
+       }
+       ddU(UU) {
+         return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this.a -= UU.a, this
+       }
+       subtractFromFloats(UU, uU, FU, tU) {
+         return new WU(this.r - UU, this.g - uU, this.b - FU, this.a - tU)
+       }
+       subtractFromFloatsToRef(UU, uU, FU, tU, aU) {
+         return aU.r = this.r - UU, aU.g = this.g - uU, aU.b = this.b - FU, aU.a = this.a - tU, aU
+       }
+       scale(UU) {
+         return new WU(this.r * UU, this.g * UU, this.b * UU, this.a * UU)
+       }
+       scaleInPlace(UU) {
+ ... (180 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L252-L263` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L562) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L252-L263)

```diff
-         }(RU);
-         const DU = [];
-         for (let ZU = 0; ZU < RU.length; ZU++) {
-           var VU, kU, MU;
-           const UU = RU[ZU],
-             oU = null !== (VU = RU[ZU - 1]) && void 0 !== VU ? VU : UU,
-             qU = null !== (kU = RU[ZU + 1]) && void 0 !== kU ? kU : UU,
-             nU = null !== (MU = RU[ZU + 2]) && void 0 !== MU ? MU : qU;
-           DU.push({
-             ...UU,
-             ...yU(oU.post, oU.timeFraction, UU.post, UU.timeFraction, qU.pre, qU.timeFraction, nU.pre, nU.timeFraction)
-           })
+           return uU
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L267-L274` → after: `L566-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L566-L578) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L267-L274)

```diff
-       createAnimationFrameWithoutPrecomputes(UU, oU, yU) {
-         let qU, RU, DU = null;
-         if ("object" === typeof oU && "post" in oU) {
-           var VU;
-           DU = null !== (VU = oU.lerp_mode) && void 0 !== VU ? VU : null, RU = yU(oU.post), qU = void 0 !== oU.pre ? yU(oU.pre) : RU
-         } else {
-           const UU = yU(oU);
-           RU = UU, qU = UU
+     }
+     WU._V8PerformanceHack = new WU(.5, .5, .5, .5);
+     class KU {}
+     KU.Color3 = (0, tU.d)(3, oU.Black), KU.Color4 = (0, tU.d)(3, (() => new WU(0, 0, 0, 0)));
+     let xU = !1;
+ 
+     function LU() {
+       xU || (xU = !0, Object.defineProperties(oU.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L276-L280` → after: `L580-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L580-L585) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L276-L280)

```diff
-         return {
-           timeFraction: UU,
-           Ro: this.createLerpMode(DU),
-           pre: qU,
-           post: RU
+       }), Object.defineProperties(WU.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L282-L285` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L587) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L282-L285)

```diff
-       }
-       createLerpMode(UU) {
-         return null === UU ? qU.h.Linear : nU.LERP_MODE_SCHEMA_MAPPING[UU]
-       }
+       }), (0, pU.f)("BABYLON.Color3", oU), (0, pU.f)("BABYLON.Color4", WU))
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L287` → after: `L589-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L589-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L589-L601) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L287)

```diff
- 
+   },
+   40409: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => gU,
+       h: () => tU,
+       k: () => aU
+     });
+     const tU = 1 / 2.2,
+       aU = 2.2;
+     Math.sqrt(5);
+     let gU = .001
+   },
+   40429: (UU, uU, FU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L289` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L603) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L289)

```diff
-       return Number.isFinite(UU.timeFraction) && hU(UU.pre) && hU(UU.post)
+       return parseInt(UU.toString().replace(/\W/g, ""))
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L292-L293` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L606-L608) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L292-L293)

```diff
-     function hU(UU) {
-       return Number.isFinite(UU[0]) && Number.isFinite(UU[1]) && Number.isFinite(UU[2])
+     function aU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(UU - uU) <= FU
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L296-L305` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L611-L613) · [Before (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L296-L305)

```diff
-     function PU(UU, oU, yU, qU, RU, DU, VU, kU) {
-       const MU = DU - oU,
-         ZU = DU - qU,
-         nU = kU - qU,
-         TU = [null, null, null];
-       for (let hU = 0; hU < TU.length; hU++) TU[hU] = pU(UU[hU], yU[hU], RU[hU], VU[hU], MU, nU);
-       return {
-         Vo: ZU,
-         ko: TU
-       }
+     function gU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return UU < uU - tU || UU > FU + tU
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L308-L313` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L616-L617) · [Before (L308-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L308-L313)

```diff
-     function pU(UU, oU, yU, qU, DU, VU) {
-       return {
-         Zo: RU.d.computeShortestRotation(UU, yU) / DU,
-         ho: RU.d.computeShortestRotation(oU, qU) / VU,
-         delta: RU.d.computeShortestRotation(oU, yU)
-       }
+     function pU(UU, uU) {
+       return UU === uU ? UU : Math.random() * (uU - UU) + UU
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L316-L329` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L620-L621) · [Before (L316-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L316-L329)

```diff
-     function mU(UU, oU, yU, qU, RU, DU, VU, kU) {
-       const MU = DU - oU,
-         ZU = DU - qU,
-         nU = kU - qU,
-         TU = [null, null, null];
-       for (let hU = 0; hU < TU.length; hU++) TU[hU] = {
-         Zo: (RU[hU] - UU[hU]) / MU,
-         ho: (VU[hU] - yU[hU]) / nU,
-         delta: RU[hU] - yU[hU]
-       };
-       return {
-         Vo: ZU,
-         ko: TU
-       }
+     function nU(UU, uU, FU) {
+       return UU + (uU - UU) * FU
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L332-L333` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L624-L626) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L332-L333)

```diff
-     function CU(UU) {
-       return wU("number" === typeof UU ? [UU, UU, UU] : UU)
+     function NU(UU, uU, FU) {
+       let tU = eU(uU - UU, 360);
+       return tU > 180 && (tU -= 360), UU + tU * WU(FU)
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L336-L337` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L629-L631) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L336-L337)

```diff
-     function wU(UU) {
-       return [KU(UU[0]), KU(UU[1]), KU(UU[2])]
+     function dU(UU, uU, FU) {
+       let tU;
+       return tU = UU != uU ? WU((FU - UU) / (uU - UU)) : 0, tU
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L340-L341` → after: `L634-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L634-L642) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L340-L341)

```diff
-     function KU(UU) {
-       return Number.isFinite(UU) ? Math.min(VU.k, Math.max(-VU.k, UU)) : UU
+     function AU(UU, uU, FU, tU, aU) {
+       const gU = aU * aU,
+         pU = aU * gU;
+       return UU * (2 * pU - 3 * gU + 1) + FU * (-2 * pU + 3 * gU) + uU * (pU - 2 * gU + aU) + tU * (pU - gU)
+     }
+ 
+     function oU(UU, uU, FU, tU, aU) {
+       const gU = aU * aU;
+       return 6 * (gU - aU) * UU + (3 * gU - 4 * aU + 1) * uU + 6 * (-gU + aU) * FU + (3 * gU - 2 * aU) * tU
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L345-L346` → after: `L646-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L646-L648) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L345-L346)

```diff
-       const [oU, yU, qU] = UU, VU = -(0, DU.m)(oU), kU = -(0, DU.m)(yU), MU = (0, DU.m)(qU), ZU = RU.d.quaternionFromEulerZYX(VU, kU, MU);
-       return RU.d.eulerYXZFromQuaternion(ZU)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(FU, Math.max(uU, UU))
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L355` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L652) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L355)

```diff
-       return [-UU[0] * eU, UU[1] * eU, UU[2] * eU]
+       return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L359-L360` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L656-L657) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L359-L360)

```diff
-       const [oU, yU, qU] = UU;
-       return [oU >= 0 ? Math.PI - oU : -Math.PI - oU, rU(yU + Math.PI), rU(qU + Math.PI)]
+       const uU = UU.toString(16);
+       return UU <= 15 ? ("0" + uU).toUpperCase() : uU.toUpperCase()
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L364` → after: `L661-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L661-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L661-L670) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L364)

```diff
-       return RU.d.mod(UU + Math.PI, 2 * Math.PI) - Math.PI
+       if (Math.log2) return Math.floor(Math.log2(UU));
+       if (UU < 0) return NaN;
+       if (0 === UU) return -1 / 0;
+       let uU = 0;
+       if (UU < 1) {
+         for (; UU < 1;) uU++, UU *= 2;
+         uU = -uU
+       } else if (UU > 1)
+         for (; UU > 1;) uU++, UU = Math.floor(UU / 2);
+       return uU
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L368` → after: `L674-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L674-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L674-L708) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L368)

```diff
-       return Math.abs(RU.d.computeShortestRotation(UU[0], oU[0])) + Math.abs(RU.d.computeShortestRotation(UU[1], oU[1])) + Math.abs(RU.d.computeShortestRotation(UU[2], oU[2]))
+       return UU - Math.floor(UU / uU) * uU
+     }
+ 
+     function bU(UU, uU, FU) {
+       return (UU - uU) / (FU - uU)
+     }
+ 
+     function qU(UU, uU, FU) {
+       return UU * (FU - uU) + uU
+     }
+ 
+     function CU(UU, uU) {
+       let FU = eU(uU - UU, 360);
+       return FU > 180 && (FU -= 360), FU
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L370` → after: `L710-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L710-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L710-L748) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L370)

```diff
-     const OU = new ZU
+ 
+     function PU(UU, uU, FU) {
+       return (UU - uU) / (FU - uU)
+     }
+ 
+     function hU(UU, uU, FU) {
+       return (FU - uU) * UU + uU
+     }
+ 
+     function EU(UU, uU) {
+       const FU = UU % uU;
+       return 0 === FU ? uU : EU(uU, FU)
+     }
+     FU.r(uU), FU.d(uU, {
+       Clamp: () => WU,
+       DeltaAngle: () => CU,
+ ... (23 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L372` → after: `L750-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L750-L759) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L372)

```diff
-   40036: (UU, oU, yU) => {
+   40417: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       const FU = [];
+       for (let tU = 0; tU < UU; ++tU) FU.push(uU());
+       return FU
+     }
+ 
+     function aU(UU, uU) {
+       return tU(UU, uU)
+     }
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L374` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L761) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L374)

```diff
-       c: () => VU,
+       d: () => tU,
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L376-L377` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L763) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L376-L377)

```diff
-       h: () => qU,
-       l: () => RU
+       g: () => pU
```

#### 40. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L379-L390` → after: `L765-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L765-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/292.js#L765-L801) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/292.js#L379-L390)

```diff
-     let qU = function(UU) {
-         return UU[UU.Linear = 0] = "Linear", UU[UU.CatmullRomSpline = 1] = "CatmullRomSpline", UU
-       }({}),
-       RU = function(UU) {
-         return UU[UU.NoLoop = 0] = "NoLoop", UU[UU.LoopOnLastFrame = 1] = "LoopOnLastFrame", UU[UU.HoldOnLastFrame = 2] = "HoldOnLastFrame", UU
-       }({}),
-       DU = function(UU) {
-         return UU[UU.Movement = 0] = "Movement", UU[UU.Action = 1] = "Action", UU[UU.Emote = 2] = "Emote", UU[UU.Custom = 3] = "Custom", UU
-       }({}),
-       VU = function(UU) {
-         return UU[UU.Start = 0] = "Start", UU[UU.Stop = 1] = "Stop", UU
-       }({})
+     const gU = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function pU(UU, uU) {
+       const FU = gU.map((FU => function(UU, uU, FU) {
+         const tU = UU[uU];
+         if ("function" !== typeof tU) return null;
+         const aU = function() {
+           const tU = UU.length,
+             gU = aU.previous.apply(UU, arguments);
+           return FU(uU, tU), gU
+         };
+         return tU.next = aU, aU.previous = tU, UU[uU] = aU, () => {
+           const FU = aU.previous;
+           if (!FU) return;
+           const tU = aU.next;
+           tU ? (FU.next = tU, tU.previous = FU) : (FU.next = void 0, UU[uU] = FU), aU.next = void 0, aU.previous = void 0
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L10` → after: `L4-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/293.js#L4-L303) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/293.js#L4-L10)

```diff
-   40080: (UU, oU, yU) => {
-     yU.d(oU, {
-       Color3: () => qU.d,
-       c: () => qU.e
-     });
-     var qU = yU(40088);
-     (0, qU.g)()
+   40425: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => aU
+     });
+     var tU = FU(40427);
+     class aU {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     aU.Instances = [], aU.OnEnginesDisposedObservable = new tU.c, aU._LastCreatedScene = null, aU.UseFallbackTexture = !0, aU.FallbackTexture = ""
+   },
+   42042: (UU, uU, FU) => {
+ ... (284 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/294.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/294.js#L4-L7)

```diff
-   66781: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       DEVTOOLS_SHADERS: () => DU,
-       registerDevtoolsShader: () => VU
+   40470: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => nU,
+       g: () => pU,
+       k: () => aU
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L9-L29` → after: `L10-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L10-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/294.js#L10-L179) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/294.js#L9-L29)

```diff
-     var qU = yU(43243),
-       RU = yU(40100);
-     const DU = {
-       devtoolsNormal: function(UU) {
-         return {
-           vertex: `\n\t\t\t${(0,RU.f)(UU,"position","vec3")}\n\t\t\t${(0,RU.f)(UU,"normal","vec3")}\n\t\t\t${(0,RU.Gb)(UU,"worldViewProjection","mat4")}\n\t\t\t${(0,RU.Gb)(UU,"world","mat4")}\n\t\t\t${(0,RU.Kb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,RU.Mb)(UU,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,RU.Kb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,RU.R)(UU,`\n\t\t\t\t\n\t\t\t\t${(0,RU.F)(UU,"vec3","normalColor",`abs(${(0,RU.V)(UU,"vNormal")})`)}\n\t\t\t\t${(0,RU.N)(UU)} = ${(0,RU.p)(UU,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(UU) {
-         return {
-           vertex: `\n\t\t\t${(0,RU.f)(UU,"position","vec3")}\n\t\t\t${(0,RU.Gb)(UU,"worldViewProjection","mat4")}\n\n\t\t\t${(0,RU.Mb)(UU,`\n\t\t\t\t${(0,RU.m)(UU)} = ${(0,RU.Hb)(UU,"worldViewProjection")} * ${(0,RU.p)(UU,"vec4",(0,RU.Ob)(UU,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,RU.R)(UU,`\n\t\t\t\t${(0,RU.N)(UU)} = ${(0,RU.p)(UU,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsDepth: function(UU) {
- ... (5 more removed lines; see GitHub link above)
+     const tU = 1024,
+       aU = 16,
+       gU = 36e4;
+     class pU {
+       constructor(UU) {
+         this.boneCount = UU, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scale = new Float64Array(3 * UU).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let UU = 0; UU < this.boneCount; UU++)
+           if (0 !== this.touched[UU])
+             for (let uU = 3 * UU; uU < 3 * UU + 3; uU++) {
+               const UU = this.rotation[uU],
+                 FU = this.position[uU],
+                 pU = this.scale[uU];
+               UU >= -36e4 && UU <= gU || (this.rotation[uU] = NU(UU, gU)), FU >= -1024 && FU <= tU || (this.position[uU] = NU(FU, tU)), pU >= -aU && pU <= aU || (this.scale[uU] = NU(pU, aU, 1))
+             }
+ ... (154 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L33-L38` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/294.js#L368-L370) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/294.js#L33-L38)

```diff
-       const {
-         vertex: yU,
-         fragment: RU
-       } = DU[UU](oU), VU = qU.c.GetShadersStore(oU);
-       VU[`${UU}VertexShader`] = yU, VU[`${UU}FragmentShader`] = RU
-     }
+       return Math.abs(aU.c.computeShortestRotation(UU[0], uU[0])) + Math.abs(aU.c.computeShortestRotation(UU[1], uU[1])) + Math.abs(aU.c.computeShortestRotation(UU[2], uU[2]))
+     }
+     const hU = new dU
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L40` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/294.js#L372) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/294.js#L40)

```diff
-   40100: (UU, oU, yU) => {
+   40453: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L63-L78` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/294.js#L375-L377) · [Before (L63-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/294.js#L63-L78)

```diff
-       db: () => bU,
-       eb: () => LU,
-       f: () => mU,
-       hb: () => BU,
-       j: () => OU,
-       jb: () => rU,
-       m: () => KU,
-       mb: () => sU,
-       p: () => MU,
-       qb: () => IU,
-       sb: () => jU,
-       t: () => zU,
-       vb: () => gU,
-       x: () => vU,
-       y: () => hU,
-       yb: () => lU
+       d: () => gU,
+       e: () => tU,
+       h: () => aU
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L80-L280` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/294.js#L379-L390) · [Before (L80-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/294.js#L80-L280)

```diff
-     const qU = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function RU(UU) {
-       return UU === qU.WGSL
-     }
- 
-     function DU(UU, oU, yU) {
-       return RU(UU) ? yU : oU
-     }
-     const VU = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
- ... (185 more removed lines; see GitHub link above)
+     let tU = function(UU) {
+         return UU[UU.Linear = 0] = "Linear", UU[UU.CatmullRomSpline = 1] = "CatmullRomSpline", UU
+       }({}),
+       aU = function(UU) {
+         return UU[UU.NoLoop = 0] = "NoLoop", UU[UU.LoopOnLastFrame = 1] = "LoopOnLastFrame", UU[UU.HoldOnLastFrame = 2] = "HoldOnLastFrame", UU
+       }({}),
+       gU = function(UU) {
+         return UU[UU.Movement = 0] = "Movement", UU[UU.Action = 1] = "Action", UU[UU.Emote = 2] = "Emote", UU[UU.Custom = 3] = "Custom", UU
+       }({}),
+       pU = function(UU) {
+         return UU[UU.Start = 0] = "Start", UU[UU.Stop = 1] = "Stop", UU
+       }({})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   44415: (UU, oU, yU) => {
+   40512: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/295.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/295.js#L6)

```diff
-       noaDevTools: () => TU
+       Color3: () => tU.c,
+       d: () => tU.e
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L604` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/295.js#L9-L10) · [Before (L8-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/295.js#L8-L604)

```diff
-     var qU = yU(40350),
-       RU = yU(40334),
-       DU = yU(2794),
-       VU = yU(2105),
-       kU = yU(44177);
- 
-     function MU(UU) {
-       const {
-         bT: oU
-       } = UU, yU = oU.engine, qU = {
-         width: yU.getRenderWidth(),
-         height: yU.getRenderHeight()
-       };
-       return {
-         canvas: yU.getRenderingCanvas(),
-         maxTextureSize: yU.getCaps().maxTextureSize,
- ... (581 more removed lines; see GitHub link above)
+     var tU = FU(40516);
+     (0, tU.f)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296, 297];
+ export const ids = [296];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L4-L7)

```diff
-   43625: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       g: () => hU
+   67304: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       DEVTOOLS_SHADERS: () => gU,
+       registerDevtoolsShader: () => pU
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L9-L92` → after: `L9-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L9-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L9-L30) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L9-L92)

```diff
-     var qU = yU(43384),
-       RU = yU(43388),
-       DU = yU(39975),
-       VU = yU(40088),
-       kU = yU(43633),
-       MU = yU(43595),
-       ZU = yU(40021);
-     let nU = (() => {
-         var UU;
-         let oU, yU, MU = kU.c,
-           ZU = [],
-           nU = [],
-           TU = [],
-           hU = [];
-         return UU = class extends MU {
-           constructor(UU, oU, yU, RU) {
- ... (68 more removed lines; see GitHub link above)
+     var tU = FU(43635),
+       aU = FU(40530);
+     const gU = {
+       devtoolsNormal: function(UU) {
+         return {
+           vertex: `\n\t\t\t${(0,aU.f)(UU,"position","vec3")}\n\t\t\t${(0,aU.f)(UU,"normal","vec3")}\n\t\t\t${(0,aU.vb)(UU,"worldViewProjection","mat4")}\n\t\t\t${(0,aU.vb)(UU,"world","mat4")}\n\t\t\t${(0,aU.Bb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aU.Cb)(UU,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,aU.Bb)(UU,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aU.Q)(UU,`\n\t\t\t\t\n\t\t\t\t${(0,aU.A)(UU,"vec3","normalColor",`abs(${(0,aU.T)(UU,"vNormal")})`)}\n\t\t\t\t${(0,aU.J)(UU)} = ${(0,aU.o)(UU,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(UU) {
+         return {
+           vertex: `\n\t\t\t${(0,aU.f)(UU,"position","vec3")}\n\t\t\t${(0,aU.vb)(UU,"worldViewProjection","mat4")}\n\n\t\t\t${(0,aU.Cb)(UU,`\n\t\t\t\t${(0,aU.k)(UU)} = ${(0,aU.zb)(UU,"worldViewProjection")} * ${(0,aU.o)(UU,"vec4",(0,aU.Fb)(UU,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,aU.Q)(UU,`\n\t\t\t\t${(0,aU.J)(UU)} = ${(0,aU.o)(UU,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsDepth: function(UU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L94-L95` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L32-L37) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L94-L95)

```diff
-     function hU() {
-       TU || (TU = !0, MU.b.AddNodeConstructor("Light_Type_3", ((UU, oU) => () => new nU(UU, DU.q.Zero(), oU))), (0, ZU.e)("BABYLON.HemisphericLight", nU))
+     function pU(UU, uU) {
+       const {
+         vertex: FU,
+         fragment: aU
+       } = gU[UU](uU), pU = tU.b.GetShadersStore(uU);
+       pU[`${UU}VertexShader`] = FU, pU[`${UU}FragmentShader`] = aU
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L98` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L40) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L98)

```diff
-   40653: (UU, oU, yU) => {
+   40530: (UU, uU, FU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L100` → after: `L42-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L42-L78) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L100)

```diff
-       d: () => RU
+       $: () => aU,
+       A: () => AU,
+       B: () => PU,
+       Bb: () => eU,
+       Cb: () => CU,
+       D: () => SU,
+       F: () => gU,
+       Fb: () => EU,
+       J: () => QU,
+       Jb: () => yU,
+       N: () => jU,
+       Q: () => vU,
+       T: () => cU,
+       W: () => JU,
+       _: () => kU,
+       bb: () => ZU,
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L102-L140` → after: `L80-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L80-L86) · [Before (L102-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L102-L140)

```diff
-     var qU = yU(40662);
-     class RU {
-       static GetPlanes(UU) {
-         const oU = [];
-         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
-         return RU.GetPlanesToRef(UU, oU), oU
-       }
-       static GetNearPlaneToRef(UU, oU) {
-         const yU = UU.m;
-         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
-       }
-       static GetFarPlaneToRef(UU, oU) {
-         const yU = UU.m;
-         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
-       }
-       static GetLeftPlaneToRef(UU, oU) {
- ... (23 more removed lines; see GitHub link above)
+     const tU = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function aU(UU) {
+       return UU === tU.WGSL
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L142-L224` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L88-L90) · [Before (L142-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L142-L224)

```diff
-   },
-   40662: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => RU
-     });
-     var qU = yU(39975);
-     class RU {
-       constructor(UU, oU, yU, RU) {
-         this.normal = new qU.q(UU, oU, yU), this.d = RU
-       }
-       LVU() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+ 
+     function gU(UU, uU, FU) {
+       return aU(UU) ? FU : uU
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L226-L244` → after: `L92-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L92-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L92-L107) · [Before (L226-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L226-L244)

```diff
-     RU._TmpMatrix = qU.e.Identity()
-   },
-   41034: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU
-     });
-     class qU {
-       constructor(UU, oU, yU, qU) {
-         this.x = UU, this.y = oU, this.width = yU, this.height = qU
-       }
-       toGlobal(UU, oU) {
-         return new qU(this.x * UU, this.y * oU, this.width * UU, this.height * oU)
-       }
-       toGlobalToRef(UU, oU, yU) {
-         return yU.x = this.x * UU, yU.y = this.y * oU, yU.width = this.width * UU, yU.height = this.height * oU, this
-       }
- ... (3 more removed lines; see GitHub link above)
+     const pU = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+       ["vec3", "vec3f"],
+       ["vec4", "vec4f"],
+       ["mat2", "mat2x2f"],
+       ["mat3", "mat3x3f"],
+       ["mat4", "mat4x4f"]
+     ]);
+ 
+     function nU(UU, uU) {
+       if (!aU(UU)) return uU;
+       const FU = pU.get(uU);
+       if (!FU) throw new Error(`No WGSL name for shader type "${uU}"`);
+       return FU
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L246-L287` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L109-L112) · [Before (L246-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L246-L287)

```diff
-   },
-   41678: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => DU
-     });
-     var qU = yU(41680);
-     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
-       ...UU
-     } : null : UU.clone(oU) : null;
-     class DU {
-       static DeepCopy(UU, oU, yU, DU) {
-         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const kU = function(UU) {
-           const oU = [];
-           do {
-             const yU = Object.getOwnPropertyNames(UU);
- ... (26 more removed lines; see GitHub link above)
+ 
+     function NU(UU, uU) {
+       for (var FU = arguments.length, tU = new Array(FU > 2 ? FU - 2 : 0), aU = 2; aU < FU; aU++) tU[aU - 2] = arguments[aU];
+       return `${nU(UU,uU)}(${tU.join(", ")})`
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L289-L295` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L114-L116) · [Before (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L289-L295)

```diff
-   },
-   40832: (UU, oU, yU) => {
-     function qU() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
-         const oU = 16 * Math.random() | 0;
-         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
-       }))
+ 
+     function dU(UU, uU) {
+       return NU(UU, "int", uU)
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L297-L356` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L118-L120) · [Before (L297-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L297-L356)

```diff
-     yU.d(oU, {
-       c: () => qU
-     })
-   },
-   41680: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => qU
-     });
-     class qU {
-       static _CheckLimit(UU, oU) {
-         let yU = qU._LogLimitOutputs[UU];
-         return yU ? yU.current++ : (yU = {
-           limit: oU,
-           current: 1
-         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
-       }
- ... (44 more removed lines; see GitHub link above)
+ 
+     function AU(UU, uU, FU, tU, gU) {
+       return aU(UU) ? `var ${FU}: ${nU(UU,uU)} = ${tU};` : `${xU(UU,gU)}${uU} ${FU} = ${tU};`
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L358-L417` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L122-L124) · [Before (L358-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L358-L417)

```diff
-     qU.NoneLogLevel = 0, qU.MessageLogLevel = 1, qU.WarningLogLevel = 2, qU.ErrorLogLevel = 4, qU.AllLogLevel = 7, qU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", qU._LogCache = "", qU._LogLimitOutputs = {}, qU._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], qU.errorsCount = 0, qU.Log = qU._LogEnabled.bind(qU, qU.MessageLogLevel), qU.Warn = qU._LogEnabled.bind(qU, qU.WarningLogLevel), qU.Error = qU._LogEnabled.bind(qU, qU.ErrorLogLevel)
-   },
-   66763: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
- ... (44 more removed lines; see GitHub link above)
+ 
+     function oU(UU, uU, FU) {
+       return aU(UU) ? `var ${FU}: ${nU(UU,uU)};` : `${uU} ${FU};`
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L419-L449` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L126-L128) · [Before (L419-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L419-L449)

```diff
-     nU.VertexUrl = "fxaa", nU.FragmentUrl = "fxaa", nU.Uniforms = ["texelSize"];
-     class TU extends DU.b {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           RU = arguments.length > 3 ? arguments[3] : void 0,
-           DU = arguments.length > 4 ? arguments[4] : void 0,
-           VU = arguments.length > 5 ? arguments[5] : void 0,
-           kU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const MU = {
-           uniforms: nU.Uniforms,
-           size: "number" === typeof oU ? oU : void 0,
-           camera: yU,
-           samplingMode: RU || qU.f.BILINEAR_SAMPLINGMODE,
- ... (15 more removed lines; see GitHub link above)
+ 
+     function WU(UU, uU, FU, tU) {
+       return aU(UU) ? `const ${FU}: ${nU(UU,uU)} = ${tU};` : `const ${uU} ${FU} = ${tU};`
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L451-L474` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L130-L133) · [Before (L451-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L451-L474)

```diff
-     var hU = yU(41680),
-       PU = yU(43483),
-       pU = yU(56269),
-       mU = yU(56252),
-       CU = yU(43272);
-     const wU = 0;
-     class KU {
-       constructor(UU, oU, yU) {
-         this.name = UU, this._parentTask = oU, this._context = yU, this.disabled = !1
-       }
-       setInitializeFunc(UU) {
-         this._initFunc = UU
-       }
-       setExecuteFunc(UU) {
-         this._executeFunc = UU
-       }
- ... (8 more removed lines; see GitHub link above)
+ 
+     function KU(UU, uU, FU, tU, gU) {
+       if (aU(UU)) {
+         return `fn ${FU}(${tU.map((uU=>`${uU.name}: ${nU(UU,uU.type)}`)).join(", ")}) -> ${nU(UU,uU)} {${gU}}`
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L476` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L135) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L476)

```diff
-       _dispose() {}
+       return `${uU} ${FU}(${tU.map((UU=>`${UU.type} ${UU.name}`)).join(", ")}) {${gU}}`
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L478-L494` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L137-L139) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L478-L494)

```diff
-     class FU extends KU {
-       static IsObjectListPass(UU) {
-         return void 0 !== UU.setObjectList
-       }
-       get objectList() {
-         return this._objectList
-       }
-       setObjectList(UU) {
-         this._objectList = UU
-       }
-       constructor(UU, oU, yU, qU) {
-         super(UU, oU, yU), this._engine = qU
-       }
-       _isValid() {
-         const UU = super._isValid();
-         return UU || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
- ... (1 more removed lines; see GitHub link above)
+ 
+     function xU(UU, uU) {
+       return !uU || aU(UU) ? "" : `${uU} `
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L496-L550` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L141-L143) · [Before (L496-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L496-L550)

```diff
-     class eU extends KU {
-       static IsRenderPass(UU) {
-         return void 0 !== UU.setRenderTarget
-       }
-       get renderTarget() {
-         return this._renderTarget
-       }
-       get renderTargetDepth() {
-         return this._renderTargetDepth
-       }
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
-       }
-       constructor(UU, oU, yU, qU) {
-         super(UU, oU, yU), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = qU
-       }
- ... (39 more removed lines; see GitHub link above)
+ 
+     function LU(UU, uU, FU, tU) {
+       return aU(UU) ? `attribute ${uU}: ${nU(UU,FU)};` : `attribute ${xU(UU,tU)}${FU} ${uU};`
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L552-L659` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L145-L147) · [Before (L552-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L552-L659)

```diff
-     var lU = yU(40003);
-     class sU {
-       get name() {
-         return this._name
-       }
-       set name(UU) {
-         this._name = UU
-       }
-       get disabled() {
-         return this._disabled
-       }
-       set disabled(UU) {
-         this._disabled = UU
-       }
-       get passes() {
-         return this._passes
- ... (92 more removed lines; see GitHub link above)
+ 
+     function eU(UU, uU, FU, tU) {
+       return aU(UU) ? `varying ${uU}: ${nU(UU,FU)};` : `varying ${xU(UU,tU)}${FU} ${uU};`
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L661-L707` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L149-L151) · [Before (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L661-L707)

```diff
-     class rU extends sU {
-       get alphaMode() {
-         return this.postProcess.alphaMode
-       }
-       set alphaMode(UU) {
-         this.postProcess.alphaMode = UU
-       }
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
-       }
-       constructor(UU, oU, yU) {
-         super(UU, oU), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = yU, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
-       }
-       isReady() {
-         return this.postProcess.isReady()
-       }
- ... (31 more removed lines; see GitHub link above)
+ 
+     function bU(UU, uU, FU) {
+       return aU(UU) ? `uniform ${uU}: ${nU(UU,FU)};` : `uniform ${FU} ${uU};`
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L709-L722` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L153-L155) · [Before (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L709-L722)

```diff
-     class aU extends rU {
-       constructor(UU, oU, yU) {
-         super(UU, oU, yU || new nU(UU, oU.engine))
-       }
-       getClassName() {
-         return "FrameGraphFXAATask"
-       }
-       record() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           oU = arguments.length > 1 ? arguments[1] : void 0,
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         const qU = super.record(UU, oU, yU);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, qU
-       }
+ 
+     function qU(UU) {
+       return aU(UU) ? "vertexOutputs.position" : "gl_Position"
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L724-L731` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L157-L159) · [Before (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L724-L731)

```diff
-     var OU = yU(56260);
-     class JU extends rU {
-       constructor(UU, oU, yU) {
-         super(UU, oU, yU || new OU.d(UU, oU.engine))
-       }
-       getClassName() {
-         return "FrameGraphPassTask"
-       }
+ 
+     function CU(UU, uU) {
+       return aU(UU) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${uU}}` : `void main() {${uU}}`
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L733-L819` → after: `L161-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L161-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L161-L168) · [Before (L733-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L733-L819)

```diff
-     var GU = yU(43476),
-       YU = yU(43555),
-       QU = yU(43518),
-       AU = yU(43625),
-       HU = yU(40088);
-     class bU {
-       getRenderCamera(UU) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let oU;
-           return oU = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, UU && oU && oU.isRigCamera ? oU.rigParent : oU
-         }
-       }
-       setRenderCamera(UU) {
-         this._renderCamera = UU
-       }
- ... (71 more removed lines; see GitHub link above)
+ 
+     function vU(UU, uU) {
+       return aU(UU) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${uU}}` : `void main() {${uU}}`
+     }
+ 
+     function iU(UU, uU, FU) {
+       if (aU(UU)) {
+         return [`var ${uU}Sampler: sampler;`, `var ${uU}: ${"2dArray"===FU?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L822-L842` → after: `L172-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L172-L179) · [Before (L822-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L822-L842)

```diff
-     bU._DefaultUtilityLayer = null, bU._DefaultKeepDepthUtilityLayer = null;
-     const xU = {
-       FindMainCamera: function(UU) {
-         return UU.findMainCamera()
-       },
-       FindMainObjectRenderer: function(UU) {
-         return UU.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const yU = UU.kC,
-           qU = new bU(yU, oU, !0);
-         qU.utilityLayerScene.activeCamera = yU.activeCamera;
-         let RU = xU.FindMainCamera(yU.frameGraph);
-         !RU && yU.cameras.length > 0 && (RU = yU.cameras[0]), RU && (qU.setRenderCamera(RU), qU.utilityLayerScene.activeCamera = RU);
-         const DU = yU.onAfterRenderObservable.add((() => {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function sU(UU, uU, FU) {
+       return aU(UU) ? `textureSample(${uU}, ${uU}Sampler, ${FU})` : `texture2D(${uU}, ${FU})`
+     }
+ 
+     function GU(UU, uU, FU, tU, gU) {
+       if (aU(UU)) {
+         return `${gU?"textureSampleLevel":"textureSample"}(${uU}, ${uU}Sampler, ${FU}, ${dU(UU,`round(${tU})`)}${gU?`, ${gU}`:""})`
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L844-L845` → after: `L181-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L181-L183) · [Before (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L844-L845)

```diff
-     };
-     let NU = null;
+       const pU = NU(UU, "vec3", FU, tU);
+       return gU ? `textureLod(${uU}, ${pU}, ${gU})` : `texture(${uU}, ${pU})`
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L847-L862` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L185-L193) · [Before (L847-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L847-L862)

```diff
-     function zU(UU, oU, yU, qU) {
-       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         VU = arguments.length > 6 ? arguments[6] : void 0,
-         kU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         MU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: ZU,
-         width: nU
-       } = BU(UU, oU, yU);
-       if (!ZU || !nU) return void hU.d.Error("Invalid 'size' parameter !");
-       const TU = oU.iW();
-       let pU = TU.activeCamera !== oU;
-       if (TU.frameGraph) {
-         const UU = xU.FindMainObjectRenderer(TU.frameGraph);
-         UU && (pU = UU.camera !== oU)
+     function PU(UU) {
+       return aU(UU) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+     }
+ 
+     function hU(UU) {
+       return aU(UU) ? {
+         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
+       } : {
+         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L888-L898` → after: `L196-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L196-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L196-L234) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L888-L898)

```diff
-     async function vU(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         RU = arguments.length > 4 ? arguments[4] : void 0,
-         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         VU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         kU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((MU, ZU) => {
-         zU(UU, oU, yU, (UU => {
-           "undefined" !== typeof UU ? MU(UU) : ZU(new Error("Data is undefined"))
-         }), qU, kU, RU, DU, VU)
-       }))
+ 
+     function EU(UU, uU) {
+       return aU(UU) ? `vertexInputs.${uU}` : uU
+     }
+ 
+     function yU(UU, uU) {
+       return aU(UU) ? `vertexOutputs.${uU}` : uU
+     }
+ 
+     function cU(UU, uU) {
+       return aU(UU) ? `fragmentInputs.${uU}` : uU
+     }
+ 
+     function zU(UU, uU) {
+       return aU(UU) ? `uniforms.${uU}` : uU
+     }
+ ... (23 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L900-L911` → after: `L236-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L236-L242) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L900-L911)

```diff
-     async function tU(UU, oU, yU, qU) {
-       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         DU = arguments.length > 5 ? arguments[5] : void 0,
-         VU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((kU => {
-         zU(UU, oU, {
-           width: yU,
-           height: qU
-         }, (() => {
-           kU()
-         }), RU, !0, DU, VU)
-       }))
+ 
+     function IU(UU, uU) {
+       return aU(UU) ? `dpdy(${uU})` : `dFdy(${uU})`
+     }
+ 
+     function kU(UU, uU) {
+       return aU(UU) ? `inverseSqrt(${uU})` : `inversesqrt(${uU})`
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L915-L986` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L246) · [Before (L915-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L915-L986)

```diff
-       let kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         MU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         ZU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         nU = arguments.length > 7 ? arguments[7] : void 0,
-         PU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         wU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         KU = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         FU = arguments.length > 11 ? arguments[11] : void 0,
-         eU = arguments.length > 12 ? arguments[12] : void 0,
-         lU = arguments.length > 13 ? arguments[13] : void 0,
-         sU = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         rU = arguments.length > 15 ? arguments[15] : void 0;
-       const aU = oU.iW();
-       if (aU.frameGraph) return void IU(aU.frameGraph, oU, DU, kU, MU, ZU, nU, FU, lU, !VU).then((UU => {
-         VU && VU(UU)
-       }));
- ... (56 more removed lines; see GitHub link above)
+       return aU(UU) ? `select(${tU}, ${FU}, ${uU})` : `((${uU}) ? (${FU}) : (${tU}))`
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L988-L1003` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L248-L250) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L988-L1003)

```diff
-     async function LU(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         VU = arguments.length > 6 ? arguments[6] : void 0,
-         kU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         MU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         ZU = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         nU = arguments.length > 10 ? arguments[10] : void 0,
-         TU = arguments.length > 11 ? arguments[11] : void 0,
-         hU = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((PU, pU) => {
-         gU(UU, oU, yU, (UU => {
-           "undefined" !== typeof UU ? PU(UU) : pU(new Error("Data is undefined"))
-         }), qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU)
-       }))
+ 
+     function MU(UU, uU, FU) {
+       return aU(UU) ? `((${uU}) - (${FU}) * floor((${uU}) / (${FU})))` : `mod(${uU}, ${FU})`
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1005-L1092` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L252-L254) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L1005-L1092)

```diff
-     async function IU(UU, oU, yU) {
-       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         VU = arguments.length > 6 ? arguments[6] : void 0,
-         kU = arguments.length > 7 ? arguments[7] : void 0,
-         MU = arguments.length > 8 ? arguments[8] : void 0,
-         ZU = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         nU = arguments.length > 10 ? arguments[10] : void 0;
-       const TU = UU.engine,
-         hU = UU.textureManager,
-         {
-           height: PU,
-           width: mU,
-           finalWidth: CU,
-           finalHeight: KU
- ... (72 more removed lines; see GitHub link above)
+ 
+     function XU(UU, uU, FU) {
+       return aU(UU) ? `${uU} = vec4f(${FU}, ${uU}.a);` : `${uU}.rgb = ${FU};`
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1096-L1109` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L258) · [Before (L1096-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L1096-L1109)

```diff
-       let qU = 0,
-         RU = 0,
-         DU = 0,
-         VU = 0;
-       if ("object" === typeof yU) {
-         const kU = yU.precision ? Math.abs(yU.precision) : 1;
-         yU.width && yU.height ? (qU = yU.height * kU, RU = yU.width * kU) : yU.width && !yU.height ? (RU = yU.width * kU, qU = Math.round(RU / UU.getAspectRatio(oU))) : yU.height && !yU.width ? (qU = yU.height * kU, RU = Math.round(qU * UU.getAspectRatio(oU))) : (RU = Math.round( … [truncated]
-       } else isNaN(yU) || (qU = yU, RU = yU, DU = yU, VU = yU);
-       return RU && (RU = Math.floor(RU)), qU && (qU = Math.floor(qU)), DU && (DU = Math.floor(DU)), VU && (VU = Math.floor(VU)), {
-         height: 0 | qU,
-         width: 0 | RU,
-         finalWidth: 0 | DU,
-         finalHeight: 0 | VU
-       }
+       return aU(UU) ? `${uU} = vec4f(${uU}.rgb * (${FU}), ${uU}.a);` : `${uU}.rgb *= ${FU};`
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1121-L1124` → after: `L261-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L261-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L261-L278) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L1121-L1124)

```diff
-     function dU() {
-       if (SU) return;
-       SU = !0;
-       PU.m.CreateScreenshot = zU, PU.m.CreateScreenshotAsync = vU, PU.m.CreateScreenshotUsingRenderTarget = gU, PU.m.CreateScreenshotUsingRenderTargetAsync = LU
+     function fU(UU, uU, FU) {
+       return aU(UU) ? `${uU} = vec4f(${FU}, ${uU}.w);` : `${uU}.xyz = ${FU};`
+     }
+   },
+   43635: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU
+     });
+     class tU {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersRepository : tU.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tU.ShadersStore : tU.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L1126` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/296.js#L280) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/296.js#L1126)

```diff
-     dU()
+     tU.ShadersRepository = "src/Shaders/", tU.ShadersStore = {}, tU.IncludesShadersStore = {}, tU.ShadersRepositoryWGSL = "src/ShadersWGSL/", tU.ShadersStoreWGSL = {}, tU.IncludesShadersStoreWGSL = {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   40653: (UU, oU, yU) => {
+   44826: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L10` → after: `L445-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L445-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/297.js#L445-L506) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/297.js#L8-L10)

```diff
-     var qU = yU(40662);
-     class RU {
-       static GetPlanes(UU) {
+     const tU = new WeakSet;
+     let aU = 0;
+     const gU = new Set;
+ 
+     function pU(UU, uU) {
+       UU._data = uU
+     }
+ 
+     function nU(UU) {
+       var uU, FU;
+       (null !== (uU = null === (FU = UU.getBuffer()) || void 0 === FU ? void 0 : FU.capacity) && void 0 !== uU ? uU : 0) > 0 && (tU.add(UU), 0 === aU ? pU(UU, null) : gU.add(UU))
+     }
+ 
+     function NU(UU) {
+       aU++;
+       for (const FU of function(UU) {
+ ... (46 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L12-L46` → after: `L508-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L508-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/297.js#L508-L513) · [Before (L12-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/297.js#L12-L46)

```diff
-         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
-         return RU.GetPlanesToRef(UU, oU), oU
-       }
-       static GetNearPlaneToRef(UU, oU) {
-         const yU = UU.m;
-         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
-       }
-       static GetFarPlaneToRef(UU, oU) {
-         const yU = UU.m;
-         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
-       }
-       static GetLeftPlaneToRef(UU, oU) {
-         const yU = UU.m;
-         oU.normal.x = yU[3] + yU[0], oU.normal.y = yU[7] + yU[4], oU.normal.z = yU[11] + yU[8], oU.d = yU[15] + yU[12], oU.normalize()
-       }
-       static GetRightPlaneToRef(UU, oU) {
- ... (19 more removed lines; see GitHub link above)
+         for (let uU = 0; uU < gU; uU++) UU[aU[uU]] = uU;
+         return UU
+       })();
+ 
+     function dU(UU) {
+       return !!UU && UU.backFaceCulling && (0 === UU.transparencyMode || 1 === UU.transparencyMode)
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L49` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/297.js#L516) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/297.js#L49)

```diff
-   40662: (UU, oU, yU) => {
+   40783: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L51` → after: `L518-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/297.js#L518-L522) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/297.js#L51)

```diff
-       b: () => RU
+       e: () => nU,
+       g: () => NU,
+       k: () => AU,
+       l: () => dU,
+       m: () => xU
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L53-L171` → after: `L524-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L524-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/297.js#L524-L557) · [Before (L53-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/297.js#L53-L171)

```diff
-     var qU = yU(39975);
-     class RU {
-       constructor(UU, oU, yU, RU) {
-         this.normal = new qU.q(UU, oU, yU), this.d = RU
-       }
-       LVU() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let UU = this.normal.getHashCode();
- ... (103 more removed lines; see GitHub link above)
+     var tU = FU(40769);
+     const aU = 1 / 16,
+       gU = 1 / 64,
+       pU = 2048;
+     tU.j;
+ 
+     function nU(UU, uU, FU) {
+       return Math.min(Math.abs(UU[0] * uU), Math.abs(UU[5] * FU)) / 2
+     }
+ 
+     function NU(UU, uU) {
+       return aU + gU * UU * UU / uU
+     }
+ 
+     function dU(UU, uU, FU, aU, gU) {
+       const pU = tU.m;
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L174-L257` → after: `L560-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L560-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/297.js#L560-L604) · [Before (L174-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/297.js#L174-L257)

```diff
-       }
-     }
-   },
-   40832: (UU, oU, yU) => {
-     function qU() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
-         const oU = 16 * Math.random() | 0;
-         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
-       }))
-     }
-     yU.d(oU, {
-       c: () => qU
-     })
-   },
-   41680: (UU, oU, yU) => {
-     yU.d(oU, {
- ... (68 more removed lines; see GitHub link above)
+         return UU
+       })(),
+       WU = [];
+ 
+     function KU(UU, uU) {
+       const FU = tU.i[uU];
+       return UU[FU + 1] - UU[FU]
+     }
+ 
+     function xU(UU, uU, FU) {
+       let aU = 0;
+       for (let pU = 0; pU < tU.j; pU++) KU(UU, pU) > 0 && (aU |= 1 << pU);
+       if (0 === (uU &= aU)) return 0;
+       if (uU === aU) return FU[0] = 0, FU[1] = UU[tU.e], 1;
+       let gU = null,
+         nU = 1 / 0;
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [297, 298];
+ export const ids = [298, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4-L11` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L4-L7) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L4-L11)

```diff
-   66768: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       RegisterShaderMaterial: () => qU.e,
-       ShaderMaterial: () => qU.x,
-       ShaderMaterialCreateFromSnippetAsync: () => qU.i,
-       ShaderMaterialParse: () => qU.u,
-       ShaderMaterialParseFromFileAsync: () => qU.m,
-       ShaderMaterialParseFromSnippetAsync: () => qU.q
+   44019: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU,
+       e: () => WU
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L13-L14` → after: `L9-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L9-L96) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L13-L14)

```diff
-     var qU = yU(43849);
-     (0, qU.e)()
+     var tU = FU(43768),
+       aU = FU(43775),
+       gU = FU(40401),
+       pU = FU(40516),
+       nU = FU(44027),
+       NU = FU(43979),
+       dU = FU(40440);
+     let AU = (() => {
+         var UU;
+         let uU, FU, NU = nU.c,
+           dU = [],
+           AU = [],
+           oU = [],
+           WU = [];
+         return UU = class extends NU {
+           constructor(UU, uU, FU, aU) {
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L16` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L98) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L16)

```diff
-   40653: (UU, oU, yU) => {
+   41077: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L18` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L100) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L18)

```diff
-       d: () => RU
+       b: () => aU
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L20` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L102) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L20)

```diff
-     var qU = yU(40662);
+     var tU = FU(41083);
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L61` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L143) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L61)

```diff
-   40662: (UU, oU, yU) => {
+   41083: (UU, uU, FU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L65` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L147) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L65)

```diff
-     var qU = yU(39975);
+     var tU = FU(40401);
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L68` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L150) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L68)

```diff
-         this.normal = new qU.q(UU, oU, yU), this.d = RU
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L70` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L152) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L70)

```diff
-       LVU() {
+       opU() {
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L117` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L199) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L117)

```diff
-         return PU = 0 !== hU ? 1 / hU : 0, this.normal.x = ZU * PU, this.normal.y = nU * PU, this.normal.z = TU * PU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
+         return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L120` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L202) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L120)

```diff
-         return qU.q.Dot(this.normal, UU) <= oU
+         return tU.p.Dot(this.normal, UU) <= uU
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L123` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L205) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L123)

```diff
-         return qU.q.Dot(UU, this.normal) + this.d
+         return tU.p.Dot(UU, this.normal) + this.d
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L137` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L219) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L137)

```diff
-         return yU.normal.Av(oU), yU.normal.normalize(), yU.d = -UU.dot(yU.normal), yU
+         return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L141` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L223) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L141)

```diff
-         return qU.q.Dot(yU, oU) + RU
+         return tU.p.Dot(FU, uU) + aU
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L146` → after: `L228-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L228-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L228-L247) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L146)

```diff
-   41678: (UU, oU, yU) => {
+   41436: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU
+     });
+     class tU {
+       constructor(UU, uU, FU, tU) {
+         this.x = UU, this.y = uU, this.width = FU, this.height = tU
+       }
+       toGlobal(UU, uU) {
+         return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
+       }
+       toGlobalToRef(UU, uU, FU) {
+         return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
+       }
+       clone() {
+         return new tU(this.x, this.y, this.width, this.height)
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L150` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L251) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L150)

```diff
-     var qU = yU(41680);
+     var tU = FU(42047);
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L183` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L284) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L183)

```diff
-             qU.d.Warn(MU.message)
+             tU.c.Warn(NU.message)
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L189` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L290) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L189)

```diff
-   40832: (UU, oU, yU) => {
+   41232: (UU, uU, FU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L193` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L294) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L193)

```diff
-         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L197` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L298) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L197)

```diff
-       c: () => qU
+       d: () => tU
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L200` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L301) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L200)

```diff
-   41680: (UU, oU, yU) => {
+   42047: (UU, uU, FU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L202` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L303) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L202)

```diff
-       d: () => qU
+       c: () => tU
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L238` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/298.js#L339) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/298.js#L238)

```diff
-         const MU = `<div style='color:${VU.color}'>${DU}</div><br>`;
+         const NU = `<div style='color:${pU.color}'>${gU}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   41451: (UU, oU, yU) => {
+   41077: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L16331` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L6-L8) · [Before (L6-L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L6-L16331)

```diff
-       d: () => VU,
-       e: () => kU,
-       f: () => MU,
-       i: () => nU,
-       j: () => TU,
-       n: () => ZU
-     });
-     const qU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       RU = [0, 1, 2, 0, 2, 3],
-       DU = [4, 5];
- 
-     function VU(UU, oU, yU, qU, RU) {
-       for (let VU = 0; VU < 6; VU++) DU.includes(VU) === RU && hU(UU, oU, yU, qU, VU)
-     }
- 
-     function kU(UU, oU, yU, qU) {
- ... (16310 more removed lines; see GitHub link above)
+       b: () => aU
+     });
+     var tU = FU(41083);
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16333-L16359` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L10) · [Before (L16333-L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16333-L16359)

```diff
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dw;
-         this.style = UU, this.particles = null, this.points = new Float32Array(800), this.budget = Rw, this.lastMs = 0
-       }
-       static blade() {
-         return new Mw(Vw)
-       }
-       iC(UU, oU) {
-         const yU = Math.min(oU.arcStruck, oU.arcPoints.length);
-         this.draw(UU, [oU.arcFrom, ...oU.arcPoints], oU.arcPoints.slice(0, yU))
-       }
-       onBlade(UU, oU) {
-         const [yU, qU, RU] = oU.bladeCentre, [DU, VU] = oU.bladeFacing, kU = yU - 1.5 * DU, MU = RU - 1.5 * VU, ZU = Math.atan2(VU, DU), nU = [];
-         for (let TU = 0; TU <= 8; TU++) {
-           const UU = ZU - kw / 2 + kw * TU / 8;
-           nU.push([kU + 2.5 * Math.cos(UU), qU, MU + 2.5 * Math.sin(UU)])
- ... (11 more removed lines; see GitHub link above)
+       static GetPlanes(UU) {
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16361-L16501` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L12-L13) · [Before (L16361-L16501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16361-L16501)

```diff
-         let DU = 0,
-           VU = oU[0];
-         for (const wU of oU.slice(1)) {
-           const UU = Math.min(48, Math.round(Math.hypot(wU[0] - VU[0], wU[1] - VU[1], wU[2] - VU[2]) * this.style.perBlock));
-           RU.push([VU, wU, UU]), DU += UU, VU = wU
-         }
-         const kU = yU.length;
-         DU += 10 * kU;
-         const MU = DU > this.budget ? this.budget / DU : 1;
-         if (0 === DU || MU * DU < 1) return;
-         const ZU = oU[0],
-           [nU, TU, hU] = ZU,
-           PU = this.points;
-         let pU = 0;
-         const mU = (UU, oU, yU, qU) => {
-           const RU = 4 * pU;
- ... (125 more removed lines; see GitHub link above)
+         for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
+         return aU.GetPlanesToRef(UU, uU), uU
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16503-L16505` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L15-L17) · [Before (L16503-L16505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16503-L16505)

```diff
-       dispose() {
-         for (const UU of this.flames.values()) UU.particles.dispose();
-         this.flames.clear(), this.lit.clear()
+       static GetNearPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16507-L16516` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L19-L21) · [Before (L16507-L16516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16507-L16516)

```diff
-       selfThrusting(UU, oU) {
-         var yU;
-         const qU = UU.getLocalPlayerMovement();
-         return !!qU && (null !== (RU = {
-           option: null !== (yU = UU.getClientOption(oU, "jumpHoldThrust")) && void 0 !== yU ? yU : null,
-           jumping: qU.jumpHeld,
-           onGround: qU.onGround,
-           alive: UU.isAlive(oU)
-         }).option && RU.option.maxUpSpeed >= 0 && RU.jumping && !RU.onGround && RU.alive);
-         var RU
+       static GetFarPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16518-L16530` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L23-L25) · [Before (L16518-L16530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16518-L16530)

```diff
-       draw(UU, oU, yU) {
-         var qU, RU;
-         const DU = this.pos;
-         if (!UU.readDrawnPosition(yU, DU)) return;
-         const VU = UU.readDrawnPosition(oU, this.camera) ? this.camera : DU;
-         if (!((DU[0] - VU[0]) ** 2 + (DU[1] - VU[1]) ** 2 + (DU[2] - VU[2]) ** 2 < 1600) || !UU.particlesEnabled()) {
-           const UU = this.flames.get(yU);
-           return void(UU && this.setEmitting(UU, !1))
-         }
-         const kU = null !== (qU = this.flames.get(yU)) && void 0 !== qU ? qU : this.create(UU, yU, DU),
-           MU = null !== (RU = UU.getDrawnHeading(yU)) && void 0 !== RU ? RU : 0,
-           ZU = this.at;
-         ZU[0] = DU[0] - .35 * Math.sin(MU), ZU[1] = DU[1] + 1.05, ZU[2] = DU[2] - .35 * Math.cos(MU), kU.particles.moveTo(ZU), this.setEmitting(kU, !0)
+       static GetLeftPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16532-L16533` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L27-L29) · [Before (L16532-L16533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16532-L16533)

```diff
-       setEmitting(UU, oU) {
-         UU.emitting !== oU && (UU.emitting = oU, oU || (UU.offAt = performance.now()), UU.particles.setEmitRate(oU ? 60 : 0))
+       static GetRightPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16535-L16544` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L31-L33) · [Before (L16535-L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16535-L16544)

```diff
-       create(UU, oU, yU) {
-         const qU = {
-           particles: UU.createParticles(mw, {
-             pos: yU,
-             half: pw
-           }),
-           emitting: !1,
-           offAt: performance.now()
-         };
-         return this.flames.set(oU, qU), qU
+       static GetTopPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16546-L16569` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L35-L37) · [Before (L16546-L16569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16546-L16569)

```diff
-     }
- 
-     function ww(UU) {
-       return "Reactor Frame" === Ey("reactor", UU)
-     }
- 
-     function Kw(UU) {
-       return Qy("reactor", UU) && !ww(UU) && (UU.startsWith("Reactor Glass") || UU.startsWith("Reactor Port"))
-     }
-     const Fw = "baf2Goal";
-     class ew {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [FR.m.subscribe("setDirectionArrow", (UU => {
-           let {
-             id: oU,
-             position: yU
- ... (8 more removed lines; see GitHub link above)
+       static GetBottomPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16571-L16572` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L39-L40) · [Before (L16571-L16572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16571-L16572)

```diff
-       dispose() {
-         for (const UU of this.subs) FR.m.unsubscribe(UU)
+       static GetPlanesToRef(UU, uU) {
+         aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16574-L16596` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L42-L45) · [Before (L16574-L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16574-L16596)

```diff
-       sideOf(UU, oU, yU, qU) {
-         const RU = this.goal;
-         if (!RU) return 0;
-         yU - this.checkedAt > 1e3 && (this.checkedAt = yU, this.open = function(UU, oU) {
-           const [yU, qU, RU] = UU.map(Math.floor);
-           if (!Kw(oU(yU, qU, RU))) return null;
-           for (const [DU, VU] of [
-               [1, 0],
-               [0, 1]
-             ]) {
-             const UU = oU(yU + DU, qU, RU + VU),
-               kU = oU(yU - DU, qU, RU - VU);
-             if (ww(kU) && Kw(UU)) return [DU, 0, VU];
-             if (ww(UU) && Kw(kU)) return [0 - DU, 0, 0 - VU]
-           }
-           return null
- ... (7 more removed lines; see GitHub link above)
+       static IsPointInFrustum(UU, uU) {
+         for (let FU = 0; FU < 6; FU++)
+           if (uU[FU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16600-L16733` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L55-L56) · [Before (L16600-L16733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16600-L16733)

```diff
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mF = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((UU => {
-           for (const oU of UU) oU.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(oU.target, oU.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.Np || this.clear()
-         }, window.addEventListener("resize", this.mF)
-       }
-       onAfterRender(UU, oU) {
-         var yU;
-         this.api = UU, this.project = null !== (yU = null === oU || void 0 === oU ? void 0 : oU.projectWorldPosToScreenPos) && void 0 !== yU ? yU : null, this.queued || this.Np || (this.queued = !0, queueMicrotask(this.run))
-       }
-       dispose() {
- ... (118 more removed lines; see GitHub link above)
+       constructor(UU, uU, FU, aU) {
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16735-L16745` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L58-L59) · [Before (L16735-L16745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16735-L16745)

```diff
-       runLabelAside(UU, oU) {
-         var yU;
-         let qU = null;
-         for (let VU = 0; VU < UU.children.length; VU++) UU.children[VU].classList.contains("DirectionArrowLabel") && (qU = UU.children[VU]);
-         if (!qU) return 0;
-         const RU = UU.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(UU) : null,
-           DU = (RU && this.api ? this.side.sideOf(this.api, {
-             x: RU.x / this.innerWidth * 100,
-             y: RU.y / this.innerHeight * 100
-           }, oU, this.project) : 0) * this.halfWidthOf(qU);
-         return DU !== (null !== (yU = this.sideLabels.get(qU)) && void 0 !== yU ? yU : 0) && (qU.style.transform = 0 === DU ? "" : `translateX(-50%) translateX(${DU}px)`, 0 === DU ? this.sideLabels.delete(qU) : this.sideLabels.set(qU, DU)), DU
+       opU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16747-L16791` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L61-L62) · [Before (L16747-L16791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16747-L16791)

```diff
-       extentOf(UU) {
-         let oU = this.em,
-           yU = !1;
-         for (let qU = 0; qU < UU.children.length; qU++) {
-           const RU = UU.children[qU],
-             DU = RU.classList.contains("DirectionArrowLabel");
-           yU ||= DU, (DU || RU.classList.contains("DirectionArrowDistance")) && (oU = Math.max(oU, this.halfWidthOf(RU)))
-         }
-         return {
-           halfWidth: oU,
-           labelled: yU
-         }
-       }
-       halfWidthOf(UU) {
-         let oU = this.halfWidths.get(UU);
-         return void 0 === oU && (oU = UU.offsetWidth / 2, this.halfWidths.set(UU, oU), this.sizes.observe(UU), this.labels.add(UU)), oU
- ... (29 more removed lines; see GitHub link above)
+       clone() {
+         return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16793-L16795` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L64-L65) · [Before (L16793-L16795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16793-L16795)

```diff
-       open(UU, oU, yU) {
-         const qU = rw(oU, UU);
-         null !== qU && this.OP(UU, qU, yU)
+       getClassName() {
+         return "Plane"
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16797-L16805` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L67-L69) · [Before (L16797-L16805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16797-L16805)

```diff
-       follow(UU, oU) {
-         if (kU())
-           for (const [yU, {
-               item: qU,
-               had: RU
-             }] of this.picks) {
-             const DU = rw(UU, yU);
-             DU !== qU && (null !== DU && oU(qU) > RU ? this.OP(yU, DU, oU) : this.picks.delete(yU))
-           } else this.picks.clear()
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16807-L16819` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L71-L72) · [Before (L16807-L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16807-L16819)

```diff
-       clear() {
-         this.picks.clear()
-       }
-       OP(UU, oU, yU) {
-         this.picks.set(UU, {
-           item: oU,
-           had: yU(oU)
-         }), this.select(UU, oU)
-       }
-     }(eR.r);
- 
-     function Ow(UU) {
-       return oU => {
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16821-L16893` → after: `L74-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L74-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L74-L141) · [Before (L16821-L16893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16821-L16893)

```diff
-         for (const qU of UU.getInventoryItems())(null === qU || void 0 === qU ? void 0 : qU.name) === oU && (yU += null === qU.amount ? 1 : Math.max(qU.amount, 0));
-         return yU
-       }
-     }
- 
-     function Jw(UU, oU, yU, qU) {
-       UU.getClientOption(oU, "canCraft") && "inventory" !== VR.e.get("openInGameMenuName") && (aw.open(yU, qU.get(), Ow(UU)), FR.m.MT("toggleMenu", `inventory|${yU}`))
-     }
-     let Gw = null,
-       Yw = !1;
- 
-     function Qw(UU) {
-       const oU = (0, VD.b)();
-       UU === Gw && oU === Yw || (Gw = UU, Yw = oU, (0, eR.v)(function(UU, oU) {
-         const yU = new Map;
-         for (let qU = UU + 1; qU <= RU.length; qU++) {
- ... (57 more removed lines; see GitHub link above)
+         return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
+       }
+       transform(UU) {
+         const uU = aU._TmpMatrix;
+         UU.invertToRef(uU);
+         const FU = uU.m,
+           tU = this.normal.x,
+           gU = this.normal.y,
+           pU = this.normal.z,
+           nU = this.d,
+           NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
+           dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
+           AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
+           oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
+         return new aU(NU, dU, AU, oU)
+       }
+ ... (52 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L16895-L17004` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L143-L150) · [Before (L16895-L17004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L16895-L17004)

```diff
-       constructor(UU) {
-         this.show = UU, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
-       }
-       onMining(UU, oU, yU) {
-         var qU;
-         if (!oU) return this.started = null, void this.gatedThisHold.clear();
-         if (!UU) return void(this.started = null);
-         const RU = `${UU.x},${UU.y},${UU.z},${UU.AZ}`;
-         if (RU === this.started) return;
-         this.started = RU;
-         const DU = Jq(UU.y) ? HC(UU.block, UU.AZ, UU.level) : null;
-         if (null === DU || this.gatedThisHold.has(RU)) return;
-         this.gatedThisHold.add(RU);
-         const VU = UU.block.split("|")[0];
-         yU - (null !== (qU = this.hintedAt.get(VU)) && void 0 !== qU ? qU : -1 / 0) < 5e3 || (this.hintedAt.set(VU, yU), this.show({
-           baf2ToastText: bC(DU, UU.block),
- ... (94 more removed lines; see GitHub link above)
+       static DeepCopy(UU, uU, FU, gU) {
+         let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const nU = function(UU) {
+           const uU = [];
+           do {
+             const FU = Object.getOwnPropertyNames(UU);
+             for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L17006-L17270` → after: `L152-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L152-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L152-L169) · [Before (L17006-L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L17006-L17270)

```diff
-         }(CU, UU)), eU),
-         SU = new tp(tU, eU),
-         dU = new Np,
-         uU = (UU, oU) => {
-           let [yU, qU, RU] = UU;
-           dU.answered(oU) || aU.show({
-             baf2ToastText: [(0, BU.te)({
-               translationKey: "buildAFactory2Game:rxSizeNotTaken",
-               params: {
-                 w: yU,
-                 h: qU,
-                 d: RU
-               }
-             }, BU.O.whiteUiText)],
-             baf2ToastMs: 4e3,
-             baf2ToastStyle: "baf2ToastWarn"
- ... (249 more removed lines; see GitHub link above)
+         }(UU);
+         for (const dU of nU) {
+           if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
+           if (dU.endsWith("Observable")) continue;
+           if (FU && -1 !== FU.indexOf(dU)) continue;
+           const nU = UU[dU],
+             AU = typeof nU;
+           if ("function" !== AU) try {
+             if ("object" === AU)
+               if (nU instanceof Uint8Array) uU[dU] = Uint8Array.from(nU);
+               else if (nU instanceof Array) {
+               if (uU[dU] = [], nU.length > 0)
+                 if ("object" == typeof nU[0])
+                   for (let UU = 0; UU < nU.length; UU++) {
+                     const FU = aU(nU[UU], uU, pU); - 1 === uU[dU].indexOf(FU) && uU[dU].push(FU)
+                   } else uU[dU] = nU.slice(0)
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L17272` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L171) · [Before (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L17272)

```diff
-             console.error("Error drawing BAF2 jet flames", ZU)
+             tU.c.Warn(NU.message)
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L17604-L17620` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L177) · [Before (L17604-L17620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L17604-L17620)

```diff
-   41421: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       d: () => kU,
-       f: () => VU
-     });
-     var qU = yU(928);
-     const RU = "(max-height: 420px), (max-width: 650px)";
- 
-     function DU() {
-       return (0, qU.c)(RU)
-     }
- 
-     function VU(UU) {
-       return (0, qU.h)(RU, UU)
-     }
- ... (1 more removed lines; see GitHub link above)
+   41232: (UU, uU, FU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L17622` → after: `L179-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L179-L182) · [Before (L17622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L17622)

```diff
-       return (0, qU.e)(RU)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L17630-L17648` → after: `L192-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L192-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/299.js#L192-L243) · [Before (L17630-L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/299.js#L17630-L17648)

```diff
-     const qU = new WeakMap;
- 
-     function RU(UU) {
-       let oU = qU.get(UU);
-       return oU || (oU = {
-         hidden: UU.hidden,
-         x: NaN,
-         y: NaN
-       }, qU.set(UU, oU)), oU
-     }
- 
-     function DU(UU, oU) {
-       const yU = RU(UU);
-       yU.hidden !== oU && (yU.hidden = oU, UU.hidden = oU)
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     class tU {
+       static _CheckLimit(UU, uU) {
+         let FU = tU._LogLimitOutputs[UU];
+         return FU ? FU.current++ : (FU = {
+           limit: uU,
+           current: 1
+         }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const FU = tU._LogLimitOutputs[UU];
+         if (!FU || !tU.MessageLimitReached) return;
+         const aU = this._Levels[uU];
+         FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/300.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/300.js#L2)

```diff
- export const ids = [300];
+ export const ids = [299, 300];
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   55765: (UU, oU, yU) => {
+   67281: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L145` → after: `L6-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/300.js#L6-L183) · [Before (L6-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/300.js#L6-L145)

```diff
-       PostMatchWinners: () => pU
-     });
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(36501),
-       kU = yU(55768),
-       MU = yU(55772),
-       ZU = yU(2385),
-       nU = yU(39561),
-       TU = yU(39568),
-       hU = yU(1548);
- 
-     function PU(UU) {
-       return VU.f.openMobLineup(UU)
-     }
- ... (124 more removed lines; see GitHub link above)
+       RegisterShaderMaterial: () => tU.e,
+       ShaderMaterial: () => tU.q,
+       ShaderMaterialCreateFromSnippetAsync: () => tU.g,
+       ShaderMaterialParse: () => tU.n,
+       ShaderMaterialParseFromFileAsync: () => tU.h,
+       ShaderMaterialParseFromSnippetAsync: () => tU.l
+     });
+     var tU = FU(44256);
+     (0, tU.e)()
+   },
+   41077: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
+     });
+     var tU = FU(41083);
+     class aU {
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L150-L171` → after: `L188-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L188-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/300.js#L188-L269) · [Before (L150-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/300.js#L150-L171)

```diff
-     const kU = VU([0, 0, 0], [0, 0, 0], .07),
-       MU = (0, RU.d)((0, qU.h)(kU), "mobIdle"),
-       ZU = VU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       nU = VU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       TU = (0, RU.d)((0, qU.h)(ZU), "gunReady"),
-       hU = (0, RU.d)((0, qU.h)(nU), "gunAimed")
-   },
-   41635: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU,
-       h: () => DU
-     });
-     const qU = new WeakMap;
- 
-     function RU(UU, oU) {
-       return qU.set(UU, oU), UU
- ... (6 more removed lines; see GitHub link above)
+   },
+   41232: (UU, uU, FU) => {
+     function tU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+       }))
+     }
+     FU.d(uU, {
+       d: () => tU
+     })
+   },
+   42047: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+ ... (66 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (370 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   56053: (UU, oU, yU) => {
+   41856: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L6)

```diff
-       d: () => DU
+       d: () => NU,
+       e: () => pU,
+       g: () => nU,
+       j: () => dU,
+       m: () => oU,
+       p: () => WU,
+       t: () => AU
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L48` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L14-L19) · [Before (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L8-L48)

```diff
-     var qU = yU(43497),
-       RU = yU(56061);
-     class DU {
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = yU, this.AZU = [], this._maxBlockCapacity = oU || 64, this._selectionContent = new qU.d(1024), this._creationFunc = UU
-       }
-       update(UU, oU, yU) {
-         RU.c._CreateBlocks(UU, oU, yU, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       vVU(UU) {
-         for (let oU = 0; oU < this.blocks.length; oU++) {
-           this.blocks[oU].addEntry(UU)
-         }
-       }
-       B3(UU) {
- ... (25 more removed lines; see GitHub link above)
+     const tU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       aU = [0, 1, 2, 0, 2, 3],
+       gU = [4, 5];
+ 
+     function pU(UU, uU, FU, tU, aU) {
+       for (let pU = 0; pU < 6; pU++) gU.includes(pU) === aU && KU(UU, uU, FU, tU, pU)
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L50-L54` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L21-L23) · [Before (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L50-L54)

```diff
-     DU.CreationFuncForMeshes = (UU, oU) => {
-       const yU = UU.n_();
-       !UU.isBlocked && yU.boundingBox.intersectsMinMax(oU.rZU, oU.sZU) && oU.entries.push(UU)
-     }, DU.CreationFuncForSubMeshes = (UU, oU) => {
-       UU.n_().boundingBox.intersectsMinMax(oU.rZU, oU.sZU) && oU.entries.push(UU)
+ 
+     function nU(UU, uU, FU, tU) {
+       for (let aU = 0; aU < 6; aU++) KU(UU, uU, FU, tU, aU)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L56-L104` → after: `L25-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L25-L34) · [Before (L56-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L56-L104)

```diff
-   },
-   56061: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => DU
-     });
-     var qU = yU(39975),
-       RU = yU(43682);
-     class DU {
-       constructor(UU, oU, yU, qU, RU, DU) {
-         this.entries = [], this.HZU = new Array, this._capacity = yU, this._depth = qU, this._maxDepth = RU, this._creationFunc = DU, this._minPoint = UU, this._maxPoint = oU, this.HZU.push(UU.clone()), this.HZU.push(oU.clone()), this.HZU.push(UU.clone()), this.HZU[2].x = oU.x, t … [truncated]
-       }
-       get capacity() {
-         return this._capacity
-       }
-       get rZU() {
-         return this._minPoint
- ... (33 more removed lines; see GitHub link above)
+ 
+     function NU(UU, uU, FU, tU, aU) {
+       for (let gU = 0; gU < 3; gU++) {
+         const [pU, NU] = [(gU + 1) % 3, (gU + 2) % 3];
+         for (const dU of [-1, 1])
+           for (const AU of [-1, 1]) {
+             const oU = [FU[0], FU[1], FU[2]];
+             oU[pU] += dU * tU[pU] / 2, oU[NU] += AU * tU[NU] / 2;
+             const WU = [aU, aU, aU];
+             WU[gU] = tU[gU] + aU, nU(UU, uU, oU, WU)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L109-L113` → after: `L37-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L37-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L37-L52) · [Before (L109-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L109-L113)

```diff
-       intersects(UU, oU, yU, qU) {
-         if (RU.e.IntersectsSphere(this._minPoint, this._maxPoint, UU, oU)) {
-           if (this.blocks) {
-             for (let RU = 0; RU < this.blocks.length; RU++) {
-               this.blocks[RU].intersects(UU, oU, yU, qU)
+     }
+ 
+     function dU(UU, uU, FU, gU, pU) {
+       for (let nU = 0; nU < 6; nU++)
+         for (const NU of [0, 1]) {
+           const [dU, AU, oU] = [NU + 2, NU + 1, (NU + 3) % 4], WU = UU.length / 3;
+           for (const [uU, aU] of [
+               [NU, AU],
+               [dU, AU],
+               [dU, oU],
+               [NU, oU]
+             ])
+             for (let NU = 0; NU < 3; NU++) {
+               const dU = tU[3 * (4 * nU + uU) + NU],
+                 AU = tU[3 * (4 * nU + aU) + NU];
+               UU.push((dU + (AU - dU) * pU) * gU / 2 + FU[NU])
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L115-L117` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L54) · [Before (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L115-L117)

```diff
-             return
-           }
-           qU ? yU.concat(this.entries) : yU.concatWithNoDuplicate(this.entries)
+           for (const UU of aU) uU.push(WU + UU)
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L147-L167` → after: `L57-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L57-L69) · [Before (L147-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L147-L167)

```diff
-   },
-   56066: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => nU
-     });
-     var qU = yU(43476),
-       RU = yU(39975),
-       DU = yU(43809),
-       VU = yU(56001),
-       kU = yU(43553),
-       MU = yU(39996),
-       ZU = yU(56053);
-     class nU {
-       constructor(UU) {
-         this.name = kU.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new VU.x(RU.q.Zero(), new RU.q(1, 1, 1)), (UU = UU || MU.c.LastCreatedScene) && (this.kC = UU, this.kC.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.kC.getActiveSubMeshCandidat … [truncated]
-       }
- ... (5 more removed lines; see GitHub link above)
+ 
+     function AU(UU, uU, FU) {
+       const tU = [uU[0] - UU[0], uU[1] - UU[1], uU[2] - UU[2]],
+         aU = [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2],
+         gU = [];
+       for (let pU = 0; pU < 3; pU++) {
+         const nU = (pU + 1) % 3,
+           NU = (pU + 2) % 3;
+         for (const dU of [UU[nU], uU[nU]])
+           for (const AU of [UU[NU], uU[NU]]) {
+             const UU = [0, 0, 0],
+               uU = [FU, FU, FU];
+             UU[pU] = aU[pU], uU[pU] = tU[pU] + FU, UU[nU] = dU, UU[NU] = AU, gU.push([UU, uU])
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L177-L198` → after: `L72-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L72-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L72-L100) · [Before (L177-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L177-L198)

```diff
-       getActiveSubMeshCandidates(UU) {
-         if (UU._submeshesOctree && UU.useOctreeForRenderingSelection) {
-           return UU._submeshesOctree.select(this.kC.frustumPlanes)
-         }
-         return this.kC._getDefaultSubMeshCandidates(UU)
-       }
-       getIntersectingSubMeshCandidates(UU, oU) {
-         if (UU._submeshesOctree && UU.useOctreeForPicking) {
-           VU.x.TransformToRef(oU, UU.getWorldMatrix(), this._tempRay);
-           return UU._submeshesOctree.intersectsRay(this._tempRay)
-         }
-         return this.kC._getDefaultSubMeshCandidates(UU)
-       }
-       getCollidingSubMeshCandidates(UU, oU) {
-         if (UU._submeshesOctree && UU.useOctreeForCollisions) {
-           const yU = oU._velocityWorldLength + Math.max(oU._radius.x, oU._radius.y, oU._radius.z);
- ... (6 more removed lines; see GitHub link above)
+       return gU
+     }
+ 
+     function oU(UU, uU, FU) {
+       const tU = uU[0][0],
+         aU = [],
+         gU = [];
+       for (const [pU, NU] of uU) nU(aU, gU, [pU[0] - tU[0], pU[1] - tU[1], pU[2] - tU[2]], NU);
+       return UU.createGameMesh({
+         positions: aU,
+         indices: gU
+       }, FU, tU)
+     }
+ 
+     function WU(UU, uU, FU, tU) {
+       const aU = [],
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L224-L235` → after: `L103-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L103-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L103-L105) · [Before (L224-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L224-L235)

```diff
-   56001: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => QU,
-       f: () => mU,
-       j: () => pU,
-       l: () => PU,
-       m: () => GU,
-       n: () => JU,
-       r: () => rU,
-       s: () => OU,
-       t: () => aU,
-       x: () => TU
+   41797: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => Rb
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L237-L243` → after: `L107-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L107-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L107-L574) · [Before (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L237-L243)

```diff
-     var qU = yU(39979),
-       RU = yU(39975),
-       DU = yU(39985),
-       VU = yU(43671),
-       kU = yU(43518),
-       MU = yU(39996),
-       ZU = yU(43567);
+     var tU = FU(55);
+     const aU = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (452 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L245` → after: `L576-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L576-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L576-L580) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L245)

```diff
-       internalPickerForMesh: void 0
+       11: "uraniumLine",
+       12: "centrifuge",
+       13: "reactorOnline",
+       14: "cryoCoolant",
+       15: "moreLasers"
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L247-L315` → after: `L582-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L582-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/301.js#L582-L606) · [Before (L247-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/301.js#L247-L315)

```diff
-     class TU {
-       constructor(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qU.b;
-         this.origin = UU, this.direction = oU, this.length = yU, this.epsilon = RU
-       }
-       clone() {
-         return new TU(this.origin.clone(), this.direction.clone(), this.length)
-       }
-       intersectsBoxMinMax(UU, oU) {
-         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const qU = TU._TmpVector3[0].KqU(UU.x - yU, UU.y - yU, UU.z - yU),
-           RU = TU._TmpVector3[1].KqU(oU.x + yU, oU.y + yU, oU.z + yU);
-         let DU, VU, kU, MU, ZU = 0,
-           nU = Number.MAX_VALUE;
-         if (Math.abs(this.direction.x) < 1e-7) {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function AU() {
+       return pU ? aU.length : gU
+     }
+ 
+     function oU(UU) {
+       var uU, FU;
+       return null !== (uU = null === (FU = aU[UU - 1]) || void 0 === FU ? void 0 : FU.reactorTier) && void 0 !== uU ? uU : 0
+     }
+ 
+     function WU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU(UU) > 0;
+       return FU && !pU ? "hidden" : UU <= uU ? "open" : FU ? uU < 5 ? "hidden" : uU < gU ? "teaser" : "locked" : "locked"
+     }
+ 
+     function KU(UU, uU) {
+ ... (9 more added lines; see GitHub link above)
```
