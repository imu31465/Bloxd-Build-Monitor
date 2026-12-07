# Changed — Bundle Modifications Report (Part 017 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `17 / 84` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (119 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L111` → after: `L910-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L910-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L910-L1175) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L111)

```diff
-         cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
+         return Vb._x = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8], Vb._y = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9], Vb._z = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10], Vb._isDirty = !0, Vb
+       }
+       static CatmullRom(bb, Lb, Qb, Yb, Vb) {
+         const Hb = Vb * Vb,
+           Sb = Vb * Hb,
+           rb = .5 * (2 * Lb._x + (-bb._x + Qb._x) * Vb + (2 * bb._x - 5 * Lb._x + 4 * Qb._x - Yb._x) * Hb + (-bb._x + 3 * Lb._x - 3 * Qb._x + Yb._x) * Sb),
+           fb = .5 * (2 * Lb._y + (-bb._y + Qb._y) * Vb + (2 * bb._y - 5 * Lb._y + 4 * Qb._y - Yb._y) * Hb + (-bb._y + 3 * Lb._y - 3 * Qb._y + Yb._y) * Sb),
+           mb = .5 * (2 * Lb._z + (-bb._z + Qb._z) * Vb + (2 * bb._z - 5 * Lb._z + 4 * Qb._z - Yb._z) * Hb + (-bb._z + 3 * Lb._z - 3 * Qb._z + Yb._z) * Sb);
+         return new wb(rb, fb, mb)
+       }
+       static Clamp(bb, Lb, Qb) {
+         const Yb = new wb;
+         return wb.ClampToRef(bb, Lb, Qb, Yb), Yb
+       }
+       static ClampToRef(bb, Lb, Qb, Yb) {
+         let Vb = bb._x;
+ ... (250 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L113` → after: `L1177-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1177-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1177-L1403) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L113)

```diff
-       static GetFarPlaneToRef(FF, cF) {
+       EAb(bb) {
+         return this.x -= bb.x, this.y -= bb.y, this.z -= bb.z, this.w -= bb.w, this
+       }
+       subtract(bb) {
+         return new Xb(this._x - bb.x, this._y - bb.y, this._z - bb.z, this._w - bb.w)
+       }
+       subtractToRef(bb, Lb) {
+         return Lb.x = this._x - bb.x, Lb.y = this._y - bb.y, Lb.z = this._z - bb.z, Lb.w = this._w - bb.w, Lb
+       }
+       subtractFromFloats(bb, Lb, Qb, Yb) {
+         return new Xb(this._x - bb, this._y - Lb, this._z - Qb, this._w - Yb)
+       }
+       subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
+         return Vb.x = this._x - bb, Vb.y = this._y - Lb, Vb.z = this._z - Qb, Vb.w = this._w - Yb, Vb
+       }
+       dT() {
+ ... (211 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L115` → after: `L1405-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1405-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1405-L1418) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L115)

```diff
-         cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
+         return Hb.x = bb * Sb[0] + Lb * Sb[4] + Qb * Sb[8], Hb.y = bb * Sb[1] + Lb * Sb[5] + Qb * Sb[9], Hb.z = bb * Sb[2] + Lb * Sb[6] + Qb * Sb[10], Hb.w = Yb, Hb
+       }
+       static FromVector3(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new Xb(bb._x, bb._y, bb._z, Lb)
+       }
+       static Dot(bb, Lb) {
+         return bb.x * Lb.x + bb.y * Lb.y + bb.z * Lb.z + bb.w * Lb.w
+       }
+     }
+     Xb._V8PerformanceHack = new Xb(.5, .5, .5, .5), Xb._ZeroReadOnly = Xb.Zero();
+     class Gb {
+       get x() {
+         return this._x
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L117-L119` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1420-L1421) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
+       set x(bb) {
+         this._x = bb, this._isDirty = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L121-L123` → after: `L1423-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1423-L1424) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L121-L123)

```diff
-       static GetRightPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] - IF[0], cF.normal.y = IF[7] - IF[4], cF.normal.z = IF[11] - IF[8], cF.d = IF[15] - IF[12], cF.normalize()
+       get y() {
+         return this._y
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L125-L127` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1426-L1427) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L125-L127)

```diff
-       static GetTopPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] - IF[1], cF.normal.y = IF[7] - IF[5], cF.normal.z = IF[11] - IF[9], cF.d = IF[15] - IF[13], cF.normalize()
+       set y(bb) {
+         this._y = bb, this._isDirty = !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L129-L131` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1429-L1430) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L129-L131)

```diff
-       static GetBottomPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
+       get z() {
+         return this._z
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L133-L134` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1432-L1433) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L133-L134)

```diff
-       static GetPlanesToRef(FF, cF) {
-         sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
+       set z(bb) {
+         this._z = bb, this._isDirty = !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L136-L139` → after: `L1435-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1435-L1436) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L136-L139)

```diff
-       static IsPointInFrustum(FF, cF) {
-         for (let IF = 0; IF < 6; IF++)
-           if (cF[IF].dotCoordinate(FF) < 0) return !1;
-         return !0
+       get w() {
+         return this._w
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L141-L150` → after: `L1438-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1438-L1439) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L141-L150)

```diff
-     }
-   },
-   40762: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF
-     });
-     var KF = IF(40071);
-     class sF {
-       constructor(FF, cF, IF, sF) {
-         this.normal = new KF.o(FF, cF, IF), this.d = sF
+       set w(bb) {
+         this._w = bb, this._isDirty = !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L152-L153` → after: `L1441-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1441-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1441-L1446) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L152-L153)

```diff
-       fuF() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L155-L156` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1448-L1449) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L155-L156)

```diff
-       clone() {
-         return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L159` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1452) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L159)

```diff
-         return "Plane"
+         return "Quaternion"
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L162-L163` → after: `L1455-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1455-L1456) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L162-L163)

```diff
-         let FF = this.normal.getHashCode();
-         return FF = 397 * FF ^ this.d, FF
+         let bb = Ab(this._x);
+         return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb = 397 * bb ^ Ab(this._w), bb
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L165-L168` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1458-L1459) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L165-L168)

```diff
-       normalize() {
-         const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let cF = 0;
-         return 0 !== FF && (cF = 1 / FF), this.normal.x *= cF, this.normal.y *= cF, this.normal.z *= cF, this.d *= cF, this
+       hrb() {
+         return [this._x, this._y, this._z, this._w]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L170-L182` → after: `L1461-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1461-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1461-L1463) · [Before (L170-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L170-L182)

```diff
-       transform(FF) {
-         const cF = sF._TmpMatrix;
-         FF.invertToRef(cF);
-         const IF = cF.m,
-           KF = this.normal.x,
-           AF = this.normal.y,
-           uF = this.normal.z,
-           iF = this.d,
-           bF = KF * IF[0] + AF * IF[1] + uF * IF[2] + iF * IF[3],
-           oF = KF * IF[4] + AF * IF[5] + uF * IF[6] + iF * IF[7],
-           rF = KF * IF[8] + AF * IF[9] + uF * IF[10] + iF * IF[11],
-           GF = KF * IF[12] + AF * IF[13] + uF * IF[14] + iF * IF[15];
-         return new sF(bF, oF, rF, GF)
+       toArray(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, bb[Lb + 3] = this._w, this
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L184-L185` → after: `L1465-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1465-L1467) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L184-L185)

```diff
-       dotCoordinate(FF) {
-         return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
+       HF(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return Gb.FromArrayToRef(bb, Lb, this)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L187-L199` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1469-L1470) · [Before (L187-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L187-L199)

```diff
-       copyFromPoints(FF, cF, IF) {
-         const KF = cF.x - FF.x,
-           sF = cF.y - FF.y,
-           AF = cF.z - FF.z,
-           uF = IF.x - FF.x,
-           iF = IF.y - FF.y,
-           bF = IF.z - FF.z,
-           oF = sF * bF - AF * iF,
-           rF = AF * uF - KF * bF,
-           GF = KF * iF - sF * uF,
-           kF = Math.sqrt(oF * oF + rF * rF + GF * GF);
-         let QF;
-         return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
+       equals(bb) {
+         return bb && this._x === bb._x && this._y === bb._y && this._z === bb._z && this._w === bb._w
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L201-L202` → after: `L1472-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1472-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1472-L1474) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L201-L202)

```diff
-       isFrontFacingTo(FF, cF) {
-         return KF.o.Dot(this.normal, FF) <= cF
+       equalsWithEpsilon(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
+         return bb && (0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L204-L205` → after: `L1476-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1476-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1476-L1478) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L204-L205)

```diff
-       signedDistanceTo(FF) {
-         return KF.o.Dot(FF, this.normal) + this.d
+       isApprox(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
+         return bb && ((0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb) || (0, rb.WithinEpsilon)(this._x, -bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, - … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L207-L208` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1480-L1481) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L207-L208)

```diff
-       static FromArray(FF) {
-         return new sF(FF[0], FF[1], FF[2], FF[3])
+       clone() {
+         return new Gb(this._x, this._y, this._z, this._w)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L210-L212` → after: `L1483-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1483-L1484) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L210-L212)

```diff
-       static FromPoints(FF, cF, IF) {
-         const KF = new sF(0, 0, 0, 0);
-         return KF.copyFromPoints(FF, cF, IF), KF
+       qD(bb) {
+         return this._x = bb._x, this._y = bb._y, this._z = bb._z, this._w = bb._w, this._isDirty = !0, this
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L214-L216` → after: `L1486-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1486-L1487) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L214-L216)

```diff
-       static FromPositionAndNormal(FF, cF) {
-         const IF = new sF(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(FF, cF, IF)
+       vYb(bb, Lb, Qb, Yb) {
+         return this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb, this._isDirty = !0, this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L218-L219` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1489-L1490) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(FF, cF, IF) {
-         return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
+       set(bb, Lb, Qb, Yb) {
+         return this.vYb(bb, Lb, Qb, Yb)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L221-L223` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1492-L1493) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(FF, cF, IF) {
-         const sF = -(cF.x * FF.x + cF.y * FF.y + cF.z * FF.z);
-         return KF.o.Dot(IF, cF) + sF
+       sYb(bb) {
+         return this.vYb(bb, bb, bb, bb)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L225-L234` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1495-L1496) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L225-L234)

```diff
-     }
-     sF._TmpMatrix = KF.e.Identity()
-   },
-   41073: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => KF
-     });
-     class KF {
-       constructor(FF, cF, IF, KF) {
-         this.x = FF, this.y = cF, this.width = IF, this.height = KF
+       add(bb) {
+         return new Gb(this._x + bb._x, this._y + bb._y, this._z + bb._z, this._w + bb._w)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L236-L237` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1498-L1499) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L236-L237)

```diff
-       toGlobal(FF, cF) {
-         return new KF(this.x * FF, this.y * cF, this.width * FF, this.height * cF)
+       addInPlace(bb) {
+         return this._x += bb._x, this._y += bb._y, this._z += bb._z, this._w += bb._w, this._isDirty = !0, this
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L239-L240` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1501-L1502) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L239-L240)

```diff
-       toGlobalToRef(FF, cF, IF) {
-         return IF.x = this.x * FF, IF.y = this.y * cF, IF.width = this.width * FF, IF.height = this.height * cF, this
+       addToRef(bb, Lb) {
+         return Lb._x = this._x + bb._x, Lb._y = this._y + bb._y, Lb._z = this._z + bb._z, Lb._w = this._w + bb._w, Lb._isDirty = !0, Lb
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L242-L243` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1504-L1505) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L242-L243)

```diff
-       clone() {
-         return new KF(this.x, this.y, this.width, this.height)
+       addInPlaceFromFloats(bb, Lb, Qb, Yb) {
+         return this._x += bb, this._y += Lb, this._z += Qb, this._w += Yb, this._isDirty = !0, this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L245-L286` → after: `L1507-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1507-L1508) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L245-L286)

```diff
-     }
-   },
-   41713: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => AF
-     });
-     var KF = IF(41720);
-     const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
-       ...FF
-     } : null : FF.clone(cF) : null;
-     class AF {
-       static DeepCopy(FF, cF, IF, AF) {
-         let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const iF = function(FF) {
-           const cF = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       subtractToRef(bb, Lb) {
+         return Lb._x = this._x - bb._x, Lb._y = this._y - bb._y, Lb._z = this._z - bb._z, Lb._w = this._w - bb._w, Lb._isDirty = !0, Lb
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L288-L355` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1510-L1511) · [Before (L288-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L288-L355)

```diff
-     }
-   },
-   40896: (FF, cF, IF) => {
-     function KF() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
-         const cF = 16 * Math.random() | 0;
-         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
-       }))
-     }
-     IF.d(cF, {
-       c: () => KF
-     })
-   },
-   41720: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF
- ... (52 more removed lines; see GitHub link above)
+       subtractFromFloats(bb, Lb, Qb, Yb) {
+         return this.subtractFromFloatsToRef(bb, Lb, Qb, Yb, new Gb)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L357-L393` → after: `L1513-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1513-L1514) · [Before (L357-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L357-L393)

```diff
-     }
-     KF.NoneLogLevel = 0, KF.MessageLogLevel = 1, KF.WarningLogLevel = 2, KF.ErrorLogLevel = 4, KF.AllLogLevel = 7, KF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", KF._LogCache = "", KF._LogLimitOutputs = {}, KF._Levels =  … [truncated]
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
-     }], KF.errorsCount = 0, KF.Log = KF._LogEnabled.bind(KF, KF.MessageLogLevel), KF.Warn = KF._LogEnabled.bind(KF, KF.WarningLogLevel), KF.Error = KF._LogEnabled.bind(KF, KF.ErrorLogLevel)
-   },
-   67020: (FF, cF, IF) => {
- ... (21 more removed lines; see GitHub link above)
+       subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
+         return Vb._x = this._x - bb, Vb._y = this._y - Lb, Vb._z = this._z - Qb, Vb._w = this._w - Yb, Vb._isDirty = !0, Vb
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L395-L396` → after: `L1516-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1516-L1517) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L395-L396)

```diff
-       _gatherImports(FF, cF) {
-         FF ? (this._webGPUReady = !0, cF.push(Promise.all([IF.e(727).then((() => IF(67291))), IF.e(728).then((() => IF(67296)))]))) : cF.push(Promise.all([IF.e(729).then((() => IF(67298))), IF.e(730).then((() => IF(67301)))]))
+       subtract(bb) {
+         return new Gb(this._x - bb._x, this._y - bb._y, this._z - bb._z, this._w - bb._w)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L398-L412` → after: `L1519-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1519-L1520) · [Before (L398-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L398-L412)

```diff
-       constructor(FF) {
-         const cF = {
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: FF,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || bF.e.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           vertexShader: rF.VertexUrl,
-           fragmentShader: rF.FragmentUrl,
-           uniforms: rF.Uniforms
-         };
-         super({
-           ...cF,
-           defines: rF._GetDefines(cF.engine)
-         }), this.texelSize = new oF.n(0, 0)
+       EAb(bb) {
+         return this._x -= bb._x, this._y -= bb._y, this._z -= bb._z, this._w -= bb._w, this._isDirty = !0, this
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L414-L416` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1522-L1523) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L414-L416)

```diff
-       bind() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(FF), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       scale(bb) {
+         return new Gb(this._x * bb, this._y * bb, this._z * bb, this._w * bb)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L418-L422` → after: `L1525-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1525-L1526) · [Before (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L418-L422)

```diff
-     }
-     rF.VertexUrl = "fxaa", rF.FragmentUrl = "fxaa", rF.Uniforms = ["texelSize"];
-     class GF extends AF.c {
-       getClassName() {
-         return "FxaaPostProcess"
+       scaleToRef(bb, Lb) {
+         return Lb._x = this._x * bb, Lb._y = this._y * bb, Lb._z = this._z * bb, Lb._w = this._w * bb, Lb._isDirty = !0, Lb
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L424-L445` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1528-L1529) · [Before (L424-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L424-L445)

```diff
-       constructor(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           sF = arguments.length > 3 ? arguments[3] : void 0,
-           AF = arguments.length > 4 ? arguments[4] : void 0,
-           uF = arguments.length > 5 ? arguments[5] : void 0,
-           iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const bF = {
-           uniforms: rF.Uniforms,
-           size: "number" === typeof cF ? cF : void 0,
-           camera: IF,
-           samplingMode: sF || KF.e.BILINEAR_SAMPLINGMODE,
-           engine: AF,
-           reusable: uF,
-           textureType: iF,
-           ...cF
-         };
- ... (6 more removed lines; see GitHub link above)
+       scaleInPlace(bb) {
+         return this._x *= bb, this._y *= bb, this._z *= bb, this._w *= bb, this._isDirty = !0, this
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L447-L448` → after: `L1531-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1531-L1532) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L447-L448)

```diff
-       static _Parse(FF, cF, IF, KF) {
-         return uF.b.Parse((() => new GF(FF.name, FF.options, cF, FF.renderTargetSamplingMode, IF.gY(), FF.reusable)), FF, IF, KF)
+       scaleAndAddToRef(bb, Lb) {
+         return Lb._x += this._x * bb, Lb._y += this._y * bb, Lb._z += this._z * bb, Lb._w += this._w * bb, Lb._isDirty = !0, Lb
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L450-L459` → after: `L1534-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1534-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1534-L1536) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L450-L459)

```diff
-     }
-     var kF = IF(41720),
-       QF = IF(43558),
-       YF = IF(56655),
-       zF = IF(56637),
-       BF = IF(43358);
-     const JF = 0;
-     class SF {
-       constructor(FF, cF, IF) {
-         this.name = FF, this._parentTask = cF, this._context = IF, this.disabled = !1
+       multiply(bb) {
+         const Lb = new Gb(0, 0, 0, 1);
+         return this.multiplyToRef(bb, Lb), Lb
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L461-L462` → after: `L1538-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1538-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1538-L1543) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L461-L462)

```diff
-       setInitializeFunc(FF) {
-         this._initFunc = FF
+       multiplyToRef(bb, Lb) {
+         const Qb = this._x * bb._w + this._y * bb._z - this._z * bb._y + this._w * bb._x,
+           Yb = -this._x * bb._z + this._y * bb._w + this._z * bb._x + this._w * bb._y,
+           Vb = this._x * bb._y - this._y * bb._x + this._z * bb._w + this._w * bb._z,
+           Hb = -this._x * bb._x - this._y * bb._y - this._z * bb._z + this._w * bb._w;
+         return Lb.vYb(Qb, Yb, Vb, Hb), Lb
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L464-L465` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1545-L1546) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L464-L465)

```diff
-       setExecuteFunc(FF) {
-         this._executeFunc = FF
+       multiplyInPlace(bb) {
+         return this.multiplyToRef(bb, this)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L467-L468` → after: `L1548-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1548-L1549) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       multiplyByFloats(bb, Lb, Qb, Yb) {
+         return this._x *= bb, this._y *= Lb, this._z *= Qb, this._w *= Yb, this._isDirty = !0, this
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L470-L471` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1551-L1552) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       divide(bb) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L473-L474` → after: `L1554-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1554-L1555) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       divideToRef(bb, Lb) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L476-L480` → after: `L1557-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1557-L1558) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class VF extends SF {
-       static IsObjectListPass(FF) {
-         return void 0 !== FF.setObjectList
+       divideInPlace(bb) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L482-L483` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1560-L1561) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       minimizeInPlace() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L485-L486` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1563-L1564) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L485-L486)

```diff
-       setObjectList(FF) {
-         this._objectList = FF
+       minimizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L488-L489` → after: `L1566-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1566-L1567) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L488-L489)

```diff
-       constructor(FF, cF, IF, KF) {
-         super(FF, cF, IF), this._engine = KF
+       maximizeInPlace() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L491-L493` → after: `L1569-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1569-L1570) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L491-L493)

```diff
-       _isValid() {
-         const FF = super._isValid();
-         return FF || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       maximizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L495-L498` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1572-L1573) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L495-L498)

```diff
-     }
-     class tF extends SF {
-       static IsRenderPass(FF) {
-         return void 0 !== FF.setRenderTarget
+       dT() {
+         return this.negateToRef(new Gb)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L500-L501` → after: `L1575-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1575-L1576) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       negateInPlace() {
+         return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L503-L504` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1578-L1579) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       negateToRef(bb) {
+         return bb._x = -this._x, bb._y = -this._y, bb._z = -this._z, bb._w = -this._w, bb._isDirty = !0, bb
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L506-L507` → after: `L1581-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1581-L1582) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       wFb(bb, Lb, Qb, Yb) {
+         return this._x === bb && this._y === Lb && this._z === Qb && this._w === Yb
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L509-L510` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1584-L1585) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L509-L510)

```diff
-       constructor(FF, cF, IF, KF) {
-         super(FF, cF, IF), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = KF
+       floorToRef(bb) {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L512-L513` → after: `L1587-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1587-L1588) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L512-L513)

```diff
-       setRenderTarget(FF) {
-         this._renderTarget = FF
+       floor() {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L515-L516` → after: `L1590-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1590-L1591) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L515-L516)

```diff
-       setRenderTargetDepth(FF) {
-         this._renderTargetDepth = FF
+       fractToRef(bb) {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L518-L522` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1593-L1594) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L518-L522)

```diff
-       addDependencies(FF) {
-         if (void 0 !== FF)
-           if (Array.isArray(FF))
-             for (const cF of FF) this._dependencies.add(cF);
-           else this._dependencies.add(FF)
+       fract() {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L524-L531` → after: `L1596-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1596-L1597) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L524-L531)

```diff
-       collectDependencies(FF) {
-         const cF = this._dependencies.keys();
-         for (let IF = cF.next(); !0 !== IF.done; IF = cF.next()) FF.add(IF.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const IF of this._renderTarget) void 0 !== IF && FF.add(IF);
-           else FF.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && FF.add(this._renderTargetDepth)
+       conjugateToRef(bb) {
+         return bb.vYb(-this._x, -this._y, -this._z, this._w), bb
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L533-L536` → after: `L1599-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1599-L1600) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(FF) {
-         const cF = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (cF)
-           for (const IF of FF) cF.setLayerAndFaceIndex(IF.targetIndex, IF.layerIndex, IF.faceIndex)
+       conjugateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L538-L539` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1602-L1603) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       conjugate() {
+         return new Gb(-this._x, -this._y, -this._z, this._w)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L541-L542` → after: `L1605-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1605-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1605-L1608) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       invert() {
+         const bb = this.conjugate(),
+           Lb = this.lengthSquared();
+         return 0 == Lb || 1 == Lb || bb.scaleInPlace(1 / Lb), bb
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L544-L546` → after: `L1610-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1610-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1610-L1613) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L544-L546)

```diff
-       _isValid() {
-         const FF = super._isValid();
-         return FF || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       invertInPlace() {
+         this.conjugateInPlace();
+         const bb = this.lengthSquared();
+         return 0 == bb || 1 == bb || this.scaleInPlace(1 / bb), this
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L548-L549` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1615-L1616) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L551-L555` → after: `L1618-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1618-L1619) · [Before (L551-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L551-L555)

```diff
-     }
-     var RF = IF(40097);
-     class pF {
-       get name() {
-         return this._name
+       length() {
+         return Math.sqrt(this.lengthSquared())
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L557-L558` → after: `L1621-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1621-L1622) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L557-L558)

```diff
-       set name(FF) {
-         this._name = FF
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L560-L561` → after: `L1624-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1624-L1625) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       normalizeFromLength(bb) {
+         return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L563-L564` → after: `L1627-L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1627-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1627-L1629) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L563-L564)

```diff
-       set disabled(FF) {
-         this._disabled = FF
+       normalizeToNew() {
+         const bb = new Gb(0, 0, 0, 1);
+         return this.normalizeToRef(bb), bb
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L566-L567` → after: `L1631-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1631-L1633) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       normalizeToRef(bb) {
+         const Lb = this.length();
+         return 0 === Lb || 1 === Lb ? bb.vYb(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Lb, bb)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L569-L570` → after: `L1635-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1635-L1637) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       toEulerAngles() {
+         const bb = wb.Zero();
+         return this.toEulerAnglesToRef(bb), bb
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L572-L573` → after: `L1639-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1639-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1639-L1669) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L572-L573)

```diff
-       getClassName() {
-         return "FrameGraphTask"
+       toEulerAnglesToRef(bb) {
+         const Lb = this._z,
+           Qb = this._x,
+           Yb = this._y,
+           Vb = this._w,
+           Hb = Yb * Lb - Qb * Vb,
+           Sb = .4999999;
+         if (Hb < -Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = Math.PI / 2, bb._z = 0, bb._isDirty = !0;
+         else if (Hb > Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = -Math.PI / 2, bb._z = 0, bb._isDirty = !0;
+         else {
+           const Sb = Vb * Vb,
+             rb = Lb * Lb,
+             fb = Qb * Qb,
+             mb = Yb * Yb;
+           bb._z = Math.atan2(2 * (Qb * Yb + Lb * Vb), -rb - fb + mb + Sb), bb._x = Math.asin(-2 * Hb), bb._y = Math.atan2(2 * (Lb * Qb + Yb * Vb), rb - fb - mb + Sb), bb._isDirty = !0
+         }
+ ... (15 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L575-L576` → after: `L1671-L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1671-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1671-L1672) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L575-L576)

```diff
-       initAsync() {
-         return Promise.resolve()
+       toRotationMatrix(bb) {
+         return Tb.FromQuaternionToRef(this, bb), bb
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L578-L579` → after: `L1674-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1674-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1674-L1675) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L578-L579)

```diff
-       isReady() {
-         return !0
+       fromRotationMatrix(bb) {
+         return Gb.FromRotationMatrixToRef(bb, this), this
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L581-L582` → after: `L1677-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1677-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1677-L1678) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L581-L582)

```diff
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
+       dot(bb) {
+         return this._x * bb._x + this._y * bb._y + this._z * bb._z + this._w * bb._w
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L584-L631` → after: `L1680-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1680-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1680-L1684) · [Before (L584-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L584-L631)

```diff
-       constructor(FF, cF) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new RF.c, this.onBeforeTaskExecute = new RF.c, this.onAfterTaskExecute = new RF.c, this.name = FF, this._frameGraph = cF, this._reset()
-       }
-       _reset() {
-         for (const FF of this._passes) FF._dispose();
-         for (const FF of this._passesDisabled) FF._dispose();
-         this._passes.length = 0, this._passesDisabled.length = 0
-       }
-       _addPass(FF, cF) {
-         cF ? this._passesDisabled.push(FF) : this._passes.push(FF)
-       }
-       _checkTask() {
-         let FF, cF = null,
-           IF = null;
-         for (const iF of this._passes) {
-           const KF = iF._isValid();
- ... (32 more removed lines; see GitHub link above)
+       toAxisAngle() {
+         const bb = wb.Zero();
+         return {
+           axis: bb,
+           angle: this.toAxisAngleToRef(bb)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L634-L640` → after: `L1687-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1687-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1687-L1836) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L634-L640)

```diff
-       _execute() {
-         const FF = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const cF of FF) cF._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
+       toAxisAngleToRef(bb) {
+         let Lb;
+         const Qb = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
+           Yb = this._w;
+         return Qb > 0 ? (Lb = 2 * Math.atan2(Qb, Yb), bb.set(this._x / Qb, this._y / Qb, this._z / Qb)) : (Lb = 0, bb.set(1, 0, 0)), Lb
+       }
+       static FromRotationMatrix(bb) {
+         const Lb = new Gb;
+         return Gb.FromRotationMatrixToRef(bb, Lb), Lb
+       }
+       static FromRotationMatrixToRef(bb, Lb) {
+         const Qb = bb.m,
+           Yb = Qb[0],
+           Vb = Qb[4],
+           Hb = Qb[8],
+           Sb = Qb[1],
+ ... (134 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L642-L650` → after: `L1838-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L1838-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L1838-L1932) · [Before (L642-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L642-L650)

```diff
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const FF of this._passes) FF._initialize();
-           for (const FF of this._passesDisabled) FF._initialize()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
+         return Yb._x = Hb * bb._x + Vb * Lb._x, Yb._y = Hb * bb._y + Vb * Lb._y, Yb._z = Hb * bb._z + Vb * Lb._z, Yb._w = Hb * bb._w + Vb * Lb._w, Yb._isDirty = !0, Yb
+       }
+       static Hermite(bb, Lb, Qb, Yb, Vb) {
+         const Hb = Vb * Vb,
+           Sb = Vb * Hb,
+           rb = 2 * Sb - 3 * Hb + 1,
+           fb = -2 * Sb + 3 * Hb,
+           mb = Sb - 2 * Hb + Vb,
+           Ab = Sb - Hb,
+           Fb = bb._x * rb + Qb._x * fb + Lb._x * mb + Yb._x * Ab,
+           wb = bb._y * rb + Qb._y * fb + Lb._y * mb + Yb._y * Ab,
+           Xb = bb._z * rb + Qb._z * fb + Lb._z * mb + Yb._z * Ab,
+           Tb = bb._w * rb + Qb._w * fb + Lb._w * mb + Yb._w * Ab;
+         return new Gb(Fb, wb, Xb, Tb)
+       }
+       static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
+ ... (79 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L653-L657` → after: `L2198-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2198-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2198-L2201) · [Before (L653-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L653-L657)

```diff
-       _checkSameRenderTarget(FF, cF) {
-         if (null === FF || null === cF) return FF === cF;
-         if (FF.length !== cF.length) return !1;
-         for (let IF = 0; IF < FF.length; IF++)
-           if (FF[IF] !== cF[IF]) return !1;
+       wFb() {
+         const bb = this._m;
+         for (let Lb = 0; Lb < 16; Lb++)
+           if (bb[Lb] != (Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb])) return !1;
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L660-L663` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2204-L2205) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L660-L663)

```diff
-     }
-     class fF extends pF {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       floor() {
+         return this.floorToRef(new Tb)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L665-L666` → after: `L2207-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2207-L2211) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L665-L666)

```diff
-       set alphaMode(FF) {
-         this.postProcess.alphaMode = FF
+       floorToRef(bb) {
+         const Lb = this._m,
+           Qb = bb._m;
+         for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Math.floor(Lb[Yb]);
+         return bb.markAsUpdated(), bb
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L668-L669` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2213-L2214) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       fract() {
+         return this.fractToRef(new Tb)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L671-L672` → after: `L2216-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2216-L2220) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L671-L672)

```diff
-       constructor(FF, cF, IF) {
-         super(FF, cF), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = IF, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       fractToRef(bb) {
+         const Lb = this._m,
+           Qb = bb._m;
+         for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Lb[Yb] - Math.floor(Lb[Yb]);
+         return bb.markAsUpdated(), bb
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L674-L675` → after: `L2222-L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2222-L2224) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       clone() {
+         const bb = new Tb;
+         return bb.qD(this), bb
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L678` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2227) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L678)

```diff
-         return "FrameGraphPostProcessTask"
+         return "Matrix"
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L680-L688` → after: `L2229-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2229-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2229-L2252) · [Before (L680-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L680-L688)

```diff
-       record() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           cF = arguments.length > 1 ? arguments[1] : void 0,
-           IF = arguments.length > 2 ? arguments[2] : void 0;
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const KF = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (KF && (KF.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, KF), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const FF = this._frameGraph.textureManager.getTextureAbsoluteDimensions(KF);
-           this._sourceWidth = FF.width, this._sourceHeight = FF.height
+       getHashCode() {
+         let bb = Ab(this._m[0]);
+         for (let Lb = 1; Lb < 16; Lb++) bb = 397 * bb ^ Ab(this._m[Lb]);
+         return bb
+       }
+       decomposeToTransformNode(bb) {
+         return bb.rotationQuaternion = bb.rotationQuaternion || new Gb, this.decompose(bb.gF, bb.rotationQuaternion, bb.position)
+       }
+       decompose(bb, Lb, Qb, Yb) {
+         let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         if (this._isIdentity) return Qb && Qb.sYb(0), bb && bb.sYb(1), Lb && Lb.vYb(0, 0, 0, 1), !0;
+         const Hb = this._m;
+         if (Qb && Qb.vYb(Hb[12], Hb[13], Hb[14]), (bb = bb || kb.jG[0]).x = Math.sqrt(Hb[0] * Hb[0] + Hb[1] * Hb[1] + Hb[2] * Hb[2]), bb.y = Math.sqrt(Hb[4] * Hb[4] + Hb[5] * Hb[5] + Hb[6] * Hb[6]), bb.z = Math.sqrt(Hb[8] * Hb[8] + Hb[9] * Hb[9] + Hb[10] * Hb[10]), Yb) {
+           const Lb = (Vb ? Yb.absoluteScaling.x : Yb.gF.x) < 0 ? -1 : 1,
+             Qb = (Vb ? Yb.absoluteScaling.y : Yb.gF.y) < 0 ? -1 : 1,
+             Hb = (Vb ? Yb.absoluteScaling.z : Yb.gF.z) < 0 ? -1 : 1;
+ ... (8 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L690-L701` → after: `L2254-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2254-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2254-L2264) · [Before (L690-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L690-L701)

```diff
-         const sF = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = sF.size.width, this._outputHeight = sF.size.height;
-         const AF = this._frameGraph.addRenderPass(this.name);
-         if (AF.depthReadOnly = this.depthReadOnly, AF.stencilReadOnly = this.stencilReadOnly, AF.addDependencies(this.sourceTexture), AF.setRenderTarget(this.outputTexture), AF.setRenderTargetDepth(this.depthAttachmentTexture), AF.setExecuteFunc((FF => {
-             FF.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && FF.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), cF?.(FF), this.viewport && FF.setViewport(this.viewport), FF.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && FF.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), IF?.(FF), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), FF.restoreDefaultFramebuffer(), FF.popDebugGroup()
-           })), !FF) {
-           const FF = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           FF.depthReadOnly = this.depthReadOnly, FF.stencilReadOnly = this.stencilReadOnly, FF.addDependencies(this.sourceTexture), FF.setRenderTarget(this.outputTexture), FF.setRenderTargetDepth(this.depthAttachmentTexture), FF.setExecuteFunc((FF => {
-             void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && FF.setViewport(this.viewport), FF.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
-           }))
+         return !0
+       }
+       getRow(bb) {
+         if (bb < 0 || bb > 3) return null;
+         const Lb = 4 * bb;
+         return new Xb(this._m[Lb + 0], this._m[Lb + 1], this._m[Lb + 2], this._m[Lb + 3])
+       }
+       getRowToRef(bb, Lb) {
+         if (bb >= 0 && bb <= 3) {
+           const Qb = 4 * bb;
+           Lb.x = this._m[Qb + 0], Lb.y = this._m[Qb + 1], Lb.z = this._m[Qb + 2], Lb.w = this._m[Qb + 3]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L705-L706` → after: `L2268-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2268-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2268-L2269) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       setRow(bb, Lb) {
+         return this.setRowFromFloats(bb, Lb.x, Lb.y, Lb.z, Lb.w)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L708-L711` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2271-L2273) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L708-L711)

```diff
-     }
-     class MF extends fF {
-       constructor(FF, cF, IF) {
-         super(FF, cF, IF || new rF(FF, cF.engine))
+       transpose() {
+         const bb = new Tb;
+         return Tb.TransposeToRef(this, bb), bb
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L713-L714` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2275-L2276) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       transposeToRef(bb) {
+         return Tb.TransposeToRef(this, bb), bb
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L716-L721` → after: `L2278-L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2278-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2278-L2281) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L716-L721)

```diff
-       record() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           cF = arguments.length > 1 ? arguments[1] : void 0,
-           IF = arguments.length > 2 ? arguments[2] : void 0;
-         const KF = super.record(FF, cF, IF);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, KF
+       setRowFromFloats(bb, Lb, Qb, Yb, Vb) {
+         if (bb < 0 || bb > 3) return this;
+         const Hb = 4 * bb;
+         return this._m[Hb + 0] = Lb, this._m[Hb + 1] = Qb, this._m[Hb + 2] = Yb, this._m[Hb + 3] = Vb, this.markAsUpdated(), this
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L723-L727` → after: `L2283-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2283-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2283-L2285) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L723-L727)

```diff
-     }
-     var eF = IF(56650);
-     class DF extends fF {
-       constructor(FF, cF, IF) {
-         super(FF, cF, IF || new eF.e(FF, cF.engine))
+       scale(bb) {
+         const Lb = new Tb;
+         return this.scaleToRef(bb, Lb), Lb
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L729-L730` → after: `L2287-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2287-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2287-L2289) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L729-L730)

```diff
-       getClassName() {
-         return "FrameGraphPassTask"
+       scaleToRef(bb, Lb) {
+         for (let Qb = 0; Qb < 16; Qb++) Lb._m[Qb] = this._m[Qb] * bb;
+         return Lb.markAsUpdated(), Lb
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L732-L744` → after: `L2291-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2291-L2293) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L732-L744)

```diff
-     }
-     var LF = IF(43549),
-       CF = IF(43623),
-       xF = IF(43589),
-       aF = IF(43708),
-       qF = IF(40184);
-     class PF {
-       getRenderCamera(FF) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let cF;
-           return cF = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, FF && cF && cF.isRigCamera ? cF.rigParent : cF
-         }
+       scaleAndAddToRef(bb, Lb) {
+         for (let Qb = 0; Qb < 16; Qb++) Lb._m[Qb] += this._m[Qb] * bb;
+         return Lb.markAsUpdated(), Lb
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L746-L747` → after: `L2295-L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2295-L2298) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L746-L747)

```diff
-       setRenderCamera(FF) {
-         this._renderCamera = FF
+       scaleInPlace(bb) {
+         const Lb = this._m;
+         for (let Qb = 0; Qb < 16; Qb++) Lb[Qb] *= bb;
+         return this.markAsUpdated(), this
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L749-L750` → after: `L2300-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2300-L2304) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L749-L750)

```diff
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new aF.e("shared gizmo light", new oF.o(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = qF.d.Gray()), this._sharedGizmoLight
+       toNormalMatrix(bb) {
+         const Lb = kb.Matrix[0];
+         this.invertToRef(Lb), Lb.transposeToRef(bb);
+         const Qb = bb._m;
+         return Tb.FromValuesToRef(Qb[0], Qb[1], Qb[2], 0, Qb[4], Qb[5], Qb[6], 0, Qb[8], Qb[9], Qb[10], 0, 0, 0, 0, 1, bb), bb
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L752-L753` → after: `L2306-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2306-L2308) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L752-L753)

```diff
-       static get DefaultUtilityLayer() {
-         return null == PF._DefaultUtilityLayer ? PF._CreateDefaultUtilityLayerFromScene(bF.e.LastCreatedScene) : PF._DefaultUtilityLayer
+       getRotationMatrix() {
+         const bb = new Tb;
+         return this.getRotationMatrixToRef(bb), bb
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L755-L758` → after: `L2310-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2310-L2317) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L755-L758)

```diff
-       static _CreateDefaultUtilityLayerFromScene(FF) {
-         return PF._DefaultUtilityLayer = new PF(FF), PF._DefaultUtilityLayer.originalScene.Iw.addOnce((() => {
-           PF._DefaultUtilityLayer = null
-         })), PF._DefaultUtilityLayer
+       getRotationMatrixToRef(bb) {
+         const Lb = kb.jG[0];
+         if (!this.decompose(Lb)) return Tb.IdentityToRef(bb), bb;
+         const Qb = this._m,
+           Yb = 1 / Lb._x,
+           Vb = 1 / Lb._y,
+           Hb = 1 / Lb._z;
+         return Tb.FromValuesToRef(Qb[0] * Yb, Qb[1] * Yb, Qb[2] * Yb, 0, Qb[4] * Vb, Qb[5] * Vb, Qb[6] * Vb, 0, Qb[8] * Hb, Qb[9] * Hb, Qb[10] * Hb, 0, 0, 0, 0, 1, bb), bb
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L760-L761` → after: `L2319-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2319-L2321) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L760-L761)

```diff
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == PF._DefaultKeepDepthUtilityLayer ? PF._CreateDefaultKeepUtilityLayerFromScene(bF.e.LastCreatedScene) : PF._DefaultKeepDepthUtilityLayer
+       toggleModelMatrixHandInPlace() {
+         const bb = this._m;
+         return bb[2] *= -1, bb[6] *= -1, bb[8] *= -1, bb[9] *= -1, bb[14] *= -1, this.markAsUpdated(), this
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L763-L766` → after: `L2323-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2323-L2325) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L763-L766)

```diff
-       static _CreateDefaultKeepUtilityLayerFromScene(FF) {
-         return PF._DefaultKeepDepthUtilityLayer = new PF(FF), PF._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, PF._DefaultKeepDepthUtilityLayer.originalScene.Iw.addOnce((() => {
-           PF._DefaultKeepDepthUtilityLayer = null
-         })), PF._DefaultKeepDepthUtilityLayer
+       toggleProjectionMatrixHandInPlace() {
+         const bb = this._m;
+         return bb[8] *= -1, bb[9] *= -1, bb[10] *= -1, bb[11] *= -1, this.markAsUpdated(), this
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L768-L812` → after: `L2327-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2327-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2327-L2443) · [Before (L768-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L768-L812)

```diff
-       constructor(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.originalScene = FF, this.handleEvents = cF, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.process … [truncated]
-           virtual: !0,
-           useFloatingOrigin: FF.floatingOriginMode
-         }), this.utilityLayerScene.useRightHandedSystem = FF.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), cF && (this._originalPointerObserver = FF.onPrePoi … [truncated]
-           if (!this.utilityLayerScene.activeCamera) return;
-           if (!this.pickingEnabled) return;
-           if (!this.processAllEvents && cF.type !== CF.d.POINTERMOVE && cF.type !== CF.d.POINTERUP && cF.type !== CF.d.POINTERDOWN && cF.type !== CF.d.POINTERDOUBLETAP) return;
-           this.utilityLayerScene.pointerX = FF.pointerX, this.utilityLayerScene.pointerY = FF.pointerY;
-           const IF = cF.event;
-           if (FF.isPointerCaptured(IF.pointerId)) return void(this._pointerCaptures[IF.pointerId] = !1);
-           const KF = IF => {
-               let KF;
-               if (cF.nearInteractionPickingInfo) KF = cF.nearInteractionPickingInfo.pickedMesh.vN() == IF ? cF.nearInteractionPickingInfo : new xF.e;
- ... (29 more removed lines; see GitHub link above)
+       _convertProjectionToHalfZRangeInPlace() {
+         return this.multiplyToRef(ab, this), this
+       }
+       static FromArray(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Qb = new Tb;
+         return Tb.FromArrayToRef(bb, Lb, Qb), Qb
+       }
+       static FromArrayToRef(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < 16; Yb++) Qb._m[Yb] = bb[Yb + Lb];
+         return Qb.markAsUpdated(), Qb
+       }
+       static FromFloat32ArrayToRefScaled(bb, Lb, Qb, Yb) {
+         return Yb._m[0] = bb[0 + Lb] * Qb, Yb._m[1] = bb[1 + Lb] * Qb, Yb._m[2] = bb[2 + Lb] * Qb, Yb._m[3] = bb[3 + Lb] * Qb, Yb._m[4] = bb[4 + Lb] * Qb, Yb._m[5] = bb[5 + Lb] * Qb, Yb._m[6] = bb[6 + Lb] * Qb, Yb._m[7] = bb[7 + Lb] * Qb, Yb._m[8] = bb[8 + Lb] * Qb, Yb._m[9] = bb … [truncated]
+       }
+       static get IdentityReadOnly() {
+ ... (101 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L815-L816` → after: `L2671-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2671-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2671-L2674) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.Iw.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       static GetAsMatrix2x2(bb) {
+         const Lb = bb.m,
+           Qb = [Lb[0], Lb[1], Lb[4], Lb[5]];
+         return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L818-L819` → after: `L2676-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2676-L2679) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       static GetAsMatrix3x3(bb) {
+         const Lb = bb.m,
+           Qb = [Lb[0], Lb[1], Lb[2], Lb[4], Lb[5], Lb[6], Lb[8], Lb[9], Lb[10]];
+         return Hb.d.MatrixUse64Bits ? Qb : new Float32Array(Qb)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L821-L842` → after: `L2681-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2681-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2681-L2733) · [Before (L821-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L821-L842)

```diff
-     }
-     PF._DefaultUtilityLayer = null, PF._DefaultKeepDepthUtilityLayer = null;
-     const TF = {
-       FindMainCamera: function(FF) {
-         return FF.findMainCamera()
-       },
-       FindMainObjectRenderer: function(FF) {
-         return FF.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(FF) {
-         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const IF = FF.bB,
-           KF = new PF(IF, cF, !0);
-         KF.utilityLayerScene.activeCamera = IF.activeCamera;
-         let sF = TF.FindMainCamera(IF.frameGraph);
-         !sF && IF.cameras.length > 0 && (sF = IF.cameras[0]), sF && (KF.setRenderCamera(sF), KF.utilityLayerScene.activeCamera = sF);
- ... (6 more removed lines; see GitHub link above)
+       static Transpose(bb) {
+         const Lb = new Tb;
+         return Tb.TransposeToRef(bb, Lb), Lb
+       }
+       static TransposeToRef(bb, Lb) {
+         const Qb = bb.m,
+           Yb = Qb[0],
+           Vb = Qb[4],
+           Hb = Qb[8],
+           Sb = Qb[12],
+           rb = Qb[1],
+           fb = Qb[5],
+           mb = Qb[9],
+           Ab = Qb[13],
+           Fb = Qb[2],
+           wb = Qb[6],
+ ... (37 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L914-L1024` → after: `L2744-L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2744-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2744-L2761) · [Before (L914-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L914-L1024)

```diff
-     function HF(FF, cF, AF, uF) {
-       let iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         bF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         oF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         rF = arguments.length > 7 ? arguments[7] : void 0,
-         QF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         JF = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         SF = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         VF = arguments.length > 11 ? arguments[11] : void 0,
-         tF = arguments.length > 12 ? arguments[12] : void 0,
-         RF = arguments.length > 13 ? arguments[13] : void 0,
-         pF = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         fF = arguments.length > 15 ? arguments[15] : void 0;
-       const MF = cF.vN();
-       if (MF.frameGraph) return void UF(MF.frameGraph, cF, AF, iF, bF, oF, rF, VF, RF, !uF).then((FF => {
-         uF && uF(FF)
- ... (95 more removed lines; see GitHub link above)
+     function Nb() {
+       lb || (lb = !0, Object.defineProperties(Fb.prototype, {
+         dimension: {
+           value: [2]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(wb.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Xb.prototype, {
+ ... (2 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1026-L1040` → after: `L2763-L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2763-L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2763-L2768) · [Before (L1026-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L1026-L1040)

```diff
-         tF = bF || YF.DumpData,
-         RF = FF.tasks,
-         pF = RF.length,
-         fF = FF.pausedExecution,
-         eF = GF.getCaps().parallelShaderCompile;
-       kF.setBackBufferTextures(0, 0, {
-         size: VF,
-         options: {
-           createMipMaps: !1,
-           samples: sF,
-           types: [0],
-           formats: [5],
-           useSRGBBuffers: [!1],
-           creationFlags: [0],
-           labels: ["screenshot color"]
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Gb.prototype, {
+         dimension: {
+           value: [4]
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1042-L1052` → after: `L2770-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2770-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2770-L2775) · [Before (L1042-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L1042-L1052)

```diff
-         sizeIsPercentage: !1
-       }, {
-         size: VF,
-         options: {
-           createMipMaps: !1,
-           samples: sF,
-           types: [0],
-           formats: [GF.isStencilEnable ? 13 : 14],
-           useSRGBBuffers: [!1],
-           creationFlags: [0],
-           labels: ["screenshot depth"]
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Tb.prototype, {
+         dimension: {
+           value: [4, 4]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1054-L1092` → after: `L2777-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2777-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2777-L2780) · [Before (L1054-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L1054-L1092)

```diff
-         sizeIsPercentage: !1
-       });
-       let LF = JF;
-       if (AF) {
-         const cF = new MF("fxaa", FF);
-         cF.sourceTexture = LF, LF = cF.outputTexture, FF.addTask(cF)
-       }
-       if (BF !== zF || SF !== QF) {
-         const cF = new DF("pass", FF);
-         cF.sourceTexture = LF, cF.targetTexture = FF.textureManager.createRenderTargetTexture("pass_output", {
-           size: {
-             width: BF,
-             height: SF
-           },
-           options: {
-             createMipMaps: !1,
- ... (23 more removed lines; see GitHub link above)
+         rank: {
+           value: 2
+         }
+       }), (0, mb.e)("BABYLON.Vector2", Fb), (0, mb.e)("BABYLON.Vector3", wb), (0, mb.e)("BABYLON.Vector4", Xb), (0, mb.e)("BABYLON.Matrix", Tb))
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1094-L1108` → after: `L2782-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2782-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2782-L2799) · [Before (L1094-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L1094-L1108)

```diff
- 
-     function hF(FF, cF, IF) {
-       let KF = 0,
-         sF = 0,
-         AF = 0,
-         uF = 0;
-       if ("object" === typeof IF) {
-         const iF = IF.precision ? Math.abs(IF.precision) : 1;
-         IF.width && IF.height ? (KF = IF.height * iF, sF = IF.width * iF) : IF.width && !IF.height ? (sF = IF.width * iF, KF = Math.round(sF / FF.getAspectRatio(cF))) : IF.height && !IF.width ? (KF = IF.height * iF, sF = Math.round(KF * FF.getAspectRatio(cF))) : (sF = Math.round( … [truncated]
-       } else isNaN(IF) || (KF = IF, sF = IF, AF = IF, uF = IF);
-       return sF && (sF = Math.floor(sF)), KF && (KF = Math.floor(KF)), AF && (AF = Math.floor(AF)), uF && (uF = Math.floor(uF)), {
-         height: 0 | KF,
-         width: 0 | sF,
-         finalWidth: 0 | AF,
-         finalHeight: 0 | uF
+   },
+   40655: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb
+     });
+     const Yb = "undefined" !== typeof WeakRef;
+     class Vb {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = arguments.length > 2 ? arguments[2] : void 0,
+           Yb = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(bb, Lb, Qb, Yb)
+       }
+       initialize(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = arguments.length > 2 ? arguments[2] : void 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1111-L1124` → after: `L2802-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2802-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/297.js#L2802-L2916) · [Before (L1111-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/297.js#L1111-L1124)

```diff
-     const mF = {
-       CreateScreenshot: XF,
-       CreateScreenshotAsync: yF,
-       CreateScreenshotWithResizeAsync: lF,
-       CreateScreenshotUsingRenderTarget: HF,
-       CreateScreenshotUsingRenderTargetAsync: OF,
-       CreateScreenshotForFrameGraphAsync: UF
-     };
-     let nF = !1;
- 
-     function ZF() {
-       if (nF) return;
-       nF = !0;
-       QF.l.CreateScreenshot = XF, QF.l.CreateScreenshotAsync = yF, QF.l.CreateScreenshotUsingRenderTarget = HF, QF.l.CreateScreenshotUsingRenderTargetAsync = OF
+     class Hb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = bb, this.mask = Lb, this.scope = Qb, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(bb)
+       }
+     }
+     class Sb {
+       static FromPromise(bb, Lb) {
+         const Qb = new Sb;
+         return bb.then((bb => {
+           Qb.notifyObservers(bb)
+         })).catch((bb => {
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/298.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/298.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L4)

```diff
-   40754: (FF, cF, IF) => {
+   40749: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L6)

```diff
-       d: () => sF
+       c: () => Fb,
+       e: () => wb,
+       h: () => Tb,
+       l: () => Xb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L8` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L11-L30) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L8)

```diff
-     var KF = IF(40762);
+     var Yb = Qb(40638),
+       Vb = Qb(40630),
+       Hb = Qb(40659),
+       Sb = Qb(40674);
+ 
+     function rb(bb) {
+       return Math.pow(bb, Vb.i)
+     }
+ 
+     function fb(bb) {
+       return bb <= .04045 ? .0773993808 * bb : Math.pow(.947867299 * (bb + .055), 2.4)
+     }
+ 
+     function mb(bb) {
+       return Math.pow(bb, Vb.f)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L10-L46` → after: `L32-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L32-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L32-L587) · [Before (L10-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L10-L46)

```diff
-       static GetPlanes(FF) {
-         const cF = [];
-         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
-         return sF.GetPlanesToRef(FF, cF), cF
-       }
-       static GetNearPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
-       }
-       static GetFarPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
-       }
-       static GetLeftPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
- ... (21 more removed lines; see GitHub link above)
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = bb, this.g = Lb, this.b = Qb
+       }
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+       }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let bb = 255 * this.r | 0;
+         return bb = 397 * bb ^ 255 * this.g, bb = 397 * bb ^ 255 * this.b, bb
+       }
+ ... (540 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L49` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L590) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L49)

```diff
-   40762: (FF, cF, IF) => {
+   40630: (bb, Lb, Qb) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L51` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L592-L594) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L51)

```diff
-       d: () => sF
+       b: () => Hb,
+       f: () => Yb,
+       i: () => Vb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L53-L132` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L596-L599) · [Before (L53-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L53-L132)

```diff
-     var KF = IF(40071);
-     class sF {
-       constructor(FF, cF, IF, sF) {
-         this.normal = new KF.o(FF, cF, IF), this.d = sF
-       }
-       fuF() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let FF = this.normal.getHashCode();
- ... (64 more removed lines; see GitHub link above)
+     const Yb = 1 / 2.2,
+       Vb = 2.2;
+     Math.sqrt(5);
+     let Hb = .001
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L134-L185` → after: `L601-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L601-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L601-L747) · [Before (L134-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L134-L185)

```diff
-   41713: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => AF
-     });
-     var KF = IF(41720);
-     const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
-       ...FF
-     } : null : FF.clone(cF) : null;
-     class AF {
-       static DeepCopy(FF, cF, IF, AF) {
-         let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const iF = function(FF) {
-           const cF = [];
-           do {
-             const IF = Object.getOwnPropertyNames(FF);
-             for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
- ... (36 more removed lines; see GitHub link above)
+   40659: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return parseInt(bb.toString().replace(/\W/g, ""))
+     }
+ 
+     function Vb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(bb - Lb) <= Qb
+     }
+ 
+     function Hb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return bb < Lb - Yb || bb > Qb + Yb
+     }
+ 
+     function Sb(bb, Lb) {
+ ... (131 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L188` → after: `L750-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L750-L759) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L188)

```diff
-   41720: (FF, cF, IF) => {
+   40638: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       const Qb = [];
+       for (let Yb = 0; Yb < bb; ++Yb) Qb.push(Lb());
+       return Qb
+     }
+ 
+     function Vb(bb, Lb) {
+       return Yb(bb, Lb)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/298.js` (Changed code · before: `L192-L257` → after: `L765-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388fR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e6f6709c7182aac89eb44600d9b02f1f949a51f93307560c34e7cb04b0b388f) · [After (L765-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/298.js#L765-L801) · [Before (L192-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/298.js#L192-L257)

```diff
-     class KF {
-       static _CheckLimit(FF, cF) {
-         let IF = KF._LogLimitOutputs[FF];
-         return IF ? IF.current++ : (IF = {
-           limit: cF,
-           current: 1
-         }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
-       }
-       static _GenerateLimitMessage(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const IF = KF._LogLimitOutputs[FF];
-         if (!IF || !KF.MessageLimitReached) return;
-         const sF = this._Levels[cF];
-         IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
-       }
-       static _AddLogEntry(FF) {
- ... (50 more removed lines; see GitHub link above)
+     const Hb = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function Sb(bb, Lb) {
+       const Qb = Hb.map((Qb => function(bb, Lb, Qb) {
+         const Yb = bb[Lb];
+         if ("function" !== typeof Yb) return null;
+         const Vb = function() {
+           const Yb = bb.length,
+             Hb = Vb.previous.apply(bb, arguments);
+           return Qb(Lb, Yb), Hb
+         };
+         return Yb.next = Vb, Vb.previous = Yb, bb[Lb] = Vb, () => {
+           const Qb = Vb.previous;
+           if (!Qb) return;
+           const Yb = Vb.next;
+           Yb ? (Qb.next = Yb, Yb.previous = Qb) : (Qb.next = void 0, bb[Lb] = Qb), Vb.next = void 0, Vb.previous = void 0
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [298, 299];
+ export const ids = [299];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L16` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L19) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L4-L16)

```diff
-   67028: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       RegisterShaderMaterial: () => KF.b,
-       ShaderMaterial: () => KF.o,
-       ShaderMaterialCreateFromSnippetAsync: () => KF.e,
-       ShaderMaterialParse: () => KF.l,
-       ShaderMaterialParseFromFileAsync: () => KF.g,
-       ShaderMaterialParseFromSnippetAsync: () => KF.i
-     });
-     var KF = IF(43926);
-     (0, KF.b)()
-   },
-   40754: (FF, cF, IF) => {
+   40647: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb
+     });
+     var Yb = Qb(40655);
+     class Vb {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     Vb.Instances = [], Vb.OnEnginesDisposedObservable = new Yb.c, Vb._LastCreatedScene = null, Vb.UseFallbackTexture = !0, Vb.FallbackTexture = ""
+   },
+   42357: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L20-L150` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L23) · [Before (L20-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L20-L150)

```diff
-     var KF = IF(40762);
-     class sF {
-       static GetPlanes(FF) {
-         const cF = [];
-         for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
-         return sF.GetPlanesToRef(FF, cF), cF
-       }
-       static GetNearPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
-       }
-       static GetFarPlaneToRef(FF, cF) {
-         const IF = FF.m;
-         cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
-       }
-       static GetLeftPlaneToRef(FF, cF) {
- ... (115 more removed lines; see GitHub link above)
+     var Yb = Qb(42366);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L183` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L56) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L183)

```diff
-             KF.e.Warn(bF.message)
+             Yb.d.Warn(fb.message)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L189` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L62) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L189)

```diff
-   40896: (FF, cF, IF) => {
+   41507: (bb, Lb, Qb) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L193` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L66) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L193)

```diff
-         return ("x" === FF ? cF : 3 & cF | 8).toString(16)
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L197` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L70) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L197)

```diff
-       c: () => KF
+       b: () => Yb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L200-L202` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L73-L75) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L200-L202)

```diff
-   41720: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF
+   42366: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L223` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L96) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L223)

```diff
-         const cF = FF => FF < 10 ? "0" + FF : "" + FF,
+         const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L238` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/299.js#L111) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/299.js#L238)

```diff
-         const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
+         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L4)

```diff
-   41536: (FF, cF, IF) => {
+   40697: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L16154` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L12) · [Before (L6-L16154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L6-L16154)

```diff
-       c: () => bF,
-       d: () => uF,
-       g: () => iF,
-       j: () => oF,
-       k: () => GF,
-       m: () => kF,
-       n: () => rF
-     });
-     const KF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       sF = [0, 1, 2, 0, 2, 3],
-       AF = [4, 5];
- 
-     function uF(FF, cF, IF, KF, sF) {
-       for (let uF = 0; uF < 6; uF++) AF.includes(uF) === sF && QF(FF, cF, IF, KF, uF)
-     }
- 
- ... (16133 more removed lines; see GitHub link above)
+       d: () => rb,
+       e: () => Sb,
+       g: () => Vb
+     });
+     const Yb = 1024,
+       Vb = 16,
+       Hb = 36e4;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16156-L16166` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L14-L15) · [Before (L16156-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16156-L16166)

```diff
-       constructor() {
-         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
-       }
-       index(FF) {
-         this.indexed = !0;
-         for (const cF of Jc)
-           for (const IF of NB(cF)) {
-             const cF = FF.blockNameToBlockId(IF, !0),
-               KF = gB(IF);
-             null !== cF && KF.length > 0 && (this.offsetsList.push(KF), this.offsetsIndexById[cF] = this.offsetsList.length)
-           }
+       constructor(bb) {
+         this.boneCount = bb, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Array(3 * bb), this.scale = new Float64Array(3 * bb).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16168-L16196` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L17-L24) · [Before (L16168-L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16168-L16196)

```diff
-       onAfterRender(FF, cF) {
-         this.indexed || this.index(FF);
-         const IF = performance.now();
-         if (IF - this.lastCheckMs < 100) return;
-         this.lastCheckMs = IF, this.checks++;
-         const KF = nQ.g.qG,
-           [sF, AF, uF] = wB(cF, KF);
-         let iF = !1;
-         const bF = [];
-         let oF = 0;
-         for (let rF = sF - 2; rF <= sF + 2; rF++)
-           for (let cF = AF - 1; cF <= AF + 1; cF++)
-             for (let sF = uF - 2; sF <= uF + 2; sF++) {
-               const AF = oF++,
-                 uF = EB(rF, cF, sF),
-                 GF = FF.getChunkVersion(rF, cF, sF);
- ... (13 more removed lines; see GitHub link above)
+       clampToLimits() {
+         for (let bb = 0; bb < this.boneCount; bb++)
+           if (0 !== this.touched[bb])
+             for (let Lb = 3 * bb; Lb < 3 * bb + 3; Lb++) {
+               const bb = this.rotation[Lb],
+                 Qb = this.position[Lb],
+                 Sb = this.scale[Lb];
+               bb >= -36e4 && bb <= Hb || (this.rotation[Lb] = fb(bb, Hb)), Qb >= -1024 && Qb <= Yb || (this.position[Lb] = fb(Qb, Yb)), Sb >= -Vb && Sb <= Vb || (this.scale[Lb] = fb(Sb, Vb, 1))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16205-L16224` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L27-L31) · [Before (L16205-L16224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16205-L16224)

```diff
-       dispose(FF) {
-         this.clearMeshes(FF), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
-       }
-       scanDue(FF, cF) {
-         const IF = Math.max(cF.findIndex((FF => {
-           let {
-             slot: cF
-           } = FF;
-           return cF >= this.scanFrom
-         })), 0);
-         let KF = 96;
-         for (let sF = 0; sF < cF.length; sF++) {
-           const {
-             slot: AF,
-             entry: uF,
-             origin: iF
- ... (4 more removed lines; see GitHub link above)
+       reset() {
+         for (let bb = 0; bb < this.boneCount; bb++)
+           if (0 !== this.touched[bb]) {
+             this.touched[bb] = 0;
+             for (let Lb = 3 * bb; Lb < 3 * bb + 3; Lb++) this.rotation[Lb] = 0, this.position[Lb] = 0, this.scale[Lb] = 1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16326-L16379` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L36-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L36-L52) · [Before (L16326-L16379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16326-L16379)

```diff
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sJ;
-         this.style = FF, this.particles = null, this.points = new Float32Array(800), this.budget = KJ, this.lastMs = 0
-       }
-       static blade() {
-         return new iJ(AJ)
-       }
-       vB(FF, cF) {
-         const IF = Math.min(cF.arcStruck, cF.arcPoints.length);
-         this.draw(FF, [cF.arcFrom, ...cF.arcPoints], cF.arcPoints.slice(0, IF))
-       }
-       onBlade(FF, cF) {
-         const [IF, KF, sF] = cF.bladeCentre, [AF, uF] = cF.bladeFacing, iF = IF - 1.5 * AF, bF = sF - 1.5 * uF, oF = Math.atan2(uF, AF), rF = [];
-         for (let GF = 0; GF <= 8; GF++) {
-           const FF = oF - uJ / 2 + uJ * GF / 8;
-           rF.push([iF + 2.5 * Math.cos(FF), KF, bF + 2.5 * Math.sin(FF)])
- ... (38 more removed lines; see GitHub link above)
+       constructor(bb) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Arra … [truncated]
+       }
+       touch(bb, Lb, Qb) {
+         0 === this.touched[bb] && (this.touched[bb] = 1, this.touchedBones[this.touchedCount++] = bb), this.boneWeight[bb] += Lb, Qb && (this.overrides[bb] = 1)
+       }
+       applyTo(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let Vb = 0; Vb < this.touchedCount; Vb++) {
+           const Hb = this.touchedBones[Vb],
+             Sb = this.boneWeight[Hb];
+           if (Qb || 1 === this.overrides[Hb]) {
+             const Qb = Lb * Math.min(1, Sb);
+             for (let Lb = 3 * Hb; Lb < 3 * Hb + 3; Lb++) bb.rotation[Lb] += (this.rotation[Lb] / Sb - bb.rotation[Lb]) * Qb, bb.position[Lb] += (this.position[Lb] / Sb - bb.position[Lb]) * Qb, bb.scale[Lb] += (1 + this.scaleDelta[Lb] / Sb - bb.scale[Lb]) * Qb
+           } else {
+             const Qb = Yb && Sb > 1 ? Lb / Sb : Lb;
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16381-L16385` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L54) · [Before (L16381-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16381-L16385)

```diff
-         }));
-         const BF = Math.floor(10 * bF);
-         for (let JF = 0; JF < iF; JF++) {
-           const [FF, cF, KF] = IF[JF];
-           for (let IF = 0; IF < BF && YF < KJ; IF++) zF(FF, cF, KF, 2.5)
+           bb.touched[Hb] = 1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16496-L16518` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L57-L61) · [Before (L16496-L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16496-L16518)

```diff
-       dispose() {
-         for (const FF of this.flames.values()) FF.particles.dispose();
-         this.flames.clear(), this.lit.clear()
-       }
-       selfThrusting(FF, cF) {
-         var IF;
-         const KF = FF.getLocalPlayerMovement();
-         return !!KF && (null !== (sF = {
-           option: null !== (IF = FF.getClientOption(cF, "jumpHoldThrust")) && void 0 !== IF ? IF : null,
-           jumping: KF.jumpHeld,
-           onGround: KF.onGround,
-           alive: FF.isAlive(cF)
-         }).option && sF.option.maxUpSpeed >= 0 && sF.jumping && !sF.onGround && sF.alive);
-         var sF
-       }
-       draw(FF, cF, IF) {
- ... (7 more removed lines; see GitHub link above)
+       clear() {
+         for (let bb = 0; bb < this.touchedCount; bb++) {
+           const Lb = this.touchedBones[bb];
+           this.touched[Lb] = 0, this.overrides[Lb] = 0, this.boneWeight[Lb] = 0;
+           for (let bb = 3 * Lb; bb < 3 * Lb + 3; bb++) this.rotation[bb] = 0, this.position[bb] = 0, this.scaleDelta[bb] = 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16520-L16537` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L63) · [Before (L16520-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16520-L16537)

```diff
-         const iF = null !== (KF = this.flames.get(IF)) && void 0 !== KF ? KF : this.create(FF, IF, AF),
-           bF = null !== (sF = FF.getDrawnHeading(IF)) && void 0 !== sF ? sF : 0,
-           oF = this.at;
-         oF[0] = AF[0] - .35 * Math.sin(bF), oF[1] = AF[1] + 1.05, oF[2] = AF[2] - .35 * Math.cos(bF), iF.particles.moveTo(oF), this.setEmitting(iF, !0)
-       }
-       setEmitting(FF, cF) {
-         FF.emitting !== cF && (FF.emitting = cF, cF || (FF.offAt = performance.now()), FF.particles.setEmitRate(cF ? 60 : 0))
-       }
-       create(FF, cF, IF) {
-         const KF = {
-           particles: FF.createParticles(YJ, {
-             pos: IF,
-             half: QJ
-           }),
-           emitting: !1,
-           offAt: performance.now()
- ... (2 more removed lines; see GitHub link above)
+         this.touchedCount = 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16541-L16542` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L67-L69) · [Before (L16541-L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16541-L16542)

```diff
-     function BJ(FF) {
-       return "Reactor Frame" === jI("reactor", FF)
+     function fb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(bb) ? Qb : Math.min(Lb, Math.max(-Lb, bb))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16546` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L83-L84) · [Before (L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16546)

```diff
-       return LI("reactor", FF) && !BJ(FF) && (FF.startsWith("Reactor Glass") || FF.startsWith("Reactor Port"))
+       if ("HV" in bb) return gb.createAnimationScript(bb);
+       return new Ab(bb).createAnimationScript()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16548-L16590` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L86-L89) · [Before (L16548-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16548-L16590)

```diff
-     const SJ = "baf2Goal";
-     class VJ {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Ss.k.subscribe("setDirectionArrow", (FF => {
-           let {
-             id: cF,
-             position: IF
-           } = FF;
-           cF === SJ && (this.goal = IF, this.checkedAt = -1 / 0)
-         })), Ss.k.subscribe("clearDirectionArrow", (FF => {
-           let {
-             id: cF
-           } = FF;
-           null !== cF && cF !== SJ || (this.goal = null, this.open = null)
-         }))]
-       }
- ... (27 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb, Qb, Vb) {
+       const Hb = bb.HV <= 0 ? 1 : Lb + Qb * Math.max(0, Vb) / bb.HV;
+       return bb.SV === Yb.n.LoopOnLastFrame ? Hb % 1 : bb.SV === Yb.n.NoLoop && Hb >= 1 ? null : Math.min(1, Hb)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16593-L16613` → after: `L92-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L92-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L92-L102) · [Before (L16593-L16613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16593-L16613)

```diff
-       constructor() {
-         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
-           this.boxStale = !0
-         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.GV = () => {
-           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
-         }, this.sizes = new ResizeObserver((FF => {
-           for (const cF of FF) cF.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(cF.target, cF.borderBoxSize[0].inlineSize / 2)
-         })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
-           this.queued = !1, this.lY || this.clear()
-         }, window.addEventListener("resize", this.GV)
-       }
-       onAfterRender(FF, cF) {
-         var IF;
-         this.api = FF, this.project = null !== (IF = null === cF || void 0 === cF ? void 0 : cF.projectWorldPosToScreenPos) && void 0 !== IF ? IF : null, this.queued || this.lY || (this.queued = !0, queueMicrotask(this.run))
-       }
-       dispose() {
- ... (5 more removed lines; see GitHub link above)
+       createAnimationScript(bb) {
+         const {
+           HV: Lb,
+           loop: Qb,
+           rV: Yb
+         } = bb;
+         return {
+           HV: Math.round(Lb),
+           SV: this.createLoopMode(null !== Qb && void 0 !== Qb && Qb),
+           rV: this.createNodeSkeletonAnimationScript(null !== Yb && void 0 !== Yb ? Yb : null)
+         }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16615-L16635` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L104-L111) · [Before (L16615-L16635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16615-L16635)

```diff
-       clear() {
-         for (const AF of this.moved.keys()) AF.isConnected || this.moved.delete(AF);
-         for (const AF of this.sideLabels.keys()) AF.isConnected || this.sideLabels.delete(AF);
-         if (0 === this.arrows.length) return;
-         const FF = performance.now(),
-           cF = FF - this.refreshedAt > 1e3;
-         cF && (this.refreshedAt = FF, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
-         const IF = this.trackerBox(),
-           KF = this.barsBox(),
-           sF = this.toastBox(cF);
-         (IF || KF || sF) && cF && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
-         for (let AF = 0; AF < this.arrows.length; AF++) {
-           const cF = this.arrows[AF];
-           this.labelOffsets.set(cF, this.runLabelAside(cF, FF));
-           const uF = (IF ? this.shiftLeftOf(cF, IF) : 0) || this.shiftOnScreen(cF),
-             iF = Math.min(KF ? this.liftAbove(cF, KF, uF) : 0, sF ? this.liftAbove(cF, sF, uF) : 0),
- ... (5 more removed lines; see GitHub link above)
+       createLoopMode(bb) {
+         switch (bb) {
+           case !1:
+             return Yb.n.NoLoop;
+           case !0:
+             return Yb.n.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return Yb.n.HoldOnLastFrame
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16638-L16653` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L115-L120) · [Before (L16638-L16653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16638-L16653)

```diff
-       trackerBox() {
-         var FF, cF;
-         const IF = null !== (FF = this.tracker) && void 0 !== FF && FF.isConnected ? this.tracker : null !== (cF = this.trackers[0]) && void 0 !== cF ? cF : null;
-         if (IF !== this.tracker && this.watch(IF), this.boxStale && IF) {
-           var KF, sF, AF;
-           this.boxStale = !1;
-           const FF = IF.closest(".NoRoom") ? null : IF.getBoundingClientRect(),
-             cF = FF && FF.width > 0 ? null === (KF = this.hud) || void 0 === KF ? void 0 : KF.getBoundingClientRect() : void 0,
-             uF = FF && cF ? Math.max(FF.top, cF.top) : null !== (sF = null === FF || void 0 === FF ? void 0 : FF.top) && void 0 !== sF ? sF : 0,
-             iF = FF && cF ? Math.min(FF.bottom, cF.bottom) : null !== (AF = null === FF || void 0 === FF ? void 0 : FF.bottom) && void 0 !== AF ? AF : 0;
-           this.box = FF && FF.width > 0 && iF > uF ? {
-             left: FF.left,
-             top: uF,
-             right: FF.right,
-             bottom: iF
-           } : null
+       createNodeSkeletonAnimationScript(bb) {
+         if (null === bb) return null;
+         const Lb = {};
+         for (const Qb in bb) {
+           const Yb = bb[Qb];
+           Lb[Qb] = this.createNodeAnimationScript(Yb)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16655` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L122) · [Before (L16655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16655)

```diff
-         return IF ? this.box : null
+         return Lb
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16657-L16667` → after: `L124-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L124-L131) · [Before (L16657-L16667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16657-L16667)

```diff
-       barsBox() {
-         if (this.barsStale) {
-           var FF;
-           this.barsStale = !1;
-           const cF = null === (FF = this.statBars[0]) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
-           this.bars = cF && cF.width > 0 && cF.height > 0 ? {
-             left: cF.left,
-             top: cF.top,
-             right: cF.right,
-             bottom: cF.bottom
-           } : null
+       createNodeAnimationScript(bb) {
+         const {
+           timeline: Lb
+         } = bb, Qb = Lb.filter((bb => Number.isFinite(bb.timeFraction)));
+         return Qb.sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(Qb, "rotation", Xb),
+           position: this.createTimelineFromKeyframes(Qb, "position", Tb),
+           scale: this.createTimelineFromKeyframes(Qb, "scale", Tb, ib)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16671-L16682` → after: `L134-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L134-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L134-L154) · [Before (L16671-L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16671-L16682)

```diff
-       toastBox(FF) {
-         var cF;
-         const IF = null !== (cF = this.toasts[0]) && void 0 !== cF ? cF : null;
-         if (IF !== this.toastEl || FF && IF) {
-           this.toastEl = IF;
-           const FF = null === IF || void 0 === IF ? void 0 : IF.getBoundingClientRect();
-           this.toast = FF && FF.width > 0 && FF.height > 0 ? {
-             left: FF.left,
-             top: FF.top,
-             right: FF.right,
-             bottom: FF.bottom
-           } : null
+       createTimelineFromKeyframes(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb => bb;
+         const Vb = [];
+         for (const mb of bb) {
+           const bb = mb[Lb];
+           if (bb) {
+             const Lb = this.createAnimationFrameWithoutPrecomputes(mb.timeFraction, bb, Yb);
+             Fb(Lb) && Vb.push(Lb)
+           }
+         }
+         const Hb = [];
+         for (let mb = 0; mb < Vb.length; mb++) {
+           var Sb, rb, fb;
+           const bb = Vb[mb],
+             Lb = null !== (Sb = Vb[mb - 1]) && void 0 !== Sb ? Sb : bb,
+             Yb = null !== (rb = Vb[mb + 1]) && void 0 !== rb ? rb : bb,
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16684` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L156) · [Before (L16684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16684)

```diff
-         return this.toast
+         return Hb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16686` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L158-L159) · [Before (L16686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16686)

```diff
-       liftAbove(FF, cF, IF) {
+       createAnimationFrameWithoutPrecomputes(bb, Lb, Qb) {
+         let Yb, Vb, Hb = null;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16688-L16696` → after: `L161-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L161-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L161-L171) · [Before (L16688-L16696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16688-L16696)

```diff
-         const sF = this.anchorOf(FF);
-         if (!sF) return 0;
-         const AF = sF.x + IF + (null !== (KF = this.labelOffsets.get(FF)) && void 0 !== KF ? KF : 0),
-           {
-             halfWidth: uF,
-             labelled: iF
-           } = this.extentOf(FF),
-           bF = sF.y + this.em * (iF ? 6.2 : 3);
-         return bF < cF.top - 6 || AF + uF < cF.left - 6 || AF - uF > cF.right + 6 ? 0 : cF.top - 6 - bF
+         if ("object" === typeof Lb && "point" in Lb) Hb = null !== (Sb = Lb.AV) && void 0 !== Sb ? Sb : null, Yb = Lb.point, Vb = Lb.point;
+         else if ("object" === typeof Lb && "pre" in Lb) {
+           var rb;
+           Hb = null !== (rb = Lb.AV) && void 0 !== rb ? rb : null, Yb = Lb.pre, Vb = Lb.post
+         } else Yb = Lb, Vb = Lb;
+         return {
+           timeFraction: bb,
+           AV: this.createLerpMode(Hb),
+           pre: Qb(Yb),
+           post: Qb(Vb)
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16698-L16705` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L173-L174) · [Before (L16698-L16705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16698-L16705)

```diff
-       watch(FF) {
-         var cF, IF;
-         this.tracker && this.sizes.unobserve(this.tracker), null === (cF = this.hud) || void 0 === cF || cF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = FF, this.hud = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.closest(". … [truncated]
-           passive: !0
-         }), this.hudStyle.observe(this.hud, {
-           attributes: !0,
-           attributeFilter: ["style", "class"]
-         }))
+       createLerpMode(bb) {
+         return null === bb ? Yb.k.Linear : mb.LERP_MODE_SCHEMA_MAPPING[bb]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16707-L16717` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L176-L183) · [Before (L16707-L16717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16707-L16717)

```diff
-       shiftLeftOf(FF, cF) {
-         var IF;
-         const KF = this.anchorOf(FF);
-         if (!KF) return 0;
-         const {
-           y: sF
-         } = KF, AF = KF.x + (null !== (IF = this.labelOffsets.get(FF)) && void 0 !== IF ? IF : 0), uF = this.em, {
-           halfWidth: iF,
-           labelled: bF
-         } = this.extentOf(FF), oF = sF - uF, rF = AF + iF;
-         return sF + uF * (bF ? 6.2 : 3) < cF.top || oF > cF.bottom || rF < cF.left - 6 || AF - iF > cF.right ? 0 : Math.max(cF.left - 6 - rF, 6 - (AF - iF))
+     }
+     mb.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Yb.k.Linear,
+       "catmull-rom-spline": Yb.k.CatmullRomSpline
+     };
+     class Ab {
+       constructor(bb) {
+         this.animationSchema = bb
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16719-L16722` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L185) · [Before (L16719-L16722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16719-L16722)

```diff
-       shiftOnScreen(FF) {
-         var cF;
-         const IF = this.anchorOf(FF);
-         if (!IF) return 0;
+       createAnimationScript() {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16724-L16726` → after: `L187-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L187-L195) · [Before (L16724-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16724-L16726)

```diff
-           halfWidth: KF
-         } = this.extentOf(FF), sF = IF.x + (null !== (cF = this.labelOffsets.get(FF)) && void 0 !== cF ? cF : 0), AF = sF + KF - (this.innerWidth - 6);
-         return AF > 0 ? -AF : Math.max(0, 6 - (sF - KF))
+           animation_length: bb,
+           loop: Lb,
+           bones: Qb
+         } = this.animationSchema;
+         return {
+           HV: Math.round(1e3 * bb),
+           SV: this.createLoopMode(null !== Lb && void 0 !== Lb && Lb),
+           rV: this.createNodeSkeletonAnimationScript(null !== Qb && void 0 !== Qb ? Qb : null)
+         }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16728-L16738` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L197-L206) · [Before (L16728-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16728-L16738)

```diff
-       runLabelAside(FF, cF) {
-         var IF;
-         let KF = null;
-         for (let uF = 0; uF < FF.children.length; uF++) FF.children[uF].classList.contains("DirectionArrowLabel") && (KF = FF.children[uF]);
-         if (!KF) return 0;
-         const sF = FF.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(FF) : null,
-           AF = (sF && this.api ? this.side.sideOf(this.api, {
-             x: sF.x / this.innerWidth * 100,
-             y: sF.y / this.innerHeight * 100
-           }, cF, this.project) : 0) * this.halfWidthOf(KF);
-         return AF !== (null !== (IF = this.sideLabels.get(KF)) && void 0 !== IF ? IF : 0) && (KF.style.transform = 0 === AF ? "" : `translateX(-50%) translateX(${AF}px)`, 0 === AF ? this.sideLabels.delete(KF) : this.sideLabels.set(KF, AF)), AF
+       createLoopMode(bb) {
+         switch (bb) {
+           case !1:
+             return Yb.n.NoLoop;
+           case !0:
+             return Yb.n.LoopOnLastFrame;
+           case "hold_on_last_frame":
+             return Yb.n.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${bb}`)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16740-L16746` → after: `L208-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L208-L213) · [Before (L16740-L16746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16740-L16746)

```diff
-       extentOf(FF) {
-         let cF = this.em,
-           IF = !1;
-         for (let KF = 0; KF < FF.children.length; KF++) {
-           const sF = FF.children[KF],
-             AF = sF.classList.contains("DirectionArrowLabel");
-           IF ||= AF, (AF || sF.classList.contains("DirectionArrowDistance")) && (cF = Math.max(cF, this.halfWidthOf(sF)))
+       createNodeSkeletonAnimationScript(bb) {
+         if (null === bb) return null;
+         const Lb = {};
+         for (const Qb in bb) {
+           const Yb = bb[Qb];
+           Lb[Qb] = this.createNodeAnimationScript(Yb)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16749-L16750` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L224-L226) · [Before (L16749-L16750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16749-L16750)

```diff
-           halfWidth: cF,
-           labelled: IF
+           rotation: this.createAnimationTimeline(null !== Lb && void 0 !== Lb ? Lb : null, lb, Xb, !0),
+           position: this.createAnimationTimeline(null !== Qb && void 0 !== Qb ? Qb : null, sb, Tb, !1),
+           scale: this.createAnimationTimeline(null !== Yb && void 0 !== Yb ? Yb : null, kb, Tb, !1)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16753-L16755` → after: `L229-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L229-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L229-L265) · [Before (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16753-L16755)

```diff
-       halfWidthOf(FF) {
-         let cF = this.halfWidths.get(FF);
-         return void 0 === cF && (cF = FF.offsetWidth / 2, this.halfWidths.set(FF, cF), this.sizes.observe(FF), this.labels.add(FF)), cF
+       createAnimationTimeline(bb, Lb, Qb, Yb) {
+         if (null === bb) return [];
+         (Array.isArray(bb) || "number" === typeof bb) && (bb = {
+           "0.0": bb
+         });
+         const Vb = Object.entries(bb).map((bb => {
+           let [Qb, Yb] = bb;
+           const Vb = Number(Qb) / this.animationSchema.animation_length;
+           return this.createAnimationFrameWithoutPrecomputes(Vb, Yb, Lb)
+         })).filter(Fb);
+         Vb.sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)), Yb && function(bb) {
+           for (let Lb = 1; Lb < bb.length; Lb++) {
+             const Qb = bb[Lb - 1].post,
+               Yb = bb[Lb],
+               Vb = xb(Yb.pre),
+               Hb = xb(Yb.post),
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16757-L16758` → after: `L267-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L267-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L267-L281) · [Before (L16757-L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16757-L16758)

```diff
-       forgetGoneLabels() {
-         for (const FF of this.labels) FF.isConnected || (this.sizes.unobserve(FF), this.halfWidths.delete(FF), this.labels.delete(FF))
+       createAnimationFrameWithoutPrecomputes(bb, Lb, Qb) {
+         let Yb, Vb, Hb = null;
+         if ("object" === typeof Lb && "post" in Lb) {
+           var Sb;
+           Hb = null !== (Sb = Lb.lerp_mode) && void 0 !== Sb ? Sb : null, Vb = Qb(Lb.post), Yb = void 0 !== Lb.pre ? Qb(Lb.pre) : Vb
+         } else {
+           const bb = Qb(Lb);
+           Vb = bb, Yb = bb
+         }
+         return {
+           timeFraction: bb,
+           AV: this.createLerpMode(Hb),
+           pre: Yb,
+           post: Vb
+         }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16760-L16773` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L283-L284) · [Before (L16760-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16760-L16773)

```diff
-       anchorOf(FF) {
-         const cF = FF.style.translate,
-           IF = this.anchors.get(FF);
-         if (IF && IF.translate === cF && IF.innerWidth === this.innerWidth && IF.innerHeight === this.innerHeight) return IF;
-         const KF = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(cF);
-         if (!KF) return null;
-         const sF = {
-           translate: cF,
-           x: parseFloat(KF[1]) / 100 * this.innerWidth,
-           y: parseFloat(KF[2]) / 100 * this.innerHeight,
-           innerWidth: this.innerWidth,
-           innerHeight: this.innerHeight
-         };
-         return this.anchors.set(FF, sF), sF
+       createLerpMode(bb) {
+         return null === bb ? Yb.k.Linear : Ab.LERP_MODE_SCHEMA_MAPPING[bb]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16812-L16816` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L289) · [Before (L16812-L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16812-L16816)

```diff
-       return cF => {
-         let IF = 0;
-         for (const KF of FF.getInventoryItems())(null === KF || void 0 === KF ? void 0 : KF.name) === cF && (IF += null === KF.amount ? 1 : Math.max(KF.amount, 0));
-         return IF
-       }
+       return Number.isFinite(bb.timeFraction) && wb(bb.pre) && wb(bb.post)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16826-L16838` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L293) · [Before (L16826-L16838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16826-L16838)

```diff
-       const cF = (0, uA.e)();
-       FF === DJ && cF === LJ || (DJ = FF, LJ = cF, (0, Vs.k)(function(FF, cF) {
-         const IF = new Map;
-         for (let KF = FF + 1; KF <= sF.length; KF++) {
-           const sF = DA(KF, FF, cF);
-           if (sF)
-             for (const cF of JF(KF).unlocks) IF.set(cF, {
-               ...sF,
-               stepsAway: KF - FF
-             })
-         }
-         return IF
-       }(FF, cF)))
+       return Number.isFinite(bb[0]) && Number.isFinite(bb[1]) && Number.isFinite(bb[2])
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16841-L16843` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L296-L304) · [Before (L16841-L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16841-L16843)

```diff
-     function xJ() {
-       return (0, Vs.o)(eA(Object.keys(MF), tA)), () => {
-         (0, Vs.o)([])
+     function Xb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+       const fb = Hb - Lb,
+         mb = Hb - Yb,
+         Ab = rb - Yb,
+         Fb = [null, null, null];
+       for (let wb = 0; wb < Fb.length; wb++) Fb[wb] = Gb(bb[wb], Qb[wb], Vb[wb], Sb[wb], fb, Ab);
+       return {
+         FV: mb,
+         wV: Fb
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16847-L16906` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L308-L312) · [Before (L16847-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16847-L16906)

```diff
-     function aJ(FF, cF, IF) {
-       var KF, sF;
-       const AF = FF.getTargetedBlock();
-       if (!AF || ! function(FF, cF, IF) {
-           if ("Chest" !== cF) return !1;
-           const KF = FF.split("|")[0];
-           if (!vc(KF) || 0 === fc[KF].outputSlots.length) return !1;
-           const sF = Ez(FF);
-           return IF[0] === sF[0] && IF[1] === sF[1] && IF[2] === sF[2]
-         }(IF, null === (KF = FF.nsF(cF)) || void 0 === KF ? void 0 : KF.name, AF.normal)) return !1;
-       const [uF, iF, bF] = AF.CB, oF = FF.getBlockId(uF, iF, bF);
-       return 0 === oF || !0 === (null === (sF = LF.g[oF]) || void 0 === sF ? void 0 : sF.canBePlacedOver)
-     }
-     var qJ = IF(39344);
-     const PJ = new Set(AI.e);
-     class TJ {
- ... (44 more removed lines; see GitHub link above)
+     function Gb(bb, Lb, Qb, Yb, Hb, Sb) {
+       return {
+         GV: Vb.b.computeShortestRotation(bb, Qb) / Hb,
+         TV: Vb.b.computeShortestRotation(Lb, Yb) / Sb,
+         delta: Vb.b.computeShortestRotation(Lb, Qb)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16911-L16929` → after: `L316-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L316-L325) · [Before (L16911-L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16911-L16929)

```diff
-     function yJ(FF, cF) {
-       const IF = [...FF.baf2CoreBankPaused];
-       for (const [sF] of FF.baf2CoreBanked) IF.push(sF);
-       for (const uF of sF) {
-         for (const {
-             item: FF
-           }
-           of uF.cost) IF.push(FF);
-         for (const FF of uF.newDeposits) IF.push(FF.block);
-         for (const FF of uF.unlocks) IF.push(FF, DF(FF));
-         uF.reward && IF.push(uF.reward);
-         for (const {
-             item: FF
-           }
-           of null !== (KF = null === (AF = uF.charge) || void 0 === AF ? void 0 : AF.items) && void 0 !== KF ? KF : []) {
-           var KF, AF;
- ... (3 more removed lines; see GitHub link above)
+     function Tb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+       const fb = Hb - Lb,
+         mb = Hb - Yb,
+         Ab = rb - Yb,
+         Fb = [null, null, null];
+       for (let wb = 0; wb < Fb.length; wb++) Fb[wb] = {
+         GV: (Vb[wb] - bb[wb]) / fb,
+         TV: (Sb[wb] - Qb[wb]) / Ab,
+         delta: Vb[wb] - Qb[wb]
+       };
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L16931-L16932` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L327-L328) · [Before (L16931-L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L16931-L16932)

```diff
-         message: FF,
-         itemNames: cF([...new Set(IF)])
+         FV: mb,
+         wV: Fb
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17062-L17515` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L332-L333) · [Before (L17062-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17062-L17515)

```diff
-       function Dc(FF) {
-         var cF, IF, KF, sF, AF, uF, bF;
-         "core" === (null === (cF = iF.get()) || void 0 === cF ? void 0 : cF.kind) && "core" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && JF.send(VF, {
-           baf2CoreAction: "close"
-         }), "power" === (null === (IF = iF.get()) || void 0 === IF ? void 0 : IF.kind) && "power" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && JF.send("baf2PowerClose", null), "water" === (null === (KF = iF.get()) || void 0 === KF ? void 0 : KF.kind) && "water" !== (n … [truncated]
-           baf2WaterAction: "close"
-         }), "terminal" === (null === (sF = iF.get()) || void 0 === sF ? void 0 : sF.kind) && "terminal" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && JF.send(uc, {
-           baf2TerminalAction: "close"
-         }), "islands" === (null === (AF = iF.get()) || void 0 === AF ? void 0 : AF.kind) && "islands" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && Mc();
-         const oF = Ic.getStatus();
-         "collider" === (null === (uF = iF.get()) || void 0 === uF ? void 0 : uF.kind) && "collider" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && oF && JF.send(Gc, {
-           baf2ColAt: oF.baf2ColAt,
-           baf2ColAction: "close"
-         });
-         const rF = FF => "reactor" === FF || "battery" === FF;
-         if (rF(null === (bF = iF.get()) || void 0 === bF ? void 0 : bF.kind) && !rF(null === FF || void 0 === FF ? void 0 : FF.kind)) {
- ... (438 more removed lines; see GitHub link above)
+     function kb(bb) {
+       return ib("number" === typeof bb ? [bb, bb, bb] : bb)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17528-L17529` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L337) · [Before (L17528-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17528-L17529)

```diff
-       const cF = (0, AF.e)(FF);
-       return (0, KF.jc)(FF, void 0 === cF ? void 0 : (0, sF.displayNameOf)(cF))
+       return [ab(bb[0]), ab(bb[1]), ab(bb[2])]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17532-L17533` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L340-L341) · [Before (L17532-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17532-L17533)

```diff
-     function iF(FF, cF) {
-       return FF(uF(cF))
+     function ab(bb) {
+       return Number.isFinite(bb) ? Math.min(Sb.g, Math.max(-Sb.g, bb)) : bb
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17535-L17569` → after: `L343-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L343-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L343-L346) · [Before (L17535-L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17535-L17569)

```diff
-   },
-   41530: (FF, cF, IF) => {
-     function KF(FF, cF, IF) {
-       const KF = new Set,
-         sF = new ResizeObserver(IF),
-         AF = () => {
-           const cF = new Set(document.querySelectorAll(FF));
-           let AF = !1;
-           for (const FF of KF) cF.has(FF) || (sF.unobserve(FF), KF.delete(FF), AF = !0);
-           for (const FF of cF) KF.has(FF) || (sF.observe(FF), uF.observe(FF, {
-             attributes: !0,
-             attributeFilter: ["class", "style"]
-           }), KF.add(FF));
-           AF && IF()
-         },
-         uF = new MutationObserver((cF => {
- ... (19 more removed lines; see GitHub link above)
+ 
+     function lb(bb) {
+       const [Lb, Qb, Yb] = bb, Sb = -(0, Hb.i)(Lb), rb = -(0, Hb.i)(Qb), fb = (0, Hb.i)(Yb), mb = Vb.b.quaternionFromEulerZYX(Sb, rb, fb);
+       return Vb.b.eulerYXZFromQuaternion(mb)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17571-L17586` → after: `L348-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L348-L352) · [Before (L17571-L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17571-L17586)

```diff
-     IF.d(cF, {
-       c: () => KF
-     })
-   },
-   41520: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => iF
-     });
-     var KF = IF(41517);
-     const sF = 5,
-       AF = [0, 0, 0],
-       uF = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
+     Ab.LERP_MODE_SCHEMA_MAPPING = {
+       linear: Yb.k.Linear,
+       catmullrom: Yb.k.CatmullRomSpline
+     };
+     const Nb = 1 / 16;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17588-L17594` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L354-L355) · [Before (L17588-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17588-L17594)

```diff
-     function iF(FF, cF, IF, iF, bF, oF) {
-       let [rF, GF, kF] = iF;
-       const QF = (rF + .5 - IF[0]) ** 2 + (GF - IF[1]) ** 2 + (kF + .5 - IF[2]) ** 2;
-       let YF = null;
-       QF <= oF ** 2 && (AF[0] = rF + .5, AF[1] = GF + bF, AF[2] = kF + .5, YF = cF.projectWorldPosToViewport(AF));
-       const zF = null !== YF && YF.x > -sF && YF.x < 100 + sF && YF.y > -sF && YF.y < 100 + sF;
-       return (0, KF.e)(FF, !zF), zF ? (uF.x = YF.x, uF.y = YF.y, uF.distSq = QF, uF) : null
+     function sb(bb) {
+       return [-bb[0] * Nb, bb[1] * Nb, bb[2] * Nb]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17606-L17607` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L358-L360) · [Before (L17606-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17606-L17607)

```diff
-     function AF() {
-       return (0, KF.e)(sF)
+     function xb(bb) {
+       const [Lb, Qb, Yb] = bb;
+       return [Lb >= 0 ? Math.PI - Lb : -Math.PI - Lb, zb(Qb + Math.PI), zb(Yb + Math.PI)]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17611` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L364) · [Before (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17611)

```diff
-       return (0, KF.l)(sF, FF)
+       return Vb.b.mod(bb + Math.PI, 2 * Math.PI) - Math.PI
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17614-L17615` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L367-L368) · [Before (L17614-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17614-L17615)

```diff
-     function iF() {
-       return (0, KF.i)(sF)
+     function Pb(bb, Lb) {
+       return Math.abs(Vb.b.computeShortestRotation(bb[0], Lb[0])) + Math.abs(Vb.b.computeShortestRotation(bb[1], Lb[1])) + Math.abs(Vb.b.computeShortestRotation(bb[2], Lb[2]))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17618` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L372) · [Before (L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17618)

```diff
-   41517: (FF, cF, IF) => {
+   40680: (bb, Lb, Qb) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17621` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L375-L377) · [Before (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17621)

```diff
-       e: () => AF
+       h: () => Hb,
+       k: () => Yb,
+       n: () => Vb
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L17623-L17642` → after: `L379-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/300.js#L379-L390) · [Before (L17623-L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/300.js#L17623-L17642)

```diff
-     const KF = new WeakMap;
- 
-     function sF(FF) {
-       let cF = KF.get(FF);
-       return cF || (cF = {
-         hidden: FF.hidden,
-         x: NaN,
-         y: NaN
-       }, KF.set(FF, cF)), cF
-     }
- 
-     function AF(FF, cF) {
-       const IF = sF(FF);
-       IF.hidden !== cF && (IF.hidden = cF, FF.hidden = cF)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+     let Yb = function(bb) {
+         return bb[bb.Linear = 0] = "Linear", bb[bb.CatmullRomSpline = 1] = "CatmullRomSpline", bb
+       }({}),
+       Vb = function(bb) {
+         return bb[bb.NoLoop = 0] = "NoLoop", bb[bb.LoopOnLastFrame = 1] = "LoopOnLastFrame", bb[bb.HoldOnLastFrame = 2] = "HoldOnLastFrame", bb
+       }({}),
+       Hb = function(bb) {
+         return bb[bb.Movement = 0] = "Movement", bb[bb.Action = 1] = "Action", bb[bb.Emote = 2] = "Emote", bb[bb.Custom = 3] = "Custom", bb
+       }({}),
+       Sb = function(bb) {
+         return bb[bb.Start = 0] = "Start", bb[bb.Stop = 1] = "Stop", bb
+       }({})
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   55917: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       PostMatchWinners: () => YF
+   40741: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       Color3: () => Yb.c,
+       c: () => Yb.e
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L171` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/301.js#L9-L10) · [Before (L8-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L171)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
-       AF = IF.n(sF),
-       uF = IF(36535),
-       iF = IF(55926),
-       bF = IF(55928),
-       oF = IF(2361),
-       rF = IF(39665),
-       GF = IF(39673),
-       kF = IF(1490);
- 
-     function QF(FF) {
-       return uF.i.openMobLineup(FF)
-     }
-     const YF = (0, KF.memo)((function(FF) {
-       var cF, IF;
- ... (148 more removed lines; see GitHub link above)
+     var Yb = Qb(40749);
+     (0, Yb.h)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L235` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L7) · [Before (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L235)

```diff
-   56440: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => AF
-     });
-     var KF = IF(43571),
-       sF = IF(56447);
-     class AF {
-       constructor(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = IF, this.YoF = [], this._maxBlockCapacity = cF || 64, this._selectionContent = new KF.d(1024), this._creationFunc = FF
-       }
-       update(FF, cF, IF) {
-         sF.e._CreateBlocks(FF, cF, IF, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       tuF(FF) {
-         for (let cF = 0; cF < this.blocks.length; cF++) {
- ... (216 more removed lines; see GitHub link above)
+   68042: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       DEVTOOLS_SHADERS: () => Hb,
+       registerDevtoolsShader: () => Sb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L237-L243` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L10) · [Before (L237-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L237-L243)

```diff
-     var KF = IF(40076),
-       sF = IF(40071),
-       AF = IF(40083),
-       uF = IF(43767),
-       iF = IF(43589),
-       bF = IF(40093),
-       oF = IF(43644);
+     var Yb = Qb(44028),
+       Vb = Qb(40765);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L245-L417` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L15) · [Before (L245-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L245-L417)

```diff
-       internalPickerForMesh: void 0
-     };
-     class GF {
-       constructor(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
-           sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : KF.b;
-         this.origin = FF, this.direction = cF, this.length = IF, this.epsilon = sF
-       }
-       clone() {
-         return new GF(this.origin.clone(), this.direction.clone(), this.length)
-       }
-       intersectsBoxMinMax(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const KF = GF._TmpVector3[0].gIF(FF.x - IF, FF.y - IF, FF.z - IF),
-           sF = GF._TmpVector3[1].gIF(cF.x + IF, cF.y + IF, cF.z + IF);
-         let AF, uF, iF, bF, oF = 0,
- ... (157 more removed lines; see GitHub link above)
+       devtoolsNormal: function(bb) {
+         return {
+           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.g)(bb,"normal","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"world","mat4")}\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,Vb.xb)(bb,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t\n\t\t\t\t${(0,Vb.A)(bb,"vec3","normalColor",`abs(${(0,Vb.L)(bb,"vNormal")})`)}\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L419-L547` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L17-L21) · [Before (L419-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L419-L547)

```diff
-         return IF
-       }
-       unprojectRayToRef(FF, cF, IF, KF, AF, uF, iF) {
-         const oF = sF.l.Matrix[0];
-         AF.multiplyToRef(uF, oF), oF.multiplyToRef(iF, oF), oF.invert();
-         const rF = bF.e.LastCreatedEngine,
-           GF = sF.l.vY[0];
-         GF.x = FF / IF * 2 - 1, GF.y = -(cF / KF * 2 - 1), GF.z = rF?.RuF ? 1 : rF?.isNDCHalfZRange ? 0 : -1;
-         const kF = sF.l.vY[1].gIF(GF.x, GF.y, 1 - 1e-8),
-           QF = sF.l.vY[2],
-           YF = sF.l.vY[3];
-         sF.o.TransformCoordinatesToRef(GF, oF, QF), sF.o.TransformCoordinatesToRef(kF, oF, YF), this.origin.vy(QF), YF.subtractToRef(QF, this.direction), this.direction.normalize()
-       }
-     }
- 
-     function kF(FF, cF, IF, KF, sF) {
- ... (113 more removed lines; see GitHub link above)
+       },
+       devtoolsWhite: function(bb) {
+         return {
+           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\t\t\t\t${(0,Vb.l)(bb)} = ${(0,Vb.ub)(bb,"worldViewProjection")} * ${(0,Vb.p)(bb,"vec4",(0,Vb.Ab)(bb,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
+           fragment: `\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t${(0,Vb.G)(bb)} = ${(0,Vb.p)(bb,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L549-L589` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L23-L27) · [Before (L549-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L549-L589)

```diff
-       }
-       return bF || new iF.e
-     }
- 
-     function pF(FF, cF, IF, KF) {
-       if (!iF.e) return null;
-       const AF = [],
-         uF = !!(FF.activeCameras && FF.activeCameras.length > 1 && FF.cameraToUseForPointers !== FF.activeCamera),
-         bF = FF.cameraToUseForPointers || FF.activeCamera,
-         oF = rF.internalPickerForMesh || BF,
-         GF = oF === BF;
-       for (let iF = 0; iF < FF.meshes.length; iF++) {
-         const rF = FF.meshes[iF];
-         if (IF) {
-           if (!IF(rF, -1)) continue
-         } else if (!rF.isEnabled() || !rF.isVisible || !rF.rB) continue;
- ... (25 more removed lines; see GitHub link above)
+       },
+       devtoolsDepth: function(bb) {
+         return {
+           vertex: `\n\t\t\t${(0,Vb.g)(bb,"position","vec3")}\n\t\t\t${(0,Vb.sb)(bb,"worldViewProjection","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"world","mat4")}\n\t\t\t${(0,Vb.sb)(bb,"cameraPosition","vec3")}\n\t\t\t${(0,Vb.xb)(bb,"vDepth","float","mediump")}\n\n\t\t\t${(0,Vb.yb)(bb,`\n\ … [truncated]
+           fragment: `\n\t\t\t${(0,Vb.xb)(bb,"vDepth","float","mediump")}\n\t\t\t${(0,Vb.sb)(bb,"maxDepth","float")}\n\t\t\t${(0,Vb.sb)(bb,"minDepth","float")}\n\n\t\t\t${(0,Vb.K)(bb,`\n\t\t\t\t\n\t\t\t\t${(0,Vb.A)(bb,"float","normalizedDepth",`clamp((${(0,Vb.L)(bb,"vDepth")} - ${ … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L592-L628` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L30) · [Before (L592-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L592-L628)

```diff
-       return AF
-     }
- 
-     function fF(FF, cF, IF, KF, AF, uF) {
-       if (!iF.e) return null;
-       const bF = RF(FF, (KF => (FF._tempPickingRay || (FF._tempPickingRay = GF.Zero()), QF(FF, cF, IF, KF, FF._tempPickingRay, uF || null), FF._tempPickingRay)), KF, AF, !0);
-       return bF && (bF.ray = kF(FF, cF, IF, sF.e.Identity(), uF || null)), bF
-     }
- 
-     function MF(FF, cF, IF, KF, AF, uF, iF) {
-       const bF = RF(FF, ((KF, sF) => (FF._tempPickingRay || (FF._tempPickingRay = GF.Zero()), QF(FF, cF, IF, KF, FF._tempPickingRay, uF || null, !1, sF), FF._tempPickingRay)), KF, AF, !1, iF);
-       return bF && (bF.ray = kF(FF, cF, IF, sF.e.Identity(), uF || null)), bF
-     }
- 
-     function eF(FF, cF, IF, KF, AF) {
-       const uF = RF(FF, (IF => (FF._pickWithRayInverseMatrix || (FF._pickWithRayInverseMatrix = sF.e.Identity()), IF.invertToRef(FF._pickWithRayInverseMatrix), FF._cachedRayForTransform || (FF._cachedRayForTransform = GF.Zero()), GF.TransformToRef(cF, FF._pickWithRayInverseMatrix … [truncated]
- ... (21 more removed lines; see GitHub link above)
+     };
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L631-L640` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L33-L37) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L631-L640)

```diff
-       cF && (cF.prototype.getForwardRay = function() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
-           cF = arguments.length > 1 ? arguments[1] : void 0,
-           IF = arguments.length > 2 ? arguments[2] : void 0;
-         return CF(this, new GF(sF.o.Zero(), sF.o.Zero(), FF), FF, cF, IF)
-       }, cF.prototype.getForwardRayToRef = function(FF) {
-         return CF(this, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
-       }), FF && (oF.c._IsPickingAvailable = !0, FF.prototype.createPickingRay = function(FF, cF, IF, KF) {
-         return kF(this, FF, cF, IF, KF, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
-       })
+       const {
+         vertex: Qb,
+         fragment: Vb
+       } = Hb[bb](Lb), Sb = Yb.e.GetShadersStore(Lb);
+       Sb[`${bb}VertexShader`] = Qb, Sb[`${bb}FragmentShader`] = Vb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L906` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L40) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L906)

```diff
-   41742: (FF, cF, IF) => {
+   40765: (bb, Lb, Qb) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L910-L2846` → after: `L61-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L61-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L61-L83) · [Before (L910-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L910-L2846)

```diff
-       j: () => uF,
-       m: () => iF
-     });
-     var KF = IF(40184);
-     class sF {
-       constructor(FF, cF, IF) {
-         this.gradient = FF, this.color1 = cF, this.color2 = IF
-       }
-       getColorToRef(FF) {
-         this.color2 ? KF.e.LerpToRef(this.color1, this.color2, Math.random(), FF) : FF.vy(this.color1)
-       }
-     }
-     class AF {
-       constructor(FF, cF) {
-         this.gradient = FF, this.color = cF
-       }
- ... (1921 more removed lines; see GitHub link above)
+       h: () => gb,
+       hb: () => xb,
+       l: () => ab,
+       lb: () => qb,
+       mb: () => cb,
+       nb: () => tb,
+       p: () => fb,
+       pb: () => sb,
+       qb: () => mb,
+       s: () => Ob,
+       sb: () => ib,
+       t: () => Bb,
+       ub: () => pb,
+       w: () => wb,
+       xb: () => kb,
+       y: () => Xb,
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2848-L2850` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L85-L86) · [Before (L2848-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2848-L2850)

```diff
-     function ZF(FF, cF) {
-       const IF = (0, QF.RandomRange)(0, 1);
-       rF.e.LerpToRef(cF.color1, cF.color2, IF, FF.color)
+     function Vb(bb) {
+       return bb === Yb.WGSL
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2853-L2854` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L89-L90) · [Before (L2853-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2853-L2854)

```diff
-     function jF(FF, cF) {
-       cF.colorDead.subtractToRef(FF.color, cF._colorDiff), cF._colorDiff.scaleToRef(1 / FF.lifeTime, FF.colorStep)
+     function Hb(bb, Lb, Qb) {
+       return Vb(bb) ? Qb : Lb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2858` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L104-L107) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2858)

```diff
-       FF._properties.currentColorGradient = cF._colorGradients[0], FF._properties.currentColorGradient.getColorToRef(FF.color), FF._properties.currentColor1.vy(FF.color), cF._colorGradients.length > 1 ? cF._colorGradients[1].getColorToRef(FF._properties.currentColor2) : FF._prope … [truncated]
+       if (!Vb(bb)) return Lb;
+       const Qb = Sb.get(Lb);
+       if (!Qb) throw new Error(`No WGSL name for shader type "${Lb}"`);
+       return Qb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2862-L2865` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L111-L112) · [Before (L2862-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2862-L2865)

```diff
-       const IF = cF._colorGradients;
-       KF.m.GetCurrentGradient(cF._ratio, IF, ((cF, IF, KF) => {
-         cF !== FF._properties.currentColorGradient && (FF._properties.currentColor1.vy(FF._properties.currentColor2), IF.getColorToRef(FF._properties.currentColor2), FF._properties.currentColorGradient = cF), rF.e.LerpToRef(FF._properties.currentColor1, FF._properties.currentColo … [truncated]
-       }))
+       for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
+       return `${rb(bb,Lb)}(${Yb.join(", ")})`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2869` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L116) · [Before (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2869)

```diff
-       FF.colorStep.scaleToRef(cF._scaledUpdateSpeed, cF._scaledColorStep), FF.color.addInPlace(cF._scaledColorStep), FF.color.a < 0 && (FF.color.a = 0)
+       return fb(bb, "int", Lb)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2872-L2875` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L119-L120) · [Before (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2872-L2875)

```diff
-     function gF(FF, cF) {
-       KF.m.GetCurrentGradient(cF._ratio, cF._angularSpeedGradients, ((cF, IF, KF) => {
-         cF !== FF._properties.currentAngularSpeedGradient && (FF._properties.currentAngularSpeed1 = FF._properties.currentAngularSpeed2, FF._properties.currentAngularSpeed2 = IF.getFactor(), FF._properties.currentAngularSpeedGradient = cF), FF.angularSpeed = (0, QF.Lerp)(FF._prop … [truncated]
-       }))
+     function Ab(bb, Lb, Qb, Yb, Hb) {
+       return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `${Gb(bb,Hb)}${Lb} ${Qb} = ${Yb};`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2878-L2879` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L123-L124) · [Before (L2878-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2878-L2879)

```diff
-     function WF(FF, cF) {
-       FF.angle += FF.angularSpeed * cF._scaledUpdateSpeed
+     function Fb(bb, Lb, Qb) {
+       return Vb(bb) ? `var ${Qb}: ${rb(bb,Lb)};` : `${Lb} ${Qb};`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2882-L2883` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L127-L128) · [Before (L2882-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2882-L2883)

```diff
-     function vF(FF, cF) {
-       cF.particleEmitterType.startDirectionFunction(cF._emitterWorldMatrix, FF.direction, FF, cF.isLocal, cF._emitterInverseWorldMatrix)
+     function wb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `const ${Qb}: ${rb(bb,Lb)} = ${Yb};` : `const ${Lb} ${Qb} = ${Yb};`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2886-L2887` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L131-L135) · [Before (L2886-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2886-L2887)

```diff
-     function Fc(FF, cF) {
-       cF.startDirectionFunction(cF._emitterWorldMatrix, FF.direction, FF, cF.isLocal)
+     function Xb(bb, Lb, Qb, Yb, Hb) {
+       if (Vb(bb)) {
+         return `fn ${Qb}(${Yb.map((Lb=>`${Lb.name}: ${rb(bb,Lb.type)}`)).join(", ")}) -> ${rb(bb,Lb)} {${Hb}}`
+       }
+       return `${Lb} ${Qb}(${Yb.map((bb=>`${bb.type} ${bb.name}`)).join(", ")}) {${Hb}}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2891` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L139) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2891)

```diff
-       FF._properties.currentVelocityGradient = cF._velocityGradients[0], FF._properties.currentVelocity1 = FF._properties.currentVelocityGradient.getFactor(), cF._velocityGradients.length > 1 ? FF._properties.currentVelocity2 = cF._velocityGradients[1].getFactor() : FF._propertie … [truncated]
+       return !Lb || Vb(bb) ? "" : `${Lb} `
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2894-L2895` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L142-L143) · [Before (L2894-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2894-L2895)

```diff
-     function Ic(FF, cF) {
-       FF._properties.currentLimitVelocityGradient = cF._limitVelocityGradients[0], FF._properties.currentLimitVelocity1 = FF._properties.currentLimitVelocityGradient.getFactor(), cF._limitVelocityGradients.length > 1 ? FF._properties.currentLimitVelocity2 = cF._limitVelocityGradi … [truncated]
+     function Tb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `attribute ${Lb}: ${rb(bb,Qb)};` : `attribute ${Gb(bb,Yb)}${Qb} ${Lb};`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2898-L2901` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L146-L147) · [Before (L2898-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2898-L2901)

```diff
-     function Kc(FF, cF) {
-       KF.m.GetCurrentGradient(cF._ratio, cF._velocityGradients, ((cF, IF, KF) => {
-         cF !== FF._properties.currentVelocityGradient && (FF._properties.currentVelocity1 = FF._properties.currentVelocity2, FF._properties.currentVelocity2 = IF.getFactor(), FF._properties.currentVelocityGradient = cF), FF._properties.directionScale *= (0, QF.Lerp)(FF._propertie … [truncated]
-       }))
+     function kb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `varying ${Lb}: ${rb(bb,Qb)};` : `varying ${Gb(bb,Yb)}${Qb} ${Lb};`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2904-L2909` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L150-L151) · [Before (L2904-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2904-L2909)

```diff
-     function sc(FF, cF) {
-       KF.m.GetCurrentGradient(cF._ratio, cF._limitVelocityGradients, ((IF, KF, sF) => {
-         IF !== FF._properties.currentLimitVelocityGradient && (FF._properties.currentLimitVelocity1 = FF._properties.currentLimitVelocity2, FF._properties.currentLimitVelocity2 = KF.getFactor(), FF._properties.currentLimitVelocityGradient = IF);
-         const AF = (0, QF.Lerp)(FF._properties.currentLimitVelocity1, FF._properties.currentLimitVelocity2, sF);
-         FF.direction.length() > AF && FF.direction.scaleInPlace(cF.limitVelocityDamping)
-       }))
+     function ib(bb, Lb, Qb) {
+       return Vb(bb) ? `uniform ${Lb}: ${rb(bb,Qb)};` : `uniform ${Qb} ${Lb};`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2913-L2917` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L155) · [Before (L2913-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2913-L2917)

```diff
-       FF.direction.scaleToRef(FF._properties.directionScale, FF._properties.scaledDirection)
-     }
- 
-     function uc(FF, cF) {
-       cF.particleEmitterType.startPositionFunction(cF._emitterWorldMatrix, FF.position, FF, cF.isLocal)
+       return Vb(bb) ? "vertexOutputs.position" : "gl_Position"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2921` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L159) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2921)

```diff
-       cF.startPositionFunction(cF._emitterWorldMatrix, FF.position, FF, cF.isLocal)
+       return Vb(bb) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${Lb}}` : `void main() {${Lb}}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2925` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L163) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2925)

```diff
-       FF._properties.localPosition ? FF._properties.localPosition.vy(FF.position) : FF._properties.localPosition = FF.position.clone(), AF.o.TransformCoordinatesToRef(FF._properties.localPosition, cF._emitterWorldMatrix, FF.position)
+       return Vb(bb) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${Lb}}` : `void main() {${Lb}}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2928-L2929` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L166-L170) · [Before (L2928-L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2928-L2929)

```diff
-     function oc(FF, cF) {
-       cF.isLocal && FF._properties.localPosition ? (FF._properties.localPosition.addInPlace(FF._properties.scaledDirection), AF.o.TransformCoordinatesToRef(FF._properties.localPosition, cF._emitterWorldMatrix, FF.position)) : FF.position.addInPlace(FF._properties.scaledDirection)
+     function sb(bb, Lb, Qb) {
+       if (Vb(bb)) {
+         return [`var ${Lb}Sampler: sampler;`, `var ${Lb}: ${"2dArray"===Qb?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+       }
+       return `uniform highp ${"2dArray"===Qb?"sampler2DArray":"sampler2D"} ${Lb};`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2932-L2933` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L173-L174) · [Before (L2932-L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2932-L2933)

```diff
-     function rc(FF, cF) {
-       FF._properties.currentDragGradient = cF._dragGradients[0], FF._properties.currentDrag1 = FF._properties.currentDragGradient.getFactor(), cF._dragGradients.length > 1 ? FF._properties.currentDrag2 = cF._dragGradients[1].getFactor() : FF._properties.currentDrag2 = FF._propert … [truncated]
+     function xb(bb, Lb, Qb) {
+       return Vb(bb) ? `textureSample(${Lb}, ${Lb}Sampler, ${Qb})` : `texture2D(${Lb}, ${Qb})`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2936-L2941` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L177-L182) · [Before (L2936-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2936-L2941)

```diff
-     function Gc(FF, cF) {
-       KF.m.GetCurrentGradient(cF._ratio, cF._dragGradients, ((cF, IF, KF) => {
-         cF !== FF._properties.currentDragGradient && (FF._properties.currentDrag1 = FF._properties.currentDrag2, FF._properties.currentDrag2 = IF.getFactor(), FF._properties.currentDragGradient = cF);
-         const sF = (0, QF.Lerp)(FF._properties.currentDrag1, FF._properties.currentDrag2, KF);
-         FF._properties.scaledDirection.scaleInPlace(1 - sF)
-       }))
+     function zb(bb, Lb, Qb, Yb, Hb) {
+       if (Vb(bb)) {
+         return `${Hb?"textureSampleLevel":"textureSample"}(${Lb}, ${Lb}Sampler, ${Qb}, ${mb(bb,`round(${Yb})`)}${Hb?`, ${Hb}`:""})`
+       }
+       const Sb = fb(bb, "vec3", Qb, Yb);
+       return Hb ? `textureLod(${Lb}, ${Sb}, ${Hb})` : `texture(${Lb}, ${Sb})`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2944-L2945` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L185-L186) · [Before (L2944-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2944-L2945)

```diff
-     function kc(FF, cF) {
-       FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2 ? (FF._properties.randomNoiseCoordinates1.gIF(Math.random(), Math.random(), Math.random()), FF._properties.randomNoiseCoordinates2.gIF(Math.random(), Math.random(), Math.random())) : (FF._prope … [truncated]
+     function Pb(bb) {
+       return Vb(bb) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2948-L2957` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L189-L193) · [Before (L2948-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2948-L2957)

```diff
-     function Qc(FF, cF) {
-       const IF = cF._noiseTextureData,
-         KF = cF._noiseTextureSize;
-       if (IF && KF && FF._properties.randomNoiseCoordinates1 && FF._properties.randomNoiseCoordinates2) {
-         const sF = cF._fetchR(FF._properties.randomNoiseCoordinates1.x, FF._properties.randomNoiseCoordinates1.y, KF.width, KF.height, IF),
-           uF = cF._fetchR(FF._properties.randomNoiseCoordinates1.z, FF._properties.randomNoiseCoordinates2.x, KF.width, KF.height, IF),
-           iF = cF._fetchR(FF._properties.randomNoiseCoordinates2.y, FF._properties.randomNoiseCoordinates2.z, KF.width, KF.height, IF),
-           bF = AF.l.vY[0],
-           oF = AF.l.vY[1];
-         bF.gIF((2 * sF - 1) * cF.noiseStrength.x, (2 * uF - 1) * cF.noiseStrength.y, (2 * iF - 1) * cF.noiseStrength.z), bF.scaleToRef(cF._tempScaledUpdateSpeed, oF), FF.direction.addInPlace(oF)
+     function gb(bb) {
+       return Vb(bb) ? {
+         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
+       } : {
+         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2962` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L198) · [Before (L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2962)

```diff
-       cF.gravity.scaleToRef(cF._tempScaledUpdateSpeed, cF._scaledGravity), FF.direction.addInPlace(cF._scaledGravity)
+       return Vb(bb) ? `vertexInputs.${Lb}` : Lb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2966` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L202) · [Before (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2966)

```diff
-       FF.size = (0, QF.RandomRange)(cF.minSize, cF.maxSize), FF.scale.gIF((0, QF.RandomRange)(cF.minScaleX, cF.maxScaleX), (0, QF.RandomRange)(cF.minScaleY, cF.maxScaleY))
+       return Vb(bb) ? `vertexOutputs.${Lb}` : Lb
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2970` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L206) · [Before (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2970)

```diff
-       FF._properties.currentSizeGradient = cF._sizeGradients[0], FF._properties.currentSize1 = FF._properties.currentSizeGradient.getFactor(), FF.size = FF._properties.currentSize1, cF._sizeGradients.length > 1 ? FF._properties.currentSize2 = cF._sizeGradients[1].getFactor() : FF … [truncated]
+       return Vb(bb) ? `fragmentInputs.${Lb}` : Lb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2974-L2979` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L210) · [Before (L2974-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2974-L2979)

```diff
-       const IF = cF._actualFrame / cF.targetStopDuration;
-       KF.m.GetCurrentGradient(IF, cF._startSizeGradients, ((IF, KF, sF) => {
-         IF !== cF._currentStartSizeGradient && (cF._currentStartSize1 = cF._currentStartSize2, cF._currentStartSize2 = KF.getFactor(), cF._currentStartSizeGradient = IF);
-         const AF = (0, QF.Lerp)(cF._currentStartSize1, cF._currentStartSize2, sF);
-         FF.scale.scaleInPlace(AF)
-       }))
+       return Vb(bb) ? `uniforms.${Lb}` : Lb
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2982-L2985` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L213-L214) · [Before (L2982-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2982-L2985)

```diff
-     function Sc(FF, cF) {
-       KF.m.GetCurrentGradient(cF._ratio, cF._sizeGradients, ((cF, IF, KF) => {
-         cF !== FF._properties.currentSizeGradient && (FF._properties.currentSize1 = FF._properties.currentSize2, FF._properties.currentSize2 = IF.getFactor(), FF._properties.currentSizeGradient = cF), FF.size = (0, QF.Lerp)(FF._properties.currentSize1, FF._properties.currentSize2 … [truncated]
-       }))
+     function Mb(bb, Lb, Qb) {
+       return Vb(bb) ? `frame.${Lb}` : Qb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2988-L2989` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L217-L218) · [Before (L2988-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2988-L2989)

```diff
-     function Vc(FF, cF) {
-       FF.remapData = new AF.r(0, 1, 0, 1)
+     function ob(bb) {
+       return Vb(bb) ? "scene.vEyePosition" : "vEyePosition"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2992-L3001` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L221-L222) · [Before (L2992-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L2992-L3001)

```diff
-     function tc(FF, cF) {
-       cF._colorRemapGradients && cF._colorRemapGradients.length > 0 && KF.m.GetCurrentGradient(cF._ratio, cF._colorRemapGradients, ((cF, IF, KF) => {
-         const sF = (0, QF.Lerp)(cF.factor1, IF.factor1, KF),
-           AF = (0, QF.Lerp)(cF.factor2, IF.factor2, KF);
-         FF.remapData.x = sF, FF.remapData.y = AF - sF
-       })), cF._alphaRemapGradients && cF._alphaRemapGradients.length > 0 && KF.m.GetCurrentGradient(cF._ratio, cF._alphaRemapGradients, ((cF, IF, KF) => {
-         const sF = (0, QF.Lerp)(cF.factor1, IF.factor1, KF),
-           AF = (0, QF.Lerp)(cF.factor2, IF.factor2, KF);
-         FF.remapData.z = sF, FF.remapData.w = AF - sF
-       }))
+     function jb(bb) {
+       return Vb(bb) ? "mesh.visibility" : "visibility"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3004-L3013` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L225-L226) · [Before (L3004-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3004-L3013)

```diff
-     function Rc(FF, cF) {
-       const IF = (0, QF.Clamp)(cF._actualFrame / cF.targetStopDuration);
-       KF.m.GetCurrentGradient(IF, cF._lifeTimeGradients, ((cF, KF) => {
-         const sF = cF,
-           AF = KF,
-           uF = sF.getFactor(),
-           iF = AF.getFactor(),
-           bF = (IF - sF.gradient) / (AF.gradient - sF.gradient);
-         FF.lifeTime = (0, QF.Lerp)(uF, iF, bF)
-       })), cF._emitPower = (0, QF.RandomRange)(cF.minEmitPower, cF.maxEmitPower)
+     function Ib(bb) {
+       return Vb(bb) ? "fragmentInputs.position" : "gl_FragCoord"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3016-L3017` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L229-L230) · [Before (L3016-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3016-L3017)

```diff
-     function pc(FF, cF) {
-       FF.lifeTime = (0, QF.RandomRange)(cF.minLifeTime, cF.maxLifeTime), cF._emitPower = (0, QF.RandomRange)(cF.minEmitPower, cF.maxEmitPower)
+     function Eb(bb) {
+       return Vb(bb) ? "fragmentOutputs.color" : "gl_FragColor"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3021` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L234) · [Before (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3021)

```diff
-       0 === cF._emitPower ? (FF._properties.initialDirection ? FF._properties.initialDirection.vy(FF.direction) : FF._properties.initialDirection = FF.direction.clone(), FF.direction.set(0, 0, 0)) : (FF._properties.initialDirection = null, FF.direction.scaleInPlace(cF._emitPower) … [truncated]
+       return Vb(bb) ? `dpdx(${Lb})` : `dFdx(${Lb})`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3025` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L238) · [Before (L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3025)

```diff
-       FF.angularSpeed = (0, QF.RandomRange)(cF.minAngularSpeed, cF.maxAngularSpeed), FF.angle = (0, QF.RandomRange)(cF.minInitialRotation, cF.maxInitialRotation)
+       return Vb(bb) ? `dpdy(${Lb})` : `dFdy(${Lb})`
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3029` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L242) · [Before (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3029)

```diff
-       FF._properties.currentAngularSpeedGradient = cF._angularSpeedGradients[0], FF.angularSpeed = FF._properties.currentAngularSpeedGradient.getFactor(), FF._properties.currentAngularSpeed1 = FF.angularSpeed, cF._angularSpeedGradients.length > 1 ? FF._properties.currentAngularSp … [truncated]
+       return Vb(bb) ? `inverseSqrt(${Lb})` : `inversesqrt(${Lb})`
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3032-L3033` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L245-L246) · [Before (L3032-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3032-L3033)

```diff
-     function Dc(FF, cF) {
-       FF._properties.initialStartSpriteCellId = cF.startSpriteCellID, FF._properties.initialEndSpriteCellId = cF.endSpriteCellID, FF._properties.initialSpriteCellLoop = cF.spriteCellLoop
+     function tb(bb, Lb, Qb, Yb) {
+       return Vb(bb) ? `select(${Yb}, ${Qb}, ${Lb})` : `((${Lb}) ? (${Qb}) : (${Yb}))`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3036-L3037` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L249-L250) · [Before (L3036-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3036-L3037)

```diff
-     function Lc(FF, cF) {
-       FF.previousItem = cF.previousItem, FF.nextItem = cF, cF.previousItem && (cF.previousItem.nextItem = FF), cF.previousItem = FF
+     function Cb(bb, Lb, Qb) {
+       return Vb(bb) ? `((${Lb}) - (${Qb}) * floor((${Lb}) / (${Qb})))` : `mod(${Lb}, ${Qb})`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3040-L3041` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L253-L254) · [Before (L3040-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3040-L3041)

```diff
-     function Cc(FF, cF) {
-       FF.previousItem = cF, FF.nextItem = cF.nextItem, cF.nextItem && (cF.nextItem.previousItem = FF), cF.nextItem = FF
+     function qb(bb, Lb, Qb) {
+       return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.a);` : `${Lb}.rgb = ${Qb};`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3044-L3822` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L257-L258) · [Before (L3044-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3044-L3822)

```diff
-     function xc(FF) {
-       FF.previousItem && (FF.previousItem.nextItem = FF.nextItem), FF.nextItem && (FF.nextItem.previousItem = FF.previousItem)
-     }
-     var ac = IF(43842);
-     class qc extends pF {
-       get startDirectionFunction() {
-         return this._startDirectionFunction
-       }
-       set startDirectionFunction(FF) {
-         this._startDirectionFunction !== FF && (this._startDirectionFunction = FF, this._directionCreation.process = FF ? Fc : vF)
-       }
-       get startPositionFunction() {
-         return this._startPositionFunction
-       }
-       set startPositionFunction(FF) {
-         this._startPositionFunction !== FF && (this._startPositionFunction = FF, this._positionCreation.process = FF ? ic : uc)
- ... (763 more removed lines; see GitHub link above)
+     function ub(bb, Lb, Qb) {
+       return Vb(bb) ? `${Lb} = vec4f(${Lb}.rgb * (${Qb}), ${Lb}.a);` : `${Lb}.rgb *= ${Qb};`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L3824-L4228` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L260-L262) · [Before (L3824-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L3824-L4228)

```diff
-     const nc = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationC … [truncated]
-     class Zc extends qc {
-       constructor() {
-         super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metad … [truncated]
-           if (!this._subEmitters || 0 === this._subEmitters.length) return;
-           const cF = Math.floor(Math.random() * this._subEmitters.length);
-           for (const IF of this._subEmitters[cF])
-             if (1 === IF.type) {
-               const cF = IF.clone();
-               FF._inheritParticleInfoToSubEmitter(cF), cF.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(cF.particleSystem), cF.particleSystem.start()
-             }
-         }
-       }
-       get source() {
-         return this._source
-       }
- ... (389 more removed lines; see GitHub link above)
+ 
+     function cb(bb, Lb, Qb) {
+       return Vb(bb) ? `${Lb} = vec4f(${Qb}, ${Lb}.w);` : `${Lb}.xyz = ${Qb};`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4234-L4237` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L265-L267) · [Before (L4234-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L4234-L4237)

```diff
-   56466: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       SkyMaterial: () => VF,
-       _MaxColorValueForRenderTarget: () => SF
+   44028: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4239-L4255` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L269-L271) · [Before (L4239-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L4239-L4255)

```diff
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(43481),
-       uF = IF(40068),
-       iF = IF(43749),
-       bF = IF(43813),
-       oF = IF(56429),
-       rF = IF(44528),
-       GF = IF(43543),
-       kF = IF(40111),
-       QF = IF(43837),
-       YF = IF(43815),
-       zF = IF(43805),
-       BF = IF(43798);
-     class JF extends iF.b {
-       constructor() {
- ... (1 more removed lines; see GitHub link above)
+     class Yb {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersRepository : Yb.ShadersRepositoryWGSL
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4257-L4266` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L273-L277) · [Before (L4257-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L4257-L4266)

```diff
-     }
- 
-     function SF(FF) {
-       switch (FF) {
-         case oF.c.TEXTURETYPE_HALF_FLOAT:
-           return 65504;
-         case oF.c.TEXTURETYPE_FLOAT:
-           return 3e38;
-         default:
-           return 1
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersStore : Yb.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.IncludesShadersStore : Yb.IncludesShadersStoreWGSL
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4269-L4594` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/302.js#L280) · [Before (L4269-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/302.js#L4269-L4594)

```diff
-     let VF = (() => {
-       var FF;
-       let cF, iF, oF, kF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF = bF.c,
-         qF = [],
-         PF = [],
-         TF = [],
-         dF = [],
-         XF = [],
-         yF = [],
-         lF = [],
-         HF = [],
-         OF = [],
-         UF = [],
-         hF = [],
-         mF = [],
-         nF = [],
- ... (310 more removed lines; see GitHub link above)
+     Yb.ShadersRepository = "src/Shaders/", Yb.ShadersStore = {}, Yb.IncludesShadersStore = {}, Yb.ShadersRepositoryWGSL = "src/ShadersWGSL/", Yb.ShadersStoreWGSL = {}, Yb.IncludesShadersStoreWGSL = {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   44461: (FF, cF, IF) => {
+   45164: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L6-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L6-L256) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L6)

```diff
-       b: () => uF,
+       noaDevTools: () => Fb
+     });
+     var Yb = Qb(41008),
+       Vb = Qb(40994),
+       Hb = Qb(2962),
+       Sb = Qb(2169),
+       rb = Qb(44961);
+ 
+     function fb(bb) {
+       const {
+         eF: Lb
+       } = bb, Qb = Lb.engine, Yb = {
+         width: Qb.getRenderWidth(),
+         height: Qb.getRenderHeight()
+       };
+       return {
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L8` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L258) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L8)

```diff
-       g: () => oF
+       i: () => fb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L10-L24` → after: `L260-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L260-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L260-L299) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L10-L24)

```diff
-     var KF, sF = IF(40104),
-       AF = IF(40071);
-     ! function(FF) {
-       FF[FF.CW = 0] = "CW", FF[FF.CCW = 1] = "CCW"
-     }(KF || (KF = {}));
-     class uF {
-       static Interpolate(FF, cF, IF, KF, sF) {
-         if (0 === FF) return 0;
-         const AF = 1 - 3 * KF + 3 * cF,
-           uF = 3 * KF - 6 * cF,
-           iF = 3 * cF;
-         let bF = FF;
-         for (let oF = 0; oF < 5; oF++) {
-           const cF = bF * bF;
-           bF -= (AF * (cF * bF) + uF * cF + iF * bF - FF) * (1 / (3 * AF * cF + 2 * uF * bF + iF)), bF = Math.min(1, Math.max(0, bF))
+     var Yb = Qb(2184);
+     const Vb = 33177600,
+       Hb = 3e4;
+     let Sb = !1;
+ 
+     function rb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: rb = 1,
+         type: fb = "image/png",
+         quality: mb
+       } = Yb;
+       return bb.zF() ? Sb ? Promise.reject(new Error("A screenshot is already being taken")) : (Sb = !0, new Promise(((Yb, Ab) => {
+         let Fb, wb = 2,
+           Xb = null;
+         const Gb = () => {
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L26-L72` → after: `L301-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L301-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L301-L388) · [Before (L26-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L26-L72)

```diff
-         return 3 * Math.pow(1 - bF, 2) * bF * IF + 3 * (1 - bF) * Math.pow(bF, 2) * sF + Math.pow(bF, 3)
-       }
-     }
-     class iF {
-       constructor(FF) {
-         this._radians = FF, this._radians < 0 && (this._radians += 2 * Math.PI)
-       }
-       degrees() {
-         return 180 * this._radians / Math.PI
-       }
-       radians() {
-         return this._radians
-       }
-       static BetweenTwoPoints(FF, cF) {
-         const IF = cF.subtract(FF),
-           KF = Math.atan2(IF.y, IF.x);
- ... (31 more removed lines; see GitHub link above)
+         Xb = bb.onFrameDrawn((() => {
+           if (wb--, wb > 0) return;
+           const {
+             canvas: Lb
+           } = bb, Qb = {
+             width: Lb.width,
+             height: Lb.height
+           };
+           try {
+             "toBlob" in Lb ? Lb.toBlob((bb => {
+               bb ? Yb({
+                 blob: bb,
+                 ...Qb
+               }) : Ab(new Error("The canvas gave no image"))
+             }), fb, mb) : Lb.convertToBlob({
+               type: fb,
+ ... (72 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L76-L93` → after: `L392-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L392-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L392-L408) · [Before (L76-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L76-L93)

```diff
-         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new AF.n(FF, cF))
-       }
-       addLineTo(FF, cF) {
-         if (this.closed) return this;
-         const IF = new AF.n(FF, cF),
-           KF = this._points[this._points.length - 1];
-         return this._points.push(IF), this._length += IF.subtract(KF).length(), this
-       }
-       addArcTo(FF, cF, IF, KF) {
-         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const uF = this._points[this._points.length - 1],
-           iF = new AF.n(FF, cF),
-           oF = new AF.n(IF, KF),
-           rF = new bF(uF, iF, oF);
-         let GF = rF.angle.radians() / sF;
- ... (2 more removed lines; see GitHub link above)
+         this.aF = bb, this.engine = Lb, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(bb, Lb) {
+         if (!Lb) return;
+         const Qb = Lb.getProjectionMatrix().m,
+           Sb = 0 === Hb && 0 === Qb[15],
+           rb = Lb.globalPosition,
+           {
+             engine: mb
+           } = this,
+           Ab = Sb ? (0, Vb.e)(Qb, mb.getRenderWidth(), mb.getRenderHeight()) : 0;
+         rb.x === this.eyeX && rb.y === this.eyeY && rb.z === this.eyeZ && Ab === this.focalPx && Sb === this.culling || (this.epoch++, this.eyeX = rb.x, this.eyeY = rb.y, this.eyeZ = rb.z, this.focalPx = Ab, this.culling = Sb);
+         const {
+           epoch: Fb,
+           range: wb
+         } = this, Xb = this.aF / 2, Gb = Xb * Math.sqrt(3), Tb = bb.data, kb = bb.length;
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L95-L97` → after: `L410-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L410-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L410-L434) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L95-L97)

```diff
-           const FF = Math.cos(kF) * rF.radius + rF.centerPoint.x,
-             cF = Math.sin(kF) * rF.radius + rF.centerPoint.y;
-           this.addLineTo(FF, cF), kF += GF
+           const bb = Tb[Hb],
+             Lb = bb._noaFaceGroups;
+           if (Lb && (bb._noaFaceEpoch !== Fb || bb._noaFaceMaterial !== bb.material)) {
+             bb._noaFaceEpoch = Fb, bb._noaFaceMaterial = bb.material;
+             const Qb = bb.bC,
+               Hb = Qb && 1 === Qb.length ? Qb[0] : null;
+             let mb = -1;
+             if (Sb && Hb && (0, Yb.x)(bb.material)) {
+               const Qb = bb.position,
+                 Yb = rb.x - Qb.x,
+                 Hb = rb.y - Qb.y,
+                 Sb = rb.z - Qb.z,
+                 fb = Yb - Xb,
+                 Fb = Hb - Xb,
+                 wb = Sb - Xb,
+                 Tb = Math.sqrt(fb * fb + Fb * Fb + wb * wb) + Gb;
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L99-L110` → after: `L436-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L436-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L436-L476) · [Before (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L99-L110)

```diff
-         return this
-       }
-       addQuadraticCurveTo(FF, cF, IF, KF) {
-         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
-         if (this.closed) return this;
-         const AF = (FF, cF, IF, KF) => (1 - FF) * (1 - FF) * cF + 2 * FF * (1 - FF) * IF + FF * FF * KF,
-           uF = this._points[this._points.length - 1];
-         for (let iF = 0; iF <= sF; iF++) {
-           const bF = iF / sF,
-             oF = AF(bF, uF.x, FF, IF),
-             rF = AF(bF, uF.y, cF, KF);
-           this.addLineTo(oF, rF)
+         bb.length = ib
+       }
+     }
+   },
+   40994: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => fb,
+       i: () => rb
+     });
+     const Yb = new WeakSet;
+     let Vb = 0;
+     const Hb = new Set;
+ 
+     function Sb(bb, Lb) {
+       bb._data = Lb
+     }
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L112-L146` → after: `L478-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L478-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L478-L557) · [Before (L112-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L112-L146)

```diff
-         return this
-       }
-       addBezierCurveTo(FF, cF, IF, KF, sF, AF) {
-         let uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
-         if (this.closed) return this;
-         const iF = (FF, cF, IF, KF, sF) => (1 - FF) * (1 - FF) * (1 - FF) * cF + 3 * FF * (1 - FF) * (1 - FF) * IF + 3 * FF * FF * (1 - FF) * KF + FF * FF * FF * sF,
-           bF = this._points[this._points.length - 1];
-         for (let oF = 0; oF <= uF; oF++) {
-           const rF = oF / uF,
-             GF = iF(rF, bF.x, FF, IF, sF),
-             kF = iF(rF, bF.y, cF, KF, AF);
-           this.addLineTo(GF, kF)
-         }
-         return this
-       }
-       isPointInside(FF) {
- ... (19 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function mb(bb) {
+       const Lb = bb.getBuffer();
+       if (!Lb || !(Lb.capacity > 0)) return;
+       const Qb = bb._engine,
+         Yb = new Uint8Array(Lb.capacity);
+       Qb.bindArrayBuffer(Lb), Qb._gl.getBufferSubData(Qb._gl.ARRAY_BUFFER, 0, Yb), Qb._resetVertexBufferBinding(), Sb(bb, Yb)
+     }
+   },
+   40999: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb,
+       g: () => Hb,
+       j: () => fb,
+ ... (64 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L408` → after: `L561-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L561-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/303.js#L561-L604) · [Before (L150-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/303.js#L150-L408)

```diff
-       }
-       close() {
-         return this.closed = !0, this
-       }
-       length() {
-         let FF = this._length;
-         if (this.closed) {
-           const cF = this._points[this._points.length - 1];
-           FF += this._points[0].subtract(cF).length()
-         }
-         return FF
-       }
-       area() {
-         const FF = this._points.length;
-         let cF = 0;
-         for (let IF = FF - 1, KF = 0; KF < FF; IF = KF++) cF += this._points[IF].x * this._points[KF].y - this._points[KF].x * this._points[IF].y;
- ... (243 more removed lines; see GitHub link above)
+       })(),
+       wb = [];
+ 
+     function Xb(bb, Lb) {
+       const Qb = Yb.j[Lb];
+       return bb[Qb + 1] - bb[Qb]
+     }
+ 
+     function Gb(bb, Lb, Qb) {
+       let Vb = 0;
+       for (let Sb = 0; Sb < Yb.m; Sb++) Xb(bb, Sb) > 0 && (Vb |= 1 << Sb);
+       if (0 === (Lb &= Vb)) return 0;
+       if (Lb === Vb) return Qb[0] = 0, Qb[1] = bb[Yb.g], 1;
+       let Hb = null,
+         rb = 1 / 0;
+       for (const mb of function(bb) {
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304];
+ export const ids = [304, 305];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L67` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L4) · [Before (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L67)

```diff
-   41843: (FF, cF, IF) => {
-     var KF = {
-       "./cape_cow_cream.png": 29825,
-       "./cape_cow_normal.png": 29832,
-       "./cape_creator_level1.png": 29836,
-       "./cape_creator_level2.png": 29845,
-       "./cape_creator_level3.png": 29852,
-       "./cape_gift.png": 29857,
-       "./cape_none.png": 29860,
-       "./cape_pig.png": 29865,
-       "./cape_sheep.png": 29868,
-       "./cape_super.png": 29875,
-       "./cape_super_inverted.png": 29880,
-       "./cape_youtuber.png": 29885
-     };
- 
- ... (48 more removed lines; see GitHub link above)
+   44444: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L70` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L7) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L70)

```diff
-       f: () => KF
+       e: () => wb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L72-L225` → after: `L9-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L9-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L9-L96) · [Before (L72-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L72-L225)

```diff
-     const KF = 130,
-       sF = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (138 more removed lines; see GitHub link above)
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(40749),
+       rb = Qb(44450),
+       fb = Qb(44415),
+       mb = Qb(40674);
+     let Ab = (() => {
+         var bb;
+         let Lb, Qb, fb = rb.e,
+           mb = [],
+           Ab = [],
+           Fb = [],
+           wb = [];
+         return bb = class extends fb {
+           constructor(bb, Lb, Qb, Vb) {
+ ... (72 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L227` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L98) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L227)

```diff
-   42180: (FF, cF, IF) => {
+   41345: (bb, Lb, Qb) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L229-L232` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L100) · [Before (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L229-L232)

```diff
-       e: () => iF,
-       i: () => oF,
-       l: () => bF,
-       m: () => GF
+       c: () => Vb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L234-L237` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L102) · [Before (L234-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L234-L237)

```diff
-     var KF = IF(147),
-       sF = IF(3444),
-       AF = IF(42186);
-     const uF = ["hat", "head"];
+     var Yb = Qb(41349);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L239-L283` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L104-L107) · [Before (L239-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L239-L283)

```diff
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-         this.random = FF, this.pose = {
-           pos: [0, 0, 0],
-           yaw: 0,
-           mode: "flying",
-           seated: !1,
-           moving: !1,
-           clip: void 0
-         }, this.TB = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
-       }
-       step(FF) {
-         var cF;
-         const {
-           feet: IF,
-           heading: KF,
- ... (29 more removed lines; see GitHub link above)
+       static GetPlanes(bb) {
+         const Lb = [];
+         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         return Vb.GetPlanesToRef(bb, Lb), Lb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L285-L286` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L109-L111) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L285-L286)

```diff
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L288-L289` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L113-L115) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L288-L289)

```diff
-       tricking(FF) {
-         return void 0 !== FF.trick && this.trickS < FF.trick.lengthS
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L291-L307` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L117-L139) · [Before (L291-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L291-L307)

```diff
-       stepTrick(FF, cF, IF) {
-         var KF;
-         this.trickS += IF;
-         const {
-           trick: sF
-         } = FF;
-         sF && void 0 !== (null === (KF = FF.clips) || void 0 === KF ? void 0 : KF.trick) && cF && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(sF)), this.untilTrickS -= IF, this.untilTrickS <= 0 && !this.tricking(FF) && (this.trickS = 0, this.untilTrickS = … [truncated]
-       }
-       trickGap(FF) {
-         let {
-           minGapS: cF,
-           maxGapS: IF
-         } = FF;
-         return cF + (IF - cF) * this.random()
-       }
-       sF(FF, cF) {
- ... (1 more removed lines; see GitHub link above)
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
+       }
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
+       }
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
+       }
+       static GetBottomPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L340` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L143) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L340)

```diff
-   41905: (FF, cF, IF) => {
+   41349: (bb, Lb, Qb) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L342` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L145) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L342)

```diff
-       d: () => uF
+       e: () => Vb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L344-L350` → after: `L147-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L147-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L147-L224) · [Before (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L344-L350)

```diff
-     var KF = IF(462),
-       sF = IF.n(KF);
-     const AF = [0, 0, 0];
- 
-     function uF(FF, cF, IF, KF, uF, iF) {
-       const bF = KF ? FF.cameraRotationOffset : sF().ZERO;
-       sF().set(AF, uF[0], uF[1], 0), sF().RB(AF, AF, sF().ZERO, FF.CG + FF.LB[2] + bF[2]), sF().VB(AF, AF, sF().ZERO, IF + FF.LB[0] + bF[0]), sF().tB(AF, AF, sF().ZERO, cF + FF.LB[1] + bF[1]), sF().add(iF, iF, AF)
+     var Yb = Qb(40628);
+     class Vb {
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+       }
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let bb = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L353` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L228) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L353)

```diff
-   42152: (FF, cF, IF) => {
+   41678: (bb, Lb, Qb) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L355` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L230) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L355)

```diff
-       c: () => AF
+       e: () => Yb
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L357-L365` → after: `L232-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L232-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L232-L244) · [Before (L357-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L357-L365)

```diff
-     var KF = IF(40068),
-       sF = IF(40846);
- 
-     function AF(FF, cF) {
-       var IF;
-       FF.blendMode = cF.blendMode, FF.minLifeTime = cF.minLifeTime, FF.maxLifeTime = cF.maxLifeTime, FF.minSize = cF.minSize, FF.maxSize = cF.maxSize, FF.minEmitPower = cF.minEmitPower, FF.maxEmitPower = cF.maxEmitPower;
-       const AF = null !== (IF = cF.gravity) && void 0 !== IF ? IF : [0, 0, 0];
-       FF.gravity = new KF.vY(AF[0], AF[1], AF[2]);
-       for (const KF of cF.colorGradients) FF.addColorGradient(KF.timeFraction, (0, sF.h)(KF.minColor), KF.maxColor ? (0, sF.h)(KF.maxColor) : void 0)
+     class Yb {
+       constructor(bb, Lb, Qb, Yb) {
+         this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
+       }
+       toGlobal(bb, Lb) {
+         return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
+       }
+       toGlobalToRef(bb, Lb, Qb) {
+         return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
+       }
+       clone() {
+         return new Yb(this.x, this.y, this.width, this.height)
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L368` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L247) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L368)

```diff
-   41776: (FF, cF, IF) => {
+   42357: (bb, Lb, Qb) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L370-L375` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L249) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L370-L375)

```diff
-       d: () => tF,
-       g: () => fF,
-       i: () => pF,
-       k: () => eF,
-       l: () => DF,
-       p: () => VF
+       d: () => Hb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L377-L434` → after: `L251-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L251-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L251-L282) · [Before (L377-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L377-L434)

```diff
-     var KF = IF(440),
-       sF = IF(41787),
-       AF = IF(4412),
-       uF = IF(4414),
-       iF = IF(41783),
-       bF = IF(41785),
-       oF = IF(26),
-       rF = IF(128),
-       GF = IF(4569),
-       kF = IF(120),
-       QF = IF(804),
-       YF = IF(49),
-       zF = IF(980),
-       BF = IF(5349),
-       JF = IF(789);
-     const SF = {
- ... (42 more removed lines; see GitHub link above)
+     var Yb = Qb(42366);
+     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
+       ...bb
+     } : null : bb.clone(Lb) : null;
+     class Hb {
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+           const Lb = [];
+           do {
+             const Qb = Object.getOwnPropertyNames(bb);
+             for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
+           } while (bb = Object.getPrototypeOf(bb));
+           return Lb
+         }(bb);
+         for (const mb of rb) {
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L436-L439` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L284) · [Before (L436-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L436-L439)

```diff
-             const FF = (0, sF.b)(BF);
-             (0, kF.setWebGpuFallbackReason)(FF ? SF[FF] : rF);
-             const cF = null === BF || void 0 === BF ? void 0 : BF.fallbackReason;
-             return "string" === typeof cF ? (console.warn(`Lite could not start, falling back to WebGL: ${String(BF)}`), cF) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", BF), "it failed to start (see the console)")
+             Yb.d.Warn(fb.message)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L441-L452` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L286) · [Before (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L441-L452)

```diff
-         }(FF, cF, "setting" === IF.source, IF.choice);
-         if ("lite" === IF.choice && YF.g.setItem(JF.C, "string" === typeof iF), "string" !== typeof iF) return oF.c.followGameGpu((0, QF.j)(), iF.sampleCount > 1), (0, kF.setWebGpuFallbackReason)("none"), (0, uF.o)(IF), (0, AF.x)(iF), {
-           lite: iF
-         };
-         rF = (0, uF.c)(IF.choice, [iF]), FF.replaceWith(FF.cloneNode(!1))
-       } else "lite" === IF.requested ? (0, kF.setWebGpuFallbackReason)("load_failed") : "default" === IF.source && cF.webGpuDefaultOffReason ? (0, kF.setWebGpuFallbackReason)(cF.webGpuDefaultOffReason) : (0, kF.setWebGpuFallbackReason)("not_requested");
-       return (0, uF.o)({
-         ...IF,
-         choice: "webgl2",
-         fallbackReason: rF
-       }), oF.c.followGameGpu(null), {
-         lite: null
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L455` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L289-L290) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L455)

```diff
- 
+   },
+   41507: (bb, Lb, Qb) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L457-L476` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L292-L294) · [Before (L457-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L457-L476)

```diff
-       return Promise.all([IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(325), IF.e(340), IF.e(324), IF.e(318), IF.e(319), IF.e(302), IF.e(0)]).then((() => IF(56379)))
-     }
-     async function pF() {
-       return (await RF()).createSceneParticleSystem
-     }
-     async function fF() {
-       Promise.all([IF.e(315), IF.e(656)]).then((() => IF(56460))).then((FF => {
-         FF.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [FF, cF] = await Promise.all([RF(), Promise.all([IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(325), IF.e(340), IF.e(324), IF.e(318), IF.e(319), IF.e(302), IF.e(0)]).then((() => IF(56466))), Promise.all([IF.e(315), IF.e(3 … [truncated]
-       return (0, iF.g)(cF.SkyMaterial), FF.default
-     }
- 
-     function MF(FF) {
-       return "lite" === (0, uF.l)((0, uF.h)(FF, !1)).choice && (0, kF.getWebGpuSupported)() && !YF.g.getItem(JF.C)
-     }
- ... (4 more removed lines; see GitHub link above)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L490-L507` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L298-L299) · [Before (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L490-L507)

```diff
-       e: () => iF,
-       g: () => uF
-     });
-     var KF = IF(26),
-       sF = IF(36367),
-       AF = IF(4569);
- 
-     function uF(FF) {
-       var cF;
-       return null !== (cF = FF.parentElement) && void 0 !== cF ? cF : FF
-     }
- 
-     function iF(FF, cF) {
-       if (FF.clientWidth <= 0 || FF.clientHeight <= 0 || sF.d.isHeld()) return null;
-       const IF = (0, AF.o)(),
-         [uF, iF] = cF.size(IF);
- ... (2 more removed lines; see GitHub link above)
+       b: () => Yb
+     })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L509` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L301) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L509)

```diff
-   41909: (FF, cF, IF) => {
+   42366: (bb, Lb, Qb) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L511-L512` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L303) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L511-L512)

```diff
-       b: () => KF,
-       e: () => sF
+       d: () => Yb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L514-L518` → after: `L305-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L305-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L305-L356) · [Before (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L514-L518)

```diff
-     const KF = 2.2;
- 
-     function sF(FF) {
-       let cF = 0;
-       return FF > 5 && (cF = .12 * Math.min(FF - 5, 15), FF > 20 && (cF += .01 * (FF - 20))), 1.4 + cF
+     class Yb {
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+         if (!Qb || !Yb.MessageLimitReached) return;
+         const Vb = this._Levels[Lb];
+         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
+       }
+       static _AddLogEntry(bb) {
+ ... (36 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L521-L531` → after: `L372-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L372-L381) · [Before (L521-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L521-L531)

```diff
-   41903: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF,
-       g: () => bF,
-       i: () => uF,
-       j: () => BF,
-       m: () => YF,
-       o: () => oF,
-       q: () => GF,
-       s: () => rF,
-       v: () => zF
+   68027: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       CreateScreenshot: () => Ob,
+       CreateScreenshotAsync: () => Bb,
+       CreateScreenshotForFrameGraphAsync: () => qb,
+       CreateScreenshotUsingRenderTarget: () => tb,
+       CreateScreenshotUsingRenderTargetAsync: () => Cb,
+       CreateScreenshotWithResizeAsync: () => hb,
+       RegisterScreenshotTools: () => Wb,
+       ScreenshotTools: () => cb
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L533-L608` → after: `L383-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L383-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L383-L417) · [Before (L533-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L533-L608)

```diff
-     var KF = IF(40068),
-       sF = IF(40360),
-       AF = IF(41905);
-     const uF = 0,
-       iF = 1,
-       bF = 18;
- 
-     function oF(FF) {
-       return !1 !== FF && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
-     }
- 
-     function rF(FF, cF) {
-       return null !== FF && void 0 !== FF ? FF : cF
-     }
- 
-     function GF(FF, cF, IF) {
- ... (60 more removed lines; see GitHub link above)
+     var Yb = Qb(44671),
+       Vb = Qb(57432),
+       Hb = Qb(57417),
+       Sb = Qb(44202),
+       rb = Qb(57420),
+       fb = Qb(40647),
+       mb = Qb(40628);
+     class Ab extends rb.f {
+       static _GetDefines(bb) {
+         if (!bb) return null;
+         return bb.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
+       }
+       _gatherImports(bb, Lb) {
+         bb ? (this._webGPUReady = !0, Lb.push(Promise.all([Qb.e(735).then((() => Qb(68267))), Qb.e(736).then((() => Qb(68272)))]))) : Lb.push(Promise.all([Qb.e(737).then((() => Qb(68275))), Qb.e(738).then((() => Qb(68282)))]))
+       }
+       constructor(bb) {
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L610-L616` → after: `L419-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L419-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L419-L449) · [Before (L610-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L610-L616)

```diff
- 
-     function BF(FF, cF) {
-       const {
-         mesh: IF,
-         offset: KF
-       } = FF.dD.YsF(cF), AF = FF.dD.fFF(cF).ZFF, uF = AF[0] + KF[0], iF = AF[1] + KF[1], bF = AF[2] + KF[2];
-       (0, sF.r)(IF, uF, iF, bF)
+     Ab.VertexUrl = "fxaa", Ab.FragmentUrl = "fxaa", Ab.Uniforms = ["texelSize"];
+     class Fb extends Hb.d {
+       getClassName() {
+         return "FxaaPostProcess"
+       }
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Vb = arguments.length > 3 ? arguments[3] : void 0,
+           Hb = arguments.length > 4 ? arguments[4] : void 0,
+           Sb = arguments.length > 5 ? arguments[5] : void 0,
+           rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         const fb = {
+           uniforms: Ab.Uniforms,
+           size: "number" === typeof Lb ? Lb : void 0,
+           camera: Qb,
+           samplingMode: Vb || Yb.f.BILINEAR_SAMPLINGMODE,
+ ... (15 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L618-L640` → after: `L451-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L451-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L451-L476) · [Before (L618-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L618-L640)

```diff
-   },
-   41839: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => kF
-     });
-     var KF = IF(40196),
-       sF = IF(40324),
-       AF = IF(40310),
-       uF = IF(40220),
-       iF = IF(40205);
- 
-     function bF(FF) {
-       return `\n\t\t\t\t${(0,iF.B)(FF,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, iF.G)(FF, "float", "s", "sin(ang)")
-       }\
- ... (7 more removed lines; see GitHub link above)
+     var wb = Qb(42366),
+       Xb = Qb(44290),
+       Gb = Qb(57446),
+       Tb = Qb(57427),
+       kb = Qb(44076);
+     const ib = 0;
+     class ab {
+       constructor(bb, Lb, Qb) {
+         this.name = bb, this._parentTask = Lb, this._context = Qb, this.disabled = !1
+       }
+       setInitializeFunc(bb) {
+         this._initFunc = bb
+       }
+       setExecuteFunc(bb) {
+         this._executeFunc = bb
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L642-L647` → after: `L478-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L478-L494) · [Before (L642-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L642-L647)

```diff
- 
-     function oF(FF, cF) {
-       let IF = (0, iF.Db)(FF, "skele" + (cF - 1));
-       for (let sF = cF - 2; sF >= 0; sF--) IF = (0, iF.sb)(FF, `boneIdx == ${sF}`, (0, iF.Db)(FF, `skele${sF}`), IF);
-       const KF = "bone.yz + rotate(bone.x) * pivot - pivot";
-       return `\n\t\t\t\t${(0,iF.G)(FF,"int","boneIdx",(0,iF.xb)(FF,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,iF.G)(FF,"vec3","bone",IF)}\n\t\t\t\t${(0,iF.G)(FF,"vec2","pivot",(0,iF.r)(FF,"vec2","0.0",`${(0,iF.Ib)(FF,"position")}.z`))}\n\t\t\t\t${(0,iF.Z)(FF)?`positi … [truncated]
+     class lb extends ab {
+       static IsObjectListPass(bb) {
+         return void 0 !== bb.setObjectList
+       }
+       get objectList() {
+         return this._objectList
+       }
+       setObjectList(bb) {
+         this._objectList = bb
+       }
+       constructor(bb, Lb, Qb, Yb) {
+         super(bb, Lb, Qb), this._engine = Yb
+       }
+       _isValid() {
+         const bb = super._isValid();
+         return bb || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L649-L651` → after: `L496-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L496-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L496-L550) · [Before (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L649-L651)

```diff
- 
-     function rF(FF) {
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,iF.r)(FF,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+     class Nb extends ab {
+       static IsRenderPass(bb) {
+         return void 0 !== bb.setRenderTarget
+       }
+       get renderTarget() {
+         return this._renderTarget
+       }
+       get renderTargetDepth() {
+         return this._renderTargetDepth
+       }
+       get frameGraphRenderTarget() {
+         return this._frameGraphRenderTarget
+       }
+       constructor(bb, Lb, Qb, Yb) {
+         super(bb, Lb, Qb), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = Yb
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L653-L658` → after: `L552-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L552-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L552-L606) · [Before (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L653-L658)

```diff
-     const GF = {
-         x: 0,
-         y: 0,
-         z: 0,
-         JG(FF, cF) {
-           return this.x = FF[cF], this.y = FF[cF + 1], this.z = FF[cF + 2], this
+     var sb = Qb(40655);
+     class xb {
+       get name() {
+         return this._name
+       }
+       set name(bb) {
+         this._name = bb
+       }
+       get disabled() {
+         return this._disabled
+       }
+       set disabled(bb) {
+         this._disabled = bb
+       }
+       get passes() {
+         return this._passes
+ ... (39 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L660-L691` → after: `L608-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L608-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L608-L619) · [Before (L660-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L660-L691)

```diff
-       },
-       kF = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (FF, cF) => ({
-           ...(0, KF.b)("CAPE"),
-           BLOXD_CAPE_BONES: `${FF}`,
-           BLOXD_CAPE_MAX_Y: (0, sF.sb)(cF)
-         }),
-         getUniforms(FF) {
-           return (0, AF.e)(function(FF) {
-             const cF = [];
-             for (let IF = 0; IF < FF; IF++) cF.push({
-               name: `skele${IF}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+         let Yb, Vb = null,
+           Hb = [],
+           Sb = null;
+         for (const rb of this._passesDisabled) {
+           const bb = rb._isValid();
+           if (bb) throw new Error(`Pass "${rb.name}" is not valid. ${bb}`);
+           if (Nb.IsRenderPass(rb)) {
+             const bb = Array.isArray(rb.renderTarget) ? rb.renderTarget : [rb.renderTarget];
+             Vb = [];
+             for (const Lb of bb) void 0 !== Lb && Vb.push(this._frameGraph.textureManager.getTextureFromHandle(Lb));
+             Hb = bb, Sb = void 0 !== rb.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(rb.renderTargetDepth) : null
+           } else lb.IsObjectListPass(rb) && (Yb = rb.objectList)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L693-L733` → after: `L621-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L621-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L621-L628) · [Before (L693-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L693-L733)

```diff
-       };
-     (0, uF.n)(kF)
-   },
-   41728: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => rF,
-       f: () => GF
-     });
-     var KF = IF(40196),
-       sF = IF(40310),
-       AF = IF(40205),
-       uF = IF(40220);
-     const iF = "bloxdTextLodBias",
-       bF = [{
-         name: iF,
-         type: "float"
- ... (25 more removed lines; see GitHub link above)
+         if (this._passesDisabled.length > 0) {
+           if (!this._checkSameRenderTarget(Lb, Vb)) {
+             let bb = !0;
+             for (const Lb of Hb)
+               if (void 0 !== Lb && !this._frameGraph.textureManager.isHistoryTexture(Lb)) {
+                 bb = !1;
+                 break
+               } if (!bb) throw new Error(`The output texture of the task "${this.name}" is different when it is enabled or disabled.`)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L736-L756` → after: `L633-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L633-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L633-L659) · [Before (L736-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L736-L756)

```diff
-       };
-     (0, uF.n)(GF)
-   },
-   41783: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => oF,
-       g: () => iF,
-       i: () => bF
-     });
-     var KF = IF(40358),
-       sF = IF(40239);
-     const AF = new Set;
-     let uF = null;
- 
-     function iF(FF) {
-       uF = FF
- ... (5 more removed lines; see GitHub link above)
+       }
+       _execute() {
+         const bb = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
+         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const Lb of bb) Lb._execute()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
+         }
+         this.onAfterTaskExecute.notifyObservers(this)
+       }
+       _initializePasses() {
+         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const bb of this._passes) bb._initialize();
+           for (const bb of this._passesDisabled) bb._initialize()
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L758-L767` → after: `L661-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L661-L707) · [Before (L758-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L758-L767)

```diff
- 
-     function oF(FF, cF, IF) {
-       if (!(0, KF.d)(FF)) return void FF.material.forceCompilation(FF, cF);
-       const uF = () => {
-         if (FF.Ix()) return void AF.delete(FF);
-         const KF = (0, sF.gb)(FF.material);
-         if (![null === KF || void 0 === KF ? void 0 : KF.diffuseTexture, null === KF || void 0 === KF ? void 0 : KF.opacityTexture, null === KF || void 0 === KF ? void 0 : KF.emissiveTexture, null === KF || void 0 === KF ? void 0 : KF.reflectionTexture].every((FF => !FF || IF.pre … [truncated]
-         AF.delete(FF), cF()
-       };
-       uF()
+     class zb extends xb {
+       get alphaMode() {
+         return this.postProcess.alphaMode
+       }
+       set alphaMode(bb) {
+         this.postProcess.alphaMode = bb
+       }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
+       }
+       constructor(bb, Lb, Qb) {
+         super(bb, Lb), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = Qb, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       }
+       isReady() {
+         return this.postProcess.isReady()
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L769-L819` → after: `L709-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L709-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L709-L722) · [Before (L769-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L769-L819)

```diff
-   },
-   41900: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => UF,
-       c: () => Fc,
-       e: () => ZF,
-       i: () => kc,
-       m: () => bc,
-       o: () => ic,
-       q: () => nF,
-       s: () => WF,
-       t: () => jF,
-       v: () => Ac,
-       y: () => Qc
-     });
-     var KF = IF(1393),
- ... (35 more removed lines; see GitHub link above)
+     class Pb extends zb {
+       constructor(bb, Lb, Qb) {
+         super(bb, Lb, Qb || new Ab(bb, Lb.engine))
+       }
+       getClassName() {
+         return "FrameGraphFXAATask"
+       }
+       record() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           Lb = arguments.length > 1 ? arguments[1] : void 0,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         const Yb = super.record(bb, Lb, Qb);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, Yb
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L821-L823` → after: `L724-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L724-L731) · [Before (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L821-L823)

```diff
- 
-     function XF(FF, cF, IF, KF, sF, AF) {
-       FF.save(), FF.translate(IF, KF), FF.scale(sF, sF), FF.fillStyle = AF, FF.fill(cF), FF.restore()
+     var gb = Qb(57440);
+     class Jb extends zb {
+       constructor(bb, Lb, Qb) {
+         super(bb, Lb, Qb || new gb.f(bb, Lb.engine))
+       }
+       getClassName() {
+         return "FrameGraphPassTask"
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L825-L863` → after: `L733-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L733-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L733-L787) · [Before (L825-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L825-L863)

```diff
-     var yF = IF(38825),
-       lF = IF(38837);
-     const HF = Object.create(null),
-       OF = Object.create(null),
-       UF = {
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         TEXT_PLANE_RATIO: .2 / 64,
-         LINE_SPACING: 8,
-         ICON_PADDING: 6,
-         ANIMATE_IN_DELAY: 40,
-         EFFECT_ICON_SIZE: 70
-       },
- ... (23 more removed lines; see GitHub link above)
+     var eb = Qb(44283),
+       Kb = Qb(44382),
+       pb = Qb(44333),
+       Mb = Qb(44444),
+       ob = Qb(40749);
+     class jb {
+       getRenderCamera(bb) {
+         if (this._renderCamera) return this._renderCamera;
+         {
+           let Lb;
+           return Lb = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, bb && Lb && Lb.isRigCamera ? Lb.rigParent : Lb
+         }
+       }
+       setRenderCamera(bb) {
+         this._renderCamera = bb
+       }
+ ... (39 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L865-L871` → after: `L789-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L789-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L789-L797) · [Before (L865-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L865-L871)

```diff
-             }]
-           }
-           const KF = (0, CF.r)(FF.action, xF.c.get("isTouchScreen")),
-             sF = (0, CF.p)(FF.action);
-           null === KF && null === sF && console.warn(`No key binding found for action: ${FF.action}`), FF = {
-             str: null !== KF && void 0 !== KF ? KF : (0, CF.l)(sF),
-             style: FF.style
+               return Yb
+             },
+             Vb = Yb(this.utilityLayerScene);
+           if (!Lb.ray && Vb && (Lb.ray = Vb.ray), Lb.originalPickingInfo?.aimTransform && Vb && (Vb.aimTransform = Lb.originalPickingInfo.aimTransform, Vb.gripTransform = Lb.originalPickingInfo.gripTransform), this.utilityLayerScene.onPrePointerObservable.notifyObservers(Lb), thi … [truncated]
+           if (this.utilityLayerScene.autoClearDepthAndStencil || this.pickUtilitySceneFirst) Vb && Vb.hit && (Lb.skipOnPointerObservable || this.utilityLayerScene.onPointerObservable.notifyObservers(new Kb.f(Lb.type, Lb.event, Vb), Lb.type), Lb.skipOnPointerObservable = !0);
+           else {
+             const Qb = Yb(bb),
+               Hb = Lb.event;
+             Qb && Vb && (0 === Vb.distance && Qb.pickedMesh ? this.mainSceneTrackerPredicate && this.mainSceneTrackerPredicate(Qb.pickedMesh) ? (this._notifyObservers(Lb, Qb, Hb), Lb.skipOnPointerObservable = !0) : Lb.type === Kb.c.POINTERDOWN ? (this._pointerCaptures[Hb.pointerI … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L874-L904` → after: `L814-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L814-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L814-L819) · [Before (L874-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L874-L904)

```diff
-         let iF;
-         return iF = "string" !== typeof FF && "str" in FF ? FF : {
-             str: FF
-           }, null !== (IF = iF.style) && void 0 !== IF && IF.fontSize ? iF.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : iF.style ? iF.style.fontSize = `${cF}px` : iF.style = {
-             fontSize: `${cF}px`
-           },
-           function(FF) {
-             if ("object" !== typeof FF.str || !("translationKey" in FF.str)) return [FF];
-             const cF = sF.h.get().getCurrentLanguageCode(),
-               IF = (0, KF.q)(FF.str.params, eF.c.shown),
-               AF = (0, KF.w)(cF, FF.str.translationKey, IF);
-             if (AF.every((FF => "string" === typeof FF))) return [FF];
-             return AF.map((cF => "string" === typeof cF ? {
-               str: cF,
-               style: FF.style
-             } : {
- ... (15 more removed lines; see GitHub link above)
+       }
+       dispose() {
+         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.x_.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       }
+       _updateCamera() {
+         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L908-L971` → after: `L847-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L847-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L847-L853) · [Before (L908-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L908-L971)

```diff
-     function jF(FF) {
-       return FF && void 0 !== FF.str
-     }
- 
-     function NF(FF) {
-       return FF && "object" === typeof FF && "icon" in FF && !("mainRGB" in FF)
-     }
- 
-     function wF(FF) {
-       return FF && "object" === typeof FF && "mainRGB" in FF
-     }
- 
-     function EF(FF) {
-       var cF, IF;
-       const KF = null !== (cF = jF(FF) ? null === (IF = FF.style) || void 0 === IF ? void 0 : IF.fontSize : void 0) && void 0 !== cF ? cF : `${UF.DEFAULT_FONT_SIZE}px`;
-       return hF.text(Number(KF.replace("px", "")))
- ... (48 more removed lines; see GitHub link above)
+     function Ob(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 ? arguments[6] : void 0,
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
+       const {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L973` → after: `L855-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L855-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L855-L862) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L973)

```diff
-         sizeCache: sF
+         width: Ab
+       } = ub(bb, Lb, Qb);
+       if (!mb || !Ab) return void wb.d.Error("Invalid 'size' parameter !");
+       const Fb = Lb.N_();
+       let Gb = Fb.activeCamera !== Lb;
+       if (Fb.frameGraph) {
+         const bb = Ib.FindMainObjectRenderer(Fb.frameGraph);
+         bb && (Gb = bb.camera !== Lb)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L976-L1003` → after: `L888-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L888-L898) · [Before (L976-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L976-L1003)

```diff
- 
-     function cc(FF, cF) {
-       if (NF(FF)) return Gc(FF);
-       if (wF(FF)) return FF.icon === uF.r ? iF.e + UF.HORIZONTAL_PADDING : function(FF) {
-         const cF = gF(FF);
-         if (!cF) return mF;
-         const [IF, KF] = cF.icon;
-         return mF * (IF / KF)
-       }(FF.icon) + UF.HORIZONTAL_PADDING;
-       const IF = EF(FF);
-       return function(FF, cF, IF) {
-         return IF.font = cF, IF.measureText(FF).width
-       }(vF(FF), IF, cF)
-     }
- 
-     function Ic(FF) {
- ... (12 more removed lines; see GitHub link above)
+     async function Bb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         Vb = arguments.length > 4 ? arguments[4] : void 0,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       return await new Promise(((fb, mb) => {
+         Ob(bb, Lb, Qb, (bb => {
+           "undefined" !== typeof bb ? fb(bb) : mb(new Error("Data is undefined"))
+         }), Yb, rb, Vb, Hb, Sb)
+       }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1005-L1014` → after: `L900-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L900-L911) · [Before (L1005-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1005-L1014)

```diff
-     const uc = () => 0;
- 
-     function ic(FF, cF, IF, KF, sF) {
-       let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : uc;
-       cF += Kc(void 0, FF[0]);
-       for (let uF = 0; uF < FF.length; uF++) {
-         const iF = FF[uF],
-           bF = bc(iF, cF, IF, KF, sF, void 0, AF);
-         cF += 0 === bF ? 0 : bF + Kc(iF, FF[uF + 1])
-       }
+     async function hb(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         Hb = arguments.length > 5 ? arguments[5] : void 0,
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return await new Promise((rb => {
+         Ob(bb, Lb, {
+           width: Qb,
+           height: Yb
+         }, (() => {
+           rb()
+         }), Vb, !0, Hb, Sb)
+       }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1017-L1125` → after: `L914-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L914-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L914-L983) · [Before (L1017-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1017-L1125)

```diff
-     function bc(FF, cF, IF, KF, sF, bF) {
-       var QF;
-       let YF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : uc;
-       if (NF(FF)) {
-         const KF = Gc(FF);
-         return function(FF, cF, IF, KF, sF) {
-           var uF;
-           let iF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : uc;
-           const bF = (0, kF.l)(sF);
-           IF += UF.VERTICAL_PADDING / 2;
-           const QF = iF(),
-             YF = (0, aF.k)(FF.icon),
-             zF = (0, yF.g)(FF.icon);
-           if (zF) {
-             var BF;
-             const sF = null !== (BF = (0, AF.kc)(FF.style)) && void 0 !== BF ? BF : "white";
- ... (93 more removed lines; see GitHub link above)
+     function tb(bb, Lb, Hb, Sb) {
+       let rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
+         mb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         Ab = arguments.length > 7 ? arguments[7] : void 0,
+         Xb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         ib = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         ab = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
+         lb = arguments.length > 11 ? arguments[11] : void 0,
+         Nb = arguments.length > 12 ? arguments[12] : void 0,
+         sb = arguments.length > 13 ? arguments[13] : void 0,
+         xb = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
+         zb = arguments.length > 15 ? arguments[15] : void 0;
+       const Pb = Lb.N_();
+       if (Pb.frameGraph) return void qb(Pb.frameGraph, Lb, Hb, rb, fb, mb, Ab, lb, sb, !Sb).then((bb => {
+         Sb && Sb(bb)
+ ... (54 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1127-L1154` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L985-L986) · [Before (L1127-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1127-L1154)

```diff
-           AF.fillStyle = FF.mainRGB, AF.fillRect(cF, IF, KF, sF);
-           const rF = gF(FF.icon);
-           if (!rF) return;
-           const GF = (null === (bF = FF.nameTag) || void 0 === bF ? void 0 : bF.iconRGB) || "white",
-             kF = (null === (oF = FF.nameTag) || void 0 === oF ? void 0 : oF.iconShadowRGB) || "black",
-             [QF, YF, , , zF] = rF.icon,
-             BF = "string" === typeof zF ? zF : zF.join(" "),
-             JF = mF / YF,
-             SF = cF + (KF - QF * JF) / 2,
-             VF = IF + (sF - mF) / 2,
-             tF = AF;
-           dF(tF, new Path2D(BF), SF, VF, JF, GF, kF, UF.TEXT_SHADOW_WIDTH)
-         }(FF, cF, IF, sF, KF, zF), sF
-       }
-       const BF = vF(FF);
-       if (0 === BF.length) return 0;
- ... (12 more removed lines; see GitHub link above)
+         }))
+       } else Eb()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1156-L1168` → after: `L988-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L988-L1003) · [Before (L1156-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1156-L1168)

```diff
- 
-     function oc(FF, cF, IF, KF, sF, AF) {
-       FF.font = sF, FF.fillStyle = AF, FF.fillText(cF, IF, KF)
-     }
-     const rc = ["Gun"];
- 
-     function Gc(FF) {
-       if (jF(FF) || NF(FF)) {
-         var cF, IF;
-         const KF = null !== (cF = null === (IF = FF.style) || void 0 === IF ? void 0 : IF.fontSize) && void 0 !== cF ? cF : `${UF.DEFAULT_FONT_SIZE}px`;
-         return Number(KF.replace("px", "")) || UF.DEFAULT_FONT_SIZE
-       }
-       return UF.DEFAULT_FONT_SIZE
+     async function Cb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 ? arguments[6] : void 0,
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         mb = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
+         Ab = arguments.length > 10 ? arguments[10] : void 0,
+         Fb = arguments.length > 11 ? arguments[11] : void 0,
+         wb = arguments.length > 12 ? arguments[12] : void 0;
+       return await new Promise(((Xb, Gb) => {
+         tb(bb, Lb, Qb, (bb => {
+           "undefined" !== typeof bb ? Xb(bb) : Gb(new Error("Data is undefined"))
+         }), Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb)
+       }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1170-L1172` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1005-L1006) · [Before (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1170-L1172)

```diff
- 
-     function kc(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+     async function qb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1174-L1199` → after: `L1008-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1008-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1008-L1040) · [Before (L1174-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1174-L1199)

```diff
-         AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const uF = FF.UG.vN(),
-         iF = (0, tF.g)(FF, `${IF}Tex`, KF, sF, {
-           mipped: QF.j.nearestLinearMipLinear,
-           unmipped: QF.j.nearestLinearMipNearest
-         }),
-         bF = (0, YF.r)(FF.UG, IF, (0, zF.h)({
-           width: 1,
-           height: 1
-         }));
-       bF.metadata = new FF.UG.GB, bF.metadata[BF.D] = !0, bF.billboardMode = JF.e.BILLBOARDMODE_ALL, bF.renderingGroupId = SF.d;
-       const oF = FF.dD.add([0, 0, 0], 1, 1, bF, [0, 0, 0]);
-       let rF;
-       FF.dD.XE(oF, FF.dD.names.qD, {
-         qY: cF
-       });
- ... (10 more removed lines; see GitHub link above)
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 ? arguments[6] : void 0,
+         rb = arguments.length > 7 ? arguments[7] : void 0,
+         fb = arguments.length > 8 ? arguments[8] : void 0,
+         mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         Ab = arguments.length > 10 ? arguments[10] : void 0;
+       const Fb = bb.engine,
+         wb = bb.textureManager,
+         {
+           height: Xb,
+           width: Tb,
+           finalWidth: kb,
+           finalHeight: ab
+         } = ub(Fb, Lb, Qb),
+         lb = {
+           width: Tb,
+ ... (17 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1201-L1207` → after: `L1042-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1042-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1042-L1052) · [Before (L1201-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1201-L1207)

```diff
-         features: cF => {
-           (0, tF.c)(cF, "planes"), rF = (0, pF.c)(cF, FF.UG, AF ? {
-             x: 1,
-             y: 1,
-             z: 1,
-             w: 1
-           } : void 0)
+         sizeIsPercentage: !1
+       }, {
+         size: lb,
+         options: {
+           createMipMaps: !1,
+           samples: Vb,
+           types: [0],
+           formats: [Fb.isStencilEnable ? 13 : 14],
+           useSRGBBuffers: [!1],
+           creationFlags: [0],
+           labels: ["screenshot depth"]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1209-L1210` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1054) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1209-L1210)

```diff
-         unrendered: !0,
-         freeze: !0
+         sizeIsPercentage: !1
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1212-L1218` → after: `L1056-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1056-L1059) · [Before (L1212-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1212-L1218)

```diff
-       return bF.material = GF, AF ? FF.dD.YsF(oF).QrF = !1 : (0, VF.f)(bF), bF.Iw.add((() => {
-         GF.dispose(!1, !0)
-       })), {
-         planeEId: oF,
-         plane: bF,
-         texture: iF,
-         lightState: rF
+       let eb = ib;
+       if (Hb) {
+         const Lb = new Pb("fxaa", bb);
+         Lb.sourceTexture = eb, eb = Lb.outputTexture, bb.addTask(Lb)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1220-L1265` → after: `L1061-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1061-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1061-L1077) · [Before (L1220-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1220-L1265)

```diff
-     }
- 
-     function Qc(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const sF = (0, SF.o)(cF, IF, KF);
-       return FF.renderingGroupId = sF ? SF.d : SF.i, sF
-     }
-   },
-   41724: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => oF,
-       g: () => uF,
-       k: () => bF,
-       l: () => iF
-     });
- ... (30 more removed lines; see GitHub link above)
+       if (kb !== Tb || ab !== Xb) {
+         const Lb = new Jb("pass", bb);
+         Lb.sourceTexture = eb, Lb.targetTexture = bb.textureManager.createRenderTargetTexture("pass_output", {
+           size: {
+             width: kb,
+             height: ab
+           },
+           options: {
+             createMipMaps: !1,
+             types: [0],
+             formats: [5],
+             samples: 1,
+             labels: ["screenshot_final_texture"],
+             useSRGBBuffers: [!1]
+           },
+           sizeIsPercentage: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1269-L1279` → after: `L1095-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1095-L1109) · [Before (L1269-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1269-L1279)

```diff
-     function oF(FF, cF) {
-       FF.diffuseTexture.sampler.noMipmap || (0, sF.v)(FF, AF.f, {
-         lodBias: AF.c[cF]
-       })
-     }
-   },
-   41787: (FF, cF, IF) => {
-     function KF(FF, cF) {
-       return "object" === typeof FF && null !== FF ? Object.assign(FF, {
-         startStep: cF
-       }) : FF
+     function ub(bb, Lb, Qb) {
+       let Yb = 0,
+         Vb = 0,
+         Hb = 0,
+         Sb = 0;
+       if ("object" === typeof Qb) {
+         const rb = Qb.precision ? Math.abs(Qb.precision) : 1;
+         Qb.width && Qb.height ? (Yb = Qb.height * rb, Vb = Qb.width * rb) : Qb.width && !Qb.height ? (Vb = Qb.width * rb, Yb = Math.round(Vb / bb.getAspectRatio(Lb))) : Qb.height && !Qb.width ? (Yb = Qb.height * rb, Vb = Math.round(Yb * bb.getAspectRatio(Lb))) : (Vb = Math.round( … [truncated]
+       } else isNaN(Qb) || (Yb = Qb, Vb = Qb, Hb = Qb, Sb = Qb);
+       return Vb && (Vb = Math.floor(Vb)), Yb && (Yb = Math.floor(Yb)), Hb && (Hb = Math.floor(Hb)), Sb && (Sb = Math.floor(Sb)), {
+         height: 0 | Yb,
+         width: 0 | Vb,
+         finalWidth: 0 | Hb,
+         finalHeight: 0 | Sb
+       }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1282-L1283` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1121-L1124) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1282-L1283)

```diff
-     function sF(FF) {
-       return "object" === typeof FF && null !== FF && "startStep" in FF ? FF.startStep : null
+     function Wb() {
+       if (yb) return;
+       yb = !0;
+       Xb.g.CreateScreenshot = Ob, Xb.g.CreateScreenshotAsync = Bb, Xb.g.CreateScreenshotUsingRenderTarget = tb, Xb.g.CreateScreenshotUsingRenderTargetAsync = Cb
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1285-L1288` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/304.js#L1126) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/304.js#L1285-L1288)

```diff
-     IF.d(cF, {
-       b: () => sF,
-       c: () => KF
-     })
+     Wb()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L6)

```diff
-   42749: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => hI
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L188` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L8) · [Before (L8-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L8-L188)

```diff
-     const KF = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var sF = IF(83),
-       AF = IF(3793),
-       uF = IF(1294),
-       iF = IF.n(uF),
-       bF = IF(26),
-       oF = IF(1649),
-       rF = IF(49),
-       GF = IF(1393),
-       kF = IF(39529),
-       QF = IF(1710),
-       YF = IF(34);
-     var zF = IF(41549),
-       BF = IF(41546);
-     const JF = 2 * Math.PI * 17;
- 
- ... (165 more removed lines; see GitHub link above)
+     var Yb = Qb(41349);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L190-L302` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L10-L13) · [Before (L190-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L190-L302)

```diff
-       constructor() {
-         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(FF, cF, IF) {
-         var KF, sF;
-         this.forgetOldRoundTrips(FF);
-         const AF = FF - this.lastPressAt;
-         if (this.lastPressAt = FF, AF < this.quietMs() || this.awaitingTimedOut(FF) || "idle" !== this.state || IF || FF < this.cooldownUntil || null === cF) return 0;
-         const uF = Math.max(0, cF.awaySpeed) * ((null !== (KF = this.averageRoundTrip) && void 0 !== KF ? KF : 300) / 1e3);
-         return cF.distance + uF > 5 ? 0 : (this.state = "predicted", this.predictedAt = FF, 500 + (null !== (sF = this.averageRoundTrip) && void 0 !== sF ? sF : 0))
-       }
-       OG(FF, cF, IF) {
-         const KF = cF > 0 || !IF,
-           sF = "predicted" === this.state;
-         return IF && (this.cooldownUntil = FF + 1e3), KF && sF ? this.learnRoundTrip(FF, FF - this.predictedAt) : KF && this.awaitingTimedOut(FF) && (this.timedOutPressAt = null), cF > 0 ? (this.state = "confirmed", sF ? null : {
-           kind: "start",
- ... (97 more removed lines; see GitHub link above)
+       static GetPlanes(bb) {
+         const Lb = [];
+         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         return Vb.GetPlanesToRef(bb, Lb), Lb
```
