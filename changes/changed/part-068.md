# Changed — Bundle Modifications Report (Part 068 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `68 / 129` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 46. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L941-L942` → after: `L1233-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1233-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1233-L1237) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L941-L942)

```diff
-     function uj(UU) {
-       return 0 === UU.index(2) ? null : qj(UU)
+     function NM(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(532, Pe, 12 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       return te.setInt32(Ye + 0, Ne, !0), te.setInt32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
```

#### 47. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L945-L946` → after: `L1240-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1240-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1240-L1244) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L945-L946)

```diff
-     function Aj(UU) {
-       return 0 === UU.index(2) ? null : MU(UU)
+     function MM(ee, Pe, Ne, Me, qe) {
+       const ye = ee.bx(533, Pe, 8 + qe.length);
+       if (ye < 0) return !1;
+       const Ye = ee.view;
+       return Ye.setInt32(ye + 0, Ne, !0), Ye.setInt32(ye + 4, Me, !0), xN(Ye).set(qe, Ye.byteOffset + ye + 8), !0
```

#### 48. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L949-L950` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1247-L1248) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L949-L950)

```diff
-     function lj(UU) {
-       return UU.long()
+     function qM(ee, Pe) {
+       return !(ee.bx(576, Pe, 0) < 0)
```

#### 49. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L953-L956` → after: `L1251-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1251-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1251-L1258) · [Before (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L953-L956)

```diff
-     function Jj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return UU.fu(lj)
-       }(UU)
+     function yM(ee, Pe, Ne, Me, qe, ye) {
+       const Ye = ee.bx(577, Pe, 36 + ye.length);
+       if (Ye < 0) return !1;
+       const te = ee.view;
+       te.setUint8(Ye + 0, Ne);
+       for (let le = 0; le < 16; le++) te.setUint8(Ye + 4 + 1 * le, Me[le]);
+       for (let le = 0; le < 16; le++) te.setUint8(Ye + 20 + 1 * le, qe[le]);
+       return xN(te).set(ye, te.byteOffset + Ye + 36), !0
```

#### 50. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L959-L965` → after: `L1261-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1261-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1261-L1265) · [Before (L959-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L959-L965)

```diff
-     function Wj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           Ve: UU.str(),
-           ye: UU.long()
-         }
-       }(UU)
+     function YM(ee, Pe, Ne, Me) {
+       const qe = ee.bx(578, Pe, 4 + Me.length);
+       if (qe < 0) return !1;
+       const ye = ee.view;
+       return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
```

#### 51. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L968-L970` → after: `L1268-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1268-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1268-L1272) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L968-L970)

```diff
-     function aj(UU) {
-       const jU = UU.index(3);
-       return 0 === jU ? null : 1 === jU ? UU.str() : rU(UU)
+     function tM(ee, Pe, Ne, Me, qe, ye, Ye, te) {
+       const le = ee.bx(579, Pe, 36);
+       if (le < 0) return !1;
+       const se = ee.view;
+       return se.setFloat64(le + 0, Ne, !0), se.setFloat64(le + 8, Me, !0), se.setFloat64(le + 16, qe, !0), se.setFloat64(le + 24, ye, !0), se.setUint16(le + 32, Ye, !0), se.setUint8(le + 34, te), !0
```

#### 52. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L972-L977` → after: `L1274-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1274-L1276) · [Before (L972-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L972-L977)

```diff
- 
-     function zj(UU) {
-       return {
-         Bj: UU.str(),
-         Zj: UU.str(),
-         rj: UU.str()
+     class lM {
+       constructor(ee, Pe) {
+         this.core = ee, this.afterCall = Pe
```

#### 53. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L979-L986` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1278-L1280) · [Before (L979-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L979-L986)

```diff
-     }
- 
-     function fj(UU) {
-       return {
-         MO: UU.str(),
-         xO: YU(UU),
-         vO: YU(UU),
-         PO: CU(UU)
+       canModify(ee, Pe, Ne) {
+         const Me = this.core.U_(ee, Pe, Ne);
+         return this.afterCall(), Me
```

#### 54. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L988-L999` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1282-L1284) · [Before (L988-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L988-L999)

```diff
-     }
- 
-     function tj(UU) {
-       return UU.fu(fj)
-     }
- 
-     function Hj(UU) {
-       return {
-         HF: UU.str(),
-         x: UU.long(),
-         y: UU.long(),
-         z: UU.long()
+       terrainBlocked(ee, Pe, Ne, Me, qe) {
+         const ye = this.core.uPe(ee, Pe, Ne, Me, qe);
+         return this.afterCall(), ye
```

#### 55. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1001-L1026` → after: `L1286-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1286-L1288) · [Before (L1001-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L1001-L1026)

```diff
-     }
- 
-     function Dj(UU) {
-       return UU.fu(Hj)
-     }
- 
-     function Rj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return {
-           QF: UU.float(),
-           CF: UU.long(),
-           mF: UU.long()
-         }
-       }(UU)
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       KR(ee, Pe, Ne, Me) {
+         const qe = this.core.Hh(ee, Pe, Ne, Me);
+         return this.afterCall(), qe
```

#### 56. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1028-L1039` → after: `L1290-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1290-L1292) · [Before (L1028-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L1028-L1039)

```diff
-     }
- 
-     function Sj(UU) {
-       return 0 === UU.index(2) ? null : function(UU) {
-         return UU.fu(Lj)
-       }(UU)
-     }
- 
-     function cj(UU) {
-       return {
-         BF: UU.str(),
-         ZF: Sj(UU)
+       blockData(ee, Pe, Ne) {
+         const Me = this.core.v_(ee, Pe, Ne);
+         return this.afterCall(), Me
```

#### 57. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1041-L1046` → after: `L1294-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1294-L1296) · [Before (L1041-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L1041-L1046)

```diff
-     }
- 
-     function Nj(UU) {
-       return {
-         blockName: UU.str(),
-         frequency: UU.float()
+       cameraSweep(ee, Pe, Ne, Me, qe, ye, Ye) {
+         const te = this.core.A_(ee, Pe, Ne, Me, qe, ye, Ye);
+         return this.afterCall(), te
```

#### 58. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1048-L1059` → after: `L1298-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1298-L1300) · [Before (L1048-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L1048-L1059)

```diff
-     }
- 
-     function Xj(UU) {
-       return UU.fu(Nj)
-     }
- 
-     function oj(UU) {
-       return {
-         bF: UU.str(),
-         MF: UU.str(),
-         frequency: UU.float(),
-         xF: Xj(UU)
+       hasServerTarget(ee) {
+         const Pe = this.core.Yee(ee);
+         return this.afterCall(), Pe
```

#### 59. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1061-L1074` → after: `L1302-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1302-L1304) · [Before (L1061-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L1061-L1074)

```diff
-     }
- 
-     function Ej(UU) {
-       return UU.fu(oj)
-     }
- 
-     function Bj(UU) {
-       return {
-         blockName: UU.str(),
-         radius: UU.long(),
-         UO: UU.long(),
-         SF: UU.long(),
-         cF: UU.long(),
-         jO: UU.float()
+       entityInteractable(ee) {
+         const Pe = this.core.Z2(ee);
+         return this.afterCall(), Pe
```

#### 60. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1076-L1090` → after: `L1306-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L1306-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/351.js#L1306-L1420) · [Before (L1076-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/351.js#L1076-L1090)

```diff
-     }
- 
-     function Zj(UU) {
-       return UU.fu(Bj)
-     }
- 
-     function rj(UU) {
-       return {
-         SF: UU.long(),
-         cF: UU.long(),
-         NF: UU.long(),
-         XF: UU.bool(),
-         oF: cj(UU),
-         kF: Ej(UU),
-         PF: Zj(UU)
+       entityCrouching(ee) {
+         const Pe = this.core.G9(ee);
+         return this.afterCall(), Pe
+       }
+       entityDrawn(ee) {
+         const Pe = this.core.i9(ee);
+         return this.afterCall(), Pe
+       }
+       predictServerPosition(ee, Pe, Ne, Me) {
+         const qe = this.core.Dee(ee, Pe, Ne, Me);
+         return this.afterCall(), qe
+       }
+       setOtherEntitySetting(ee, Pe, Ne) {
+         const Me = this.core.NPe(ee, Pe, Ne);
+         return this.afterCall(), Me
+       }
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   44413: (UU, jU, eU) => {
+   43698: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L6-L7)

```diff
-       c: () => pU,
-       f: () => OU
+       e: () => le,
+       g: () => te,
+       h: () => Ye
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L9-L10` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L10-L12) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L9-L10)

```diff
-     var nU = eU(3115),
-       FU = eU(789);
+     var Me = Ne(43702),
+       qe = Ne(7847),
+       ye = Ne(43709);
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L12-L13` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L14-L15) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L12-L13)

```diff
-     function OU(UU, jU) {
-       return null !== UU.gameSource && (0, nU.q)(jU, UU.gameSource)
+     function Ye(ee) {
+       return ee.payloadKind === qe.zc.Msgpack ? (0, Me.b)(ee.payload) : void 0
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L17-L19` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L19-L23) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L17-L19)

```diff
-       if (null === UU.gameSource || "" === UU.gameSource || null === jU) return !0;
-       const eU = (0, FU.i)(jU) ? (0, FU.v)(jU) : null;
-       return null !== eU && OU(UU, eU)
+       if (Pe.payloadKind === qe.zc.Bytes || Pe.payloadKind === qe.zc.MsgpackBin) return (0, ye.d)(ee, Pe.payload)
+     }
+ 
+     function le(ee) {
+       return null !== ee && "object" === typeof ee
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L22` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L26) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L22)

```diff
-   44368: (UU, jU, eU) => {
+   43713: (ee, Pe, Ne) => {
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L24` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L28-L32) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L24)

```diff
-       d: () => KU
+       e: () => xe,
+       h: () => Re,
+       k: () => Le,
+       o: () => Qe,
+       q: () => ue
```

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L26-L81` → after: `L34-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L34-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L34-L55) · [Before (L26-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L26-L81)

```diff
-     var nU = eU(773),
-       FU = eU(44370),
-       OU = eU(42010);
-     async function pU(UU) {
-       const jU = await (0, FU.h)({
-         Helmet: eU(44373),
-         Chestplate: eU(44380),
-         Gauntlets: eU(44385),
-         Leggings: eU(44390),
-         Boots: eU(44396)
-       } [nU.c[UU]]);
-       try {
-         return (0, OU.q)(jU)
-       } finally {
-         jU.close()
-       }
- ... (40 more removed lines; see GitHub link above)
+     var Me = Ne(7847),
+       qe = Ne(41447);
+     const ye = new Map,
+       Ye = new Set,
+       te = new Set;
+     let le = 0,
+       se = 0;
+ 
+     function Qe(ee, Pe) {
+       let Ne = ye.get(ee);
+       return Ne || (Ne = new Set, ye.set(ee, Ne)), Ne.add(Pe), () => {
+         Ne.delete(Pe)
+       }
+     }
+ 
+     function xe() {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L83-L91` → after: `L57-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L57-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L57-L90) · [Before (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L83-L91)

```diff
-       part(UU) {
-         const jU = this.decoded.get(UU);
-         if (void 0 !== jU) return jU;
-         const eU = this.decode(UU).catch((jU => {
-           throw this.decoded.delete(UU), jU instanceof FU.d ? jU : new FU.d("decode", `grayscale armour ${nU.c[UU]}`, {
-             cause: jU
-           })
-         }));
-         return this.decoded.set(UU, eU), eU
+     }
+ 
+     function Le(ee) {
+       return te.add(ee), () => {
+         te.delete(ee)
+       }
+     }
+     const me = "A raw message listener threw";
+ 
+     function he(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
+       for (const Me of Pe) try {
+         Me()
+       } catch (Ne) {
+         ee ? (0, qe.k)(Ne, me) : console.error(me, Ne)
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L95-L127` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L94) · [Before (L95-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L95-L127)

```diff
-   44304: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(1040),
-       FU = eU(1032),
-       OU = eU(6048);
-     const pU = new class {
-       constructor(UU) {
-         this.deps = UU, this.enabled = void 0, this.restoredCount = 0
-       }
-       beforeFrame(UU, jU) {
-         this.enabled ??= this.deps.on();
-         const eU = this.enabled && this.restoredCount < 3 && this.deps.hidden(jU),
-           {
-             h_: nU
- ... (17 more removed lines; see GitHub link above)
+   43702: (ee, Pe, Ne) => {
```

#### 11. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L129-L133` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L96-L97) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L129-L133)

```diff
-       d: () => KU,
-       e: () => zU,
-       i: () => uU,
-       m: () => AU,
-       p: () => aU
+       b: () => qe,
+       e: () => Qe
```

#### 12. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L135-L160` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L99) · [Before (L135-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L135-L160)

```diff
-     var nU = eU(41998),
-       FU = eU(41996),
-       OU = eU(44368),
-       pU = eU(44370);
-     const KU = 396,
-       TU = 1,
-       wU = 2,
-       qU = 3,
-       uU = {
-         Glb: 1,
-         LifeformAtlas: 2,
-         ArmourAtlas: 3,
-         Cape: 4,
-         GroupAtlas: 5,
-         Particle: 6,
-         AttachmentImage: 7,
- ... (10 more removed lines; see GitHub link above)
+     const Me = new TextDecoder;
```

#### 13. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L163-L178` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L102-L105) · [Before (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L163-L178)

```diff
-       const jU = (0, nU.l)();
-       jU.catch((() => {}));
-       let FU = null;
-       return {
-         glbUrl: UU,
-         lifeformAtlasUrl: async UU => (await jU).lifeformAtlasUrl(UU),
-         armourAtlasUrl: async () => (await eU.e(10).then((() => eU(39671)))).armourAtlasUrl,
-         capeUrl: async UU => (await jU).capeUrl(UU),
-         attachmentImageUrl: async UU => (await jU).attachmentImageUrl(UU),
-         blockImageUrl: async UU => (await jU).blockImageUrl(UU),
-         groupAtlasUrl: async UU => (await jU).groupAtlasUrl(UU),
-         particleTextureUrl: async UU => (await jU).particleTextureUrl(UU),
-         particleItemUrl: async UU => (FU ??= eU.e(54).then((() => eU(56821))).catch((UU => {
-           throw FU = null, UU
-         })), (await FU).particleItemUrl(UU))
-       }
+       const Pe = new ye(ee),
+         Ne = Pe.value();
+       if (Pe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Pe.at} bytes after the value`);
+       return Ne
```

#### 14. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L181-L217` → after: `L108-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L108-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L108-L182) · [Before (L181-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L181-L217)

```diff
-       constructor(UU, jU) {
-         var eU, KU, TU, wU, qU;
-         let uU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = UU, this.onFailure = jU, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-         const AU = null !== (eU = uU.pace) && void 0 !== eU ? eU : FU.d,
-           lU = null !== (KU = uU.load) && void 0 !== KU ? KU : (UU, jU, eU) => (0, pU.l)(this, UU, uU.fetchImage, jU, eU);
-         this.load = (UU, jU, eU) => AU((() => lU(UU, jU, eU))), this.release = null !== (TU = uU.release) && void 0 !== TU ? TU : UU => {
-           (0, pU.x)(this, UU)
-         }, this.fetchFile = null !== (wU = uU.fetchFile) && void 0 !== wU ? wU : UU => (0, nU.h)(UU), this.greyscaleArmour = null !== (qU = uU.greyscaleArmour) && void 0 !== qU ? qU : OU.d
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
-       }
- ... (21 more removed lines; see GitHub link above)
+       constructor(ee) {
+         this.bytes = ee, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ee.buffer, ee.byteOffset, ee.byteLength)
+       }
+       value() {
+         const ee = this.u8();
+         if (ee <= 127) return ee;
+         if (ee >= 224) return ee - 256;
+         if (ee >= 128 && ee <= 143) return this.map(15 & ee);
+         if (ee >= 144 && ee <= 159) return this.array(15 & ee);
+         if (ee >= 160 && ee <= 191) return this.str(31 & ee);
+         switch (ee) {
+           case 192:
+             return null;
+           case 194:
+             return !1;
+           case 195:
+ ... (59 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L219-L229` → after: `L184-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L184-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L184-L211) · [Before (L219-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L219-L229)

```diff
-         this.loadAgain(nU)
-       }
-       onEvent(UU) {
-         if (this.ll) return;
-         const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
-         for (let eU = 0; eU + 8 <= UU.byteLength; eU += 8) {
-           const UU = jU.getUint8(eU),
-             nU = jU.getUint32(eU + 4, !0);
-           if (UU === qU) {
-             this.answered.delete(nU), this.release(nU);
-             continue
+       }
+       take(ee) {
+         const Pe = this.at;
+         if (Pe + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Pe}`);
+         return this.at = Pe + ee, Pe
+       }
+       u8() {
+         return this.view.getUint8(this.take(1))
+       }
+       u16() {
+         return this.view.getUint16(this.take(2), !1)
+       }
+       u32() {
+         return this.view.getUint32(this.take(4), !1)
+       }
+       int64(ee) {
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L231-L236` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L213) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L231-L236)

```diff
-           const FU = {
-             kind: jU.getUint8(eU + 1),
-             index: jU.getUint8(eU + 2),
-             word: nU
-           };
-           UU === TU ? this.want(FU) : UU === wU && this.loading.delete(fU(FU))
+           return qe
```

#### 17. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L239-L256` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L217-L219) · [Before (L239-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L239-L256)

```diff
-       reload(UU, jU) {
-         const eU = eU => UU.includes(eU.kind) && (void 0 === jU || jU(eU)),
-           nU = new Map;
-         for (const FU of this.answered.values()) eU(FU) && nU.set(fU(FU), FU);
-         for (const [FU, {
-             key: OU
-           }] of this.loading) eU(OU) && nU.set(FU, OU);
-         this.loadAgain(nU.values())
-       }
-       loadAgain(UU) {
-         for (const jU of UU) this.loading.delete(fU(jU)), this.want(jU)
-       }
-       drain(UU) {
-         if (null !== UU)
-           for (; this.ready.length > 0;) {
-             if (!UU(KU, 0, this.ready[0].record)) return;
- ... (2 more removed lines; see GitHub link above)
+       bin(ee) {
+         const Pe = this.take(ee);
+         return this.bytes.subarray(Pe, Pe + ee)
```

#### 18. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L258-L314` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L221-L236) · [Before (L258-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L258-L314)

```diff
-       dispose() {
-         this.ll = !0, this.loading.clear(), this.ready.length = 0;
-         for (const UU of this.answered.keys()) this.release(UU);
-         this.answered.clear()
-       }
-       want(UU) {
-         const jU = fU(UU);
-         if (this.loading.has(jU)) return;
-         const eU = {
-           key: UU
-         };
-         this.loading.set(jU, eU), this.loadKey(UU).then((nU => {
-           this.ll || this.loading.get(jU) !== eU ? this.release(nU.id) : (this.loading.delete(jU), this.answered.set(nU.id, UU), this.ready.push({
-             record: HU(UU, lU, nU),
-             key: UU,
-             id: nU.id
- ... (41 more removed lines; see GitHub link above)
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(ee) {
+         this.enter();
+         const Pe = [];
+         for (let Ne = 0; Ne < ee; Ne++) Pe.push(this.value());
+         return this.depth--, Pe
+       }
+       map(ee) {
+         this.enter();
+         const Pe = {};
+         for (let Ne = 0; Ne < ee; Ne++) {
+           const ee = this.value(),
+             Ne = this.value();
+           Pe["__proto__" === ee ? "__proto_" : String(ee)] = Ne
```

#### 19. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L317-L328` → after: `L240-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L240-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L240-L257) · [Before (L317-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L317-L328)

```diff
-       async glbImage(UU) {
-         var jU;
-         let eU = this.glbImages.get(UU.word);
-         if (void 0 === eU) {
-           const jU = this.glbTakenCount.get(UU.word),
-             nU = tU(await this.sources.glbUrl(UU.word), UU);
-           try {
-             eU = SU(await this.fetchFile(nU))
-           } catch (FU) {
-             throw new pU.d("fetch", nU, {
-               cause: FU
-             })
+       ext(ee) {
+         const Pe = this.view.getInt8(this.take(1)),
+           Ne = this.take(ee);
+         if (0 !== Pe) {
+           if (-1 === Pe) {
+             if (1 === ee) return new Date(NaN);
+             if (4 === ee) return new Date(1e3 * this.view.getUint32(Ne, !1));
+             if (8 === ee) {
+               const ee = this.view.getUint32(Ne, !1),
+                 Pe = ee >>> 2,
+                 Me = 4294967296 * (3 & ee) + this.view.getUint32(Ne + 4, !1);
+               return new Date(1e3 * Me + Pe / 1e6)
+             }
+             if (12 === ee) {
+               const ee = this.view.getUint32(Ne, !1),
+                 Pe = 4294967296 * this.view.getInt32(Ne + 4, !1) + this.view.getUint32(Ne + 8, !1);
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L330` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L259) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L330)

```diff
-           this.glbTakenCount.get(UU.word) === jU && this.glbImages.set(UU.word, eU)
+           throw new Error(`msgpack: ext type ${Pe} of ${ee} bytes`)
```

#### 21. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L341-L353` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L269-L270) · [Before (L341-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L341-L353)

```diff
-       let {
-         kind: jU,
-         index: eU,
-         word: nU
-       } = UU;
-       return `${jU}:${eU}:${nU}`
-     }
- 
-     function tU(UU, jU) {
-       if (null === UU) throw new pU.d("fetch", `no URL for image ${fU(jU)}`, {
-         cause: null
-       });
-       return UU
+       const Pe = new xe;
+       return Pe.value(ee, 0), Pe.bytes()
```

#### 22. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L355-L387` → after: `L272-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L272-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L272-L342) · [Before (L355-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L355-L387)

```diff
- 
-     function HU(UU, jU, eU) {
-       var nU, FU, OU;
-       const pU = new Uint8Array(16),
-         KU = new DataView(pU.buffer);
-       return KU.setUint8(0, UU.kind), KU.setUint8(1, UU.index), KU.setUint8(2, jU), KU.setUint32(4, UU.word, !0), KU.setUint32(8, null !== (nU = null === eU || void 0 === eU ? void 0 : eU.id) && void 0 !== nU ? nU : 0, !0), KU.setUint16(12, Math.min(null !== (FU = null === eU ||  … [truncated]
-     }
-     const DU = 1179937895,
-       RU = 1313821514,
-       LU = 5130562;
- 
-     function SU(UU) {
-       var jU;
-       const eU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
-       if (UU.byteLength < 20 || eU.getUint32(0, !0) !== DU || eU.getUint32(16, !0) !== RU) return [];
-       let nU, FU = 20 + eU.getUint32(12, !0);
- ... (17 more removed lines; see GitHub link above)
+     class xe {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(ee, Pe) {
+         if (Pe > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof ee) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+             return void this.u8(ee ? 195 : 194);
+           case "number":
+             return void this.number(ee);
+ ... (55 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L390` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L345) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L390)

```diff
-   44403: (UU, jU, eU) => {
+   43709: (ee, Pe, Ne) => {
```

#### 24. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L392-L395` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L347) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L392-L395)

```diff
-       e: () => qU,
-       h: () => OU,
-       i: () => uU,
-       j: () => pU
+       d: () => Ye
```

#### 25. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L397-L401` → after: `L349-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L349-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L349-L355) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L397-L401)

```diff
-     var nU = eU(44363),
-       FU = eU(41998);
-     const OU = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+     var Me = Ne(43694);
+     const qe = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class ye {
+       constructor(ee) {
+         this.buf = ee, this.at = 0, this.view = null
```

#### 26. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L403-L404` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L357-L358) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L403-L404)

```diff
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+       bool() {
+         return 0 !== this.u8()
```

#### 27. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L406-L409` → after: `L360-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L360-L368) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L406-L409)

```diff
-       setPageFiles(UU) {
-         this.change((() => {
-           this.page = UU
-         }))
+       long() {
+         let ee = this.u8(),
+           Pe = 127 & ee,
+           Ne = 128;
+         for (; 128 & ee;) {
+           if (Ne > 2 ** 63) throw new RangeError("avro: varint too long");
+           ee = this.u8(), Pe += (127 & ee) * Ne, Ne *= 128
+         }
+         return Pe % 2 === 1 ? -(Pe + 1) / 2 : Pe / 2
```

#### 28. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L411-L416` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L370-L372) · [Before (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L411-L416)

```diff
-       setSessionFiles(UU) {
-         const jU = void 0 !== this.session && void 0 === UU;
-         if (this.change((() => {
-             this.session = UU
-           })), jU)
-           for (const eU of [...this.pageListeners]) eU()
+       float() {
+         const ee = this.take(4);
+         return this.floats().getFloat32(ee, !0)
```

#### 29. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L418-L419` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L374-L376) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L418-L419)

```diff
-       showsPage() {
-         return void 0 === this.session
+       double() {
+         const ee = this.take(8);
+         return this.floats().getFloat64(ee, !0)
```

#### 30. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L421-L423` → after: `L378-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L378-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L378-L389) · [Before (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L421-L423)

```diff
-       onPageShown(UU) {
-         return this.pageListeners.add(UU), () => {
-           this.pageListeners.delete(UU)
+       str() {
+         const ee = this.size(),
+           Pe = this.take(ee),
+           Ne = Pe + ee;
+         if (ee <= 32) {
+           let ee = "";
+           for (let Me = Pe; Me < Ne; Me++) {
+             const ye = this.buf[Me];
+             if (ye >= 128) return qe.decode(this.buf.subarray(Pe, Ne));
+             ee += String.fromCharCode(ye)
+           }
+           return ee
```

#### 31. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L426-L427` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L393-L394) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L426-L427)

```diff
-       setFollower(UU) {
-         this.follower = UU, this.startFollower()
+       bytes() {
+         return this.fixed(this.size())
```

#### 32. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L429-L432` → after: `L396-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L396-L398) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L429-L432)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const UU of [...this.wantedListeners]) UU();
-         this.startFollower()
+       fixed(ee) {
+         const Pe = this.take(ee);
+         return this.buf.slice(Pe, Pe + ee)
```

#### 33. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L434-L436` → after: `L400-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L400-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L400-L409) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L434-L436)

```diff
-       onWanted(UU) {
-         return this.wantedListeners.add(UU), () => {
-           this.wantedListeners.delete(UU)
+       index(ee) {
+         const Pe = this.long();
+         if (!(Pe >= 0 && Pe < ee)) throw new RangeError(`avro: index ${Pe} of ${ee}`);
+         return Pe
+       }
+       wx(ee) {
+         const Pe = [];
+         for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
+           Ne = this.block(Ne);
+           for (let Me = 0; Me < Ne; Me++) Pe.push(ee(this))
```

#### 34. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L439-L441` → after: `L413-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L413-L419) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L439-L441)

```diff
-       onChange(UU) {
-         return this.listeners.add(UU), () => {
-           this.listeners.delete(UU)
+       map(ee) {
+         const Pe = {};
+         for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
+           Ne = this.block(Ne);
+           for (let Me = 0; Me < Ne; Me++) {
+             Pe[this.str()] = ee(this)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L444-L448` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L434-L437) · [Before (L444-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L444-L448)

```diff
-       startFollower() {
-         const UU = this.follower;
-         this.isWanted && null !== UU && (this.follower = null, UU((() => {
-           this.follower = UU
-         })))
+       size() {
+         const ee = this.long();
+         if (ee < 0) throw new RangeError(`avro: length ${ee}`);
+         return ee
```

#### 36. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L450-L453` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L439-L442) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L450-L453)

```diff
-       change(UU) {
-         const jU = this.current;
-         if (UU(), this.current !== jU)
-           for (const eU of this.listeners) eU()
+       u8() {
+         const ee = this.buf[this.at];
+         if (void 0 === ee) throw new RangeError("avro: truncated");
+         return this.at++, ee
```

#### 37. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L455` → after: `L444-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L444-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L444-L510) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L455)

```diff
-     };
+       take(ee) {
+         const Pe = this.at;
+         if (ee > this.buf.length - Pe) throw new RangeError("avro: truncated");
+         return this.at = Pe + ee, Pe
+       }
+     }
+ 
+     function Ye(ee, Pe) {
+       const Ne = new ye(Pe),
+         qe = (0, Me.ib)(ee, Ne);
+       return Ne.end(), qe
+     }
+   },
+   43694: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       $: () => Qe,
+ ... (51 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L459-L473` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L687) · [Before (L459-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L459-L473)

```diff
-         ...UU,
-         armourAtlasUrl: () => {
-           var eU, nU;
-           return null !== (eU = null === (nU = jU()) || void 0 === nU ? void 0 : nU.armourAtlasUrl()) && void 0 !== eU ? eU : UU.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: eU => TU(jU(), (UU => UU.LIFEFORM_ATLAS_PATHS[eU]), (() => UU.lifeformAtlasUrl(eU))),
-         groupAtlasUrl: eU => TU(jU(), (UU => UU.GROUP_ATLAS_PATHS[eU]), (() => UU.groupAtlasUrl(eU))),
-         particleItemUrl: nU => wU(jU(), (async () => {
-           const UU = await eU.e(54).then((() => eU(56821))).catch((() => null));
-           return (null === UU || void 0 === UU ? void 0 : UU.particleItemSprite(nU)) || null
-         }), (() => UU.particleItemUrl(nU))),
-         blockImageUrl: eU => wU(jU(), (async () => {
-           var UU, jU;
-           return null !== (UU = null === (jU = await KU()) || void 0 === jU ? void 0 : jU.blockImageName(eU)) && void 0 !== UU ? UU : null
-         }), (() => UU.blockImageUrl(eU)))
+         entityName: ee.str()
```

#### 39. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L477-L478` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L691-L693) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L477-L478)

```diff
-     function KU() {
-       return (0, FU.l)().catch((() => null))
+     function Je(ee) {
+       const Pe = ee.index(4);
+       return 0 === Pe ? ee.str() : 1 === Pe ? ee.long() : 2 === Pe ? ee.bool() : De(ee)
```

#### 40. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L481-L488` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L696-L699) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L481-L488)

```diff
-     function TU(UU, jU, eU) {
-       return wU(UU, (async () => {
-         var UU;
-         const eU = await KU(),
-           nU = null === eU ? null : jU(eU),
-           FU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.slice(nU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
-         return "Player_Atlas" === FU ? null : FU
-       }), eU)
+     function ve(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return ee.map(Je)
+       }(ee)
```

#### 41. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L490-L494` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L701-L705) · [Before (L490-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L490-L494)

```diff
-     async function wU(UU, jU, eU) {
-       if (null !== UU) {
-         const eU = await jU(),
-           nU = null === eU ? null : UU.textureUrl(eU);
-         if (null !== nU) return nU
+ 
+     function pe(ee) {
+       return {
+         translationKey: ee.str(),
+         params: ve(ee)
```

#### 42. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L501-L509` → after: `L710-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L710-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L710-L718) · [Before (L501-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L501-L509)

```diff
-       const jU = [nU.i.ArmourAtlas, nU.i.LifeformAtlas, nU.i.GroupAtlas, nU.i.BlockImage, nU.i.Particle];
-       UU.reload(jU, (UU => {
-         switch (UU.kind) {
-           case nU.i.Particle:
-             return UU.index === nU.m.Item;
-           case nU.i.LifeformAtlas:
-             return UU.word !== qU;
-           default:
-             return !0
+       return 0 === ee.index(2) ? null : ee.str()
+     }
+ 
+     function ne(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           color: Ae(ee),
+           colour: Ae(ee),
+           fontSize: Ae(ee)
```

#### 43. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L511` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L720) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L511)

```diff
-       }))
+       }(ee)
```

#### 44. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L523-L526` → after: `L723-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L723-L727) · [Before (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L523-L526)

```diff
-     function FU() {
-       TU((() => {
-         window.location.reload()
-       }))
+     function Ue(ee) {
+       return {
+         icon: ee.str(),
+         style: ne(ee)
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L529-L530` → after: `L730-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L730-L738) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L529-L530)

```diff
-     function OU() {
-       return new Promise((() => {}))
+     function we(ee) {
+       const Pe = ee.index(3);
+       return 0 === Pe ? {
+         string: ee.str()
+       } : 1 === Pe ? {
+         styledEntityName: De(ee)
+       } : {
+         styledTranslatedText: pe(ee)
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L534-L536` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L742-L743) · [Before (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L534-L536)

```diff
-       TU((() => {
-         window.location.replace(UU(window.location.href))
-       }))
+       const Pe = ee.index(3);
+       return 0 === Pe ? null : 1 === Pe ? ee.str() : ee.long()
```

#### 47. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L540-L547` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L747) · [Before (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L540-L547)

```diff
-       Promise.resolve().then((() => eU(123))).then((jU => {
-         let {
-           currentUrl: eU
-         } = jU;
-         pU((() => eU.mergeSearchParamsInto(UU)))
-       }), (() => {
-         pU((() => UU))
-       }))
+       return 0 === ee.index(2) ? null : ee.float()
```

#### 48. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L551-L558` → after: `L751-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L751-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L751-L758) · [Before (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L551-L558)

```diff
-       null !== window.onbeforeunload ? Promise.resolve().then((() => eU(2427))).then((jU => {
-         let {
-           prepareForUnloadWithoutConfirmation: eU
-         } = jU;
-         try {
-           eU()
-         } catch (nU) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", nU), window.onbeforeunload = null
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           color: Ae(ee),
+           colour: Ae(ee),
+           fontWeight: Ee(ee),
+           fontStyle: Ae(ee),
+           fontSize: Ae(ee),
+           opacity: Te(ee)
```

#### 49. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L560-L563` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L760) · [Before (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L560-L563)

```diff
-         UU()
-       }), (() => {
-         window.onbeforeunload = null, UU()
-       })) : UU()
+       }(ee)
```

#### 50. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L585-L595` → after: `L763-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L763-L768) · [Before (L585-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L585-L595)

```diff
-     function AU() {
-       var UU;
-       const jU = (0, pU.I)(),
-         eU = function(UU, jU) {
-           return {
-             sampleCount: UU.antiAliasing ? 4 : 1,
-             n: (0, pU.x)(UU.pixelScale, jU),
-             pixelated: (0, pU.v)(UU.pixelSmoothing)
-           }
-         }(FU.e.get("clientEscMenuOptions"), jU);
-       return eU.sampleCount > 1 && (0, TU.b)() && (eU.sampleCount = 1), eU.n = null !== (UU = (0, TU.k)()) && void 0 !== UU ? UU : eU.n, nU.l.includes((0, qU.getSoftwareRenderer)()) && (eU.sampleCount = 1, eU.n = Math.max(eU.n, (0, pU.x)(uU.q.pixelScale, jU))), eU
+     function ge(ee) {
+       return {
+         str: we(ee),
+         style: oe(ee),
+         clickableUrl: Ae(ee)
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L602-L603` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L771-L772) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L602-L603)

```diff
-     function zU() {
-       for (const UU of WU) UU()
+     function Ge(ee) {
+       return ee.str()
```

#### 52. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L606-L609` → after: `L775-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L775-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L775-L790) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L606-L609)

```diff
-     function fU() {
-       if (null === lU) {
-         const UU = document.createElement("div");
-         UU.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", UU.setAttribute("aria-hidden", "true"), document.body.append(UU), JU = UU, lU = new pU.b(UU, zU)
+     function re(ee) {
+       return ee.wx(Ge)
+     }
+ 
+     function Be(ee) {
+       return 0 === ee.index(2) ? null : re(ee)
+     }
+ 
+     function Ce(ee) {
+       return {
+         type: ee.str(),
+         progress: ee.float(),
+         width: Ae(ee),
+         height: Ae(ee),
+         colours: Be(ee),
+         backgroundColour: Ae(ee)
```

#### 53. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L615-L617` → after: `L795-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L795-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L795-L799) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L615-L617)

```diff
-       const jU = (0, pU.j)(),
-         [eU, nU] = fU().size(jU);
-       return (0, pU.i)(eU, nU, jU, UU.n)
+       return {
+         type: ee.str(),
+         action: ee.str(),
+         style: oe(ee)
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L621-L626` → after: `L803-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L803-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L803-L818) · [Before (L621-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L621-L626)

```diff
-       var jU, eU, nU, FU;
-       const OU = (0, pU.j)(),
-         [TU, wU] = fU().size(OU);
-       if (TU <= 0 || wU <= 0) return null;
-       const qU = (0, pU.i)(TU, wU, OU, AU().n);
-       return (0, pU.e)(UU, qU), UU.style.left = `${null!==(jU=null===(eU=aU)||void 0===eU?void 0:eU.rect.left)&&void 0!==jU?jU:0}px`, UU.style.top = `${null!==(nU=null===(FU=aU)||void 0===FU?void 0:FU.rect.top)&&void 0!==nU?nU:0}px`, (0, KU.jb)(UU.style, aU), qU
+       const Pe = ee.index(7);
+       return 0 === Pe ? {
+         string: ee.str()
+       } : 1 === Pe ? {
+         entityName: De(ee)
+       } : 2 === Pe ? {
+         translatedText: pe(ee)
+       } : 3 === Pe ? {
+         styledIcon: Ue(ee)
+       } : 4 === Pe ? {
+         LP: ge(ee)
+       } : 5 === Pe ? {
+         styledProgressBar: Ce(ee)
+       } : {
+         styledKeyBinding: fe(ee)
+       }
```

#### 55. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L630` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L822) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L630)

```diff
-       aU = UU, fU(), (0, KU.bb)(JU.style, UU, ""), zU()
+       return ee.wx(Ie)
```

#### 56. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L633-L634` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L826-L827) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L633-L634)

```diff
-     function RU(UU, jU) {
-       UU.style.imageRendering = (0, pU.L)(jU.pixelated)
+     function ce(ee) {
+       return Oe[ee.index(5)]
```

#### 57. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L637-L645` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L830-L831) · [Before (L637-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L637-L645)

```diff
-     function LU(UU, jU) {
-       const eU = (0, OU.q)("appManagerUpdated|clientEscMenuOptions", (() => {
-           RU(UU, AU()), jU()
-         })),
-         nU = (0, TU.s)(jU),
-         FU = (0, wU.r)(jU);
-       return fU(), WU.add(jU), () => {
-         eU(), nU(), FU(), WU.delete(jU)
-       }
+     function ae(ee) {
+       return 0 === ee.index(2) ? null : ee.double()
```

#### 58. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L647-L672` → after: `L833-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L833-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L833-L844) · [Before (L647-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L647-L672)

```diff
-   },
-   44411: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => OU
-     });
-     var nU = eU(44413),
-       FU = eU(44403);
-     const OU = new class {
-       constructor(UU) {
-         this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(UU) {
-         if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
- ... (10 more removed lines; see GitHub link above)
+ 
+     function be(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           ly: ae(ee),
+           Qy: ee.double(),
+           xy: ee.double(),
+           Ry: ee.bool(),
+           description: ie(ee),
+           Ly: ee.str(),
+           scale: ae(ee),
+           rotation: ae(ee)
```

#### 59. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L675-L689` → after: `L924-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L924-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L924-L977) · [Before (L675-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L675-L689)

```diff
-       unwantedLeave(UU) {
-         UU && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
-       }
-       rejoinHold() {
-         return this.hold
-       }
-       releaseHold(UU) {
-         null !== UU && UU === this.hold && this.release()
-       }
-       release() {
-         if (null === this.hold) return;
-         const UU = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, UU && this.setGame(void 0)
+     }
+     const tP = ["playerGone", "rateLimited"];
+ 
+     function lP(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return tP[ee.index(2)]
+       }(ee)
+     }
+ 
+     function sP(ee) {
+       return ee.float()
+     }
+ 
+     function QP(ee) {
+       return ee.wx(sP)
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L691-L692` → after: `L979-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L979-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L979-L986) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L691-L692)

```diff
-       setSettled(UU) {
-         this.settle = UU, this.update()
+     }
+ 
+     function XP(ee) {
+       return {
+         Ge: ee.str(),
+         Be: Ae(ee),
+         Ce: Ae(ee),
+         fe: re(ee)
```

#### 61. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L694-L695` → after: `L988-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L988-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L988-L999) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L694-L695)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, nU.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+     }
+ 
+     function dP(ee) {
+       return ee.wx(XP)
+     }
+ 
+     function VP(ee) {
+       return {
+         UP: ee.str(),
+         x: ee.long(),
+         y: ee.long(),
+         z: ee.long()
```

#### 62. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L697-L773` → after: `L1001-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1001-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1001-L1026) · [Before (L697-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L697-L773)

```diff
-     }(FU.h)
-   },
-   44370: (UU, jU, eU) => {
-     eU.d(jU, {
-       B: () => NU,
-       d: () => wU,
-       f: () => RU,
-       h: () => qU,
-       l: () => EU,
-       o: () => lU,
-       p: () => oU,
-       t: () => XU,
-       x: () => ZU,
-       z: () => rU
-     });
-     var nU = eU(3470),
- ... (61 more removed lines; see GitHub link above)
+     }
+ 
+     function FP(ee) {
+       return ee.wx(VP)
+     }
+ 
+     function SP(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           qN: ee.float(),
+           yN: ee.long(),
+           YN: ee.long()
+         }
+       }(ee)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L786-L790` → after: `L1031-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1031-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1031-L1039) · [Before (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L786-L790)

```diff
-       var jU;
-       if (WU = UU, null !== UU) {
-         null === (jU = UU.L_) || void 0 === jU || jU.call(UU, cU);
-         for (const [jU, eU] of aU) LU(UU, jU, eU);
-         aU.clear()
+       return 0 === ee.index(2) ? null : function(ee) {
+         return ee.wx(ZP)
+       }(ee)
+     }
+ 
+     function KP(ee) {
+       return {
+         fP: ee.str(),
+         IP: jP(ee)
```

#### 64. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L794-L795` → after: `L1043-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1043-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1043-L1047) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L794-L795)

```diff
-     function LU(UU, jU, eU) {
-       fU.has(jU) && void 0 !== UU.o_ ? UU.o_(jU, eU) : UU.S_(jU, eU)
+     function zP(ee) {
+       return {
+         blockName: ee.str(),
+         frequency: ee.float()
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L798-L799` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1050-L1051) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L798-L799)

```diff
-     function SU(UU, jU) {
-       WU ? LU(WU, UU, jU) : aU.set(UU, jU)
+     function WP(ee) {
+       return ee.wx(zP)
```

#### 66. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L803-L810` → after: `L1055-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1055-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1055-L1060) · [Before (L803-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L803-L810)

```diff
-       const jU = fU.get(UU);
-       void 0 === jU || jU.decoding || (jU.decoding = !0, JU(jU.bytes, jU.url, jU.orientation).then((eU => {
-         jU.decoding = !1, fU.get(UU) === jU ? (jU.failures = 0, SU(UU, eU)) : eU.close()
-       }), (eU => {
-         jU.decoding = !1, jU.failures++, 1 === jU.failures && console.warn(`shellImages: decoding image ${UU} again failed; trying again until it decodes`, eU), setTimeout((() => {
-           cU(UU)
-         }), Math.min(KU * 2 ** (jU.failures - 1), TU))
-       })))
+       return {
+         sN: ee.str(),
+         QN: ee.str(),
+         frequency: ee.float(),
+         xN: WP(ee)
+       }
```

#### 67. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L813-L815` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1063-L1064) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L813-L815)

```diff
-     function NU() {
-       var UU;
-       return "function" === typeof(null === (UU = WU) || void 0 === UU ? void 0 : UU.BjU)
+     function DP(ee) {
+       return ee.wx(kP)
```

#### 68. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L818-L822` → after: `L1067-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1067-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1067-L1075) · [Before (L818-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L818-L822)

```diff
-     function XU(UU, jU, eU) {
-       const nU = WU;
-       if (void 0 === (null === nU || void 0 === nU ? void 0 : nU.BjU)) return null;
-       const FU = zU++;
-       return nU.BjU(FU, jU, eU, UU), FU
+     function JP(ee) {
+       return {
+         blockName: ee.str(),
+         radius: ee.long(),
+         hN: ee.long(),
+         oP: ee.long(),
+         gP: ee.long(),
+         uN: ee.float()
+       }
```

#### 69. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L826-L827` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1079) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L826-L827)

```diff
-       const jU = zU++;
-       return SU(jU, UU), jU
+       return ee.wx(JP)
```

#### 70. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L829-L884` → after: `L1081-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1081-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1081-L1090) · [Before (L829-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L829-L884)

```diff
-     async function EU(UU, jU) {
-       let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.x,
-         FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
-         OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       if (OU && "string" === typeof jU && function() {
-           if (null === DU) {
-             if ("undefined" === typeof window) return !1;
-             let UU = new URLSearchParams(window.location.search).get("labAtlasReuse");
-             if (null === UU) try {
-               UU = window.localStorage.getItem("labAtlasReuse")
-             } catch {}
-             DU = "off" !== UU
-           }
-           return DU
-         }()) {
-         const nU = function(UU, jU, eU, nU) {
- ... (40 more removed lines; see GitHub link above)
+ 
+     function pP(ee) {
+       return {
+         oP: ee.long(),
+         gP: ee.long(),
+         GP: ee.long(),
+         rP: ee.bool(),
+         BP: KP(ee),
+         tN: DP(ee),
+         LN: vP(ee)
```

#### 71. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L888-L890` → after: `L1094-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1094-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1094-L1104) · [Before (L888-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L888-L890)

```diff
-     function ZU(UU, jU) {
-       const eU = HU.get(jU);
-       void 0 !== eU && (!eU.holders.delete(UU) || eU.holders.size > 0) || YU(jU)
+     function AP(ee) {
+       return ee.wx(pP)
+     }
+ 
+     function nP(ee) {
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           name: ee.str(),
+           VN: Ae(ee)
+         }
+       }(ee)
```

#### 72. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L894-L895` → after: `L1108-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1108-L1113) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L894-L895)

```diff
-       const jU = HU.get(UU);
-       void 0 !== jU && jU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : YU(UU)
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           terrain: nP(ee),
+           FN: vP(ee)
+         }
+       }(ee)
```

#### 73. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L899-L904` → after: `L1117-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L1117-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/352.js#L1117-L1122) · [Before (L899-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/352.js#L899-L904)

```diff
-       var jU;
-       const eU = HU.get(UU);
-       void 0 !== eU && (HU.delete(UU), tU.get(eU.key) === eU && tU.delete(eU.key)), fU.delete(UU);
-       const nU = aU.get(UU);
-       if (nU) return nU.close(), void aU.delete(UU);
-       null === (jU = WU) || void 0 === jU || jU.E_(UU)
+       return 0 === ee.index(2) ? null : function(ee) {
+         return {
+           layers: AP(ee),
+           HN: UP(ee)
+         }
+       }(ee)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   44345: (UU, jU, eU) => {
+   44e3: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L7)

```diff
-       d: () => OU
+       e: () => ye
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L9-L13` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L9-L10) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L9-L13)

```diff
-     let nU = Number.NEGATIVE_INFINITY;
- 
-     function FU() {
-       nU = performance.now()
-     }
+     var Me = Ne(3070),
+       qe = Ne(767);
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L16` → after: `L13-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L13-L19) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L16)

```diff
-       return jU - nU <= UU
+       return null !== ee.gameSource && (0, Me.n)(Pe, ee.gameSource)
+     }
+ 
+     function Ye(ee, Pe) {
+       if (null === ee.gameSource || "" === ee.gameSource || null === Pe) return !0;
+       const Ne = (0, qe.h)(Pe) ? (0, qe.w)(Pe) : null;
+       return null !== Ne && ye(ee, Ne)
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L19` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L22) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L19)

```diff
-   44317: (UU, jU, eU) => {
+   43951: (ee, Pe, Ne) => {
```

#### 6. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L21` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L24) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L21)

```diff
-       b: () => nU
+       c: () => te
```

#### 7. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L23-L32` → after: `L26-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L26-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L26-L92) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L23-L32)

```diff
-     const nU = {
-       stop: () => nU,
-       fade: () => nU,
-       rate: () => nU,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => nU,
-       setPannerAttr: () => nU,
-       setPosition: () => nU,
-       setMuffle: () => nU
+     var Me = Ne(746),
+       qe = Ne(43960),
+       ye = Ne(41562);
+     async function Ye(ee) {
+       const Pe = await (0, qe.g)({
+         Helmet: Ne(43962),
+         Chestplate: Ne(43965),
+         Gauntlets: Ne(43970),
+         Leggings: Ne(43974),
+         Boots: Ne(43978)
+       } [Me.b[ee]]);
+       try {
+         return (0, ye.t)(Pe)
+       } finally {
+         Pe.close()
+       }
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L35-L80` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L95) · [Before (L35-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L35-L80)

```diff
-   44347: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => qU,
-       f: () => wU,
-       g: () => TU
-     });
-     var nU = eU(7970),
-       FU = eU(4301),
-       OU = eU(7849);
-     let pU = !1,
-       KU = !1;
- 
-     function TU(UU) {
-       pU = !0;
-       try {
-         UU()
- ... (30 more removed lines; see GitHub link above)
+   43879: (ee, Pe, Ne) => {
```

#### 9. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L84` → after: `L99-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L99-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L99-L125) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L84)

```diff
-     const nU = 2e3
+     var Me = Ne(1033),
+       qe = Ne(1024),
+       ye = Ne(5984);
+     const Ye = new class {
+       constructor(ee) {
+         this.deps = ee, this.enabled = void 0, this.restoredCount = 0
+       }
+       beforeFrame(ee, Pe) {
+         this.enabled ??= this.deps.on();
+         const Ne = this.enabled && this.restoredCount < 3 && this.deps.hidden(Pe),
+           {
+             L_: Me
+           } = ee;
+         null === Me || void 0 === Me || Me(Ne)
+       }
+       lost(ee) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L86` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L127) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L86)

```diff
-   44447: (UU, jU, eU) => {
+   43948: (ee, Pe, Ne) => {
```

#### 11. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L89` → after: `L130-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L130-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L130-L518) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L89)

```diff
-       h: () => OU,
+       g: () => He,
+       i: () => xe,
+       j: () => Re,
+       l: () => ue
+     });
+     var Me = Ne(41553),
+       qe = Ne(41545),
+       ye = Ne(43951),
+       Ye = Ne(43960);
+     const te = 396,
+       le = 1,
+       se = 2,
+       Qe = 3,
+       xe = {
+         Glb: 1,
+         LifeformAtlas: 2,
+ ... (373 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L92` → after: `L521-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L521-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L521-L531) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L92)

```diff
-     let nU = null;
+     const Me = 1e3;
+ 
+     function qe() {
+       le((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function ye() {
+       return new Promise((() => {}))
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L95` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L534-L536) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L95)

```diff
-       nU = UU
+       le((() => {
+         window.location.replace(ee(window.location.href))
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L99-L104` → after: `L540-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L540-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L540-L563) · [Before (L99-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L99-L104)

```diff
-       nU === UU && (nU = null)
-     }
- 
-     function pU() {
-       var UU;
-       null === (UU = nU) || void 0 === UU || UU()
+       Promise.resolve().then((() => Ne(114))).then((Pe => {
+         let {
+           currentUrl: Ne
+         } = Pe;
+         Ye((() => Ne.mergeSearchParamsInto(ee)))
+       }), (() => {
+         Ye((() => ee))
+       }))
+     }
+ 
+     function le(ee) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => Ne(2398))).then((Pe => {
+         let {
+           prepareForUnloadWithoutConfirmation: Ne
+         } = Pe;
+         try {
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L107-L111` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L566) · [Before (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L107-L111)

```diff
-   44326: (UU, jU, eU) => {
-     function nU(UU, jU) {
-       if (!Object.prototype.hasOwnProperty.call(UU, jU)) throw new TypeError("attempted to use private field on non-instance");
-       return UU
-     }
+   43992: (ee, Pe, Ne) => {
```

#### 16. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L120-L124` → after: `L570-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L570-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/353.js#L570-L615) · [Before (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/353.js#L120-L124)

```diff
-     var nU = 0;
- 
-     function FU(UU) {
-       return "__private_" + nU++ + "_" + UU
-     }
+     var Me = Ne(44e3),
+       qe = Ne(43986);
+     const ye = new class {
+       constructor(ee) {
+         this.pack = ee, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ee.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(ee) {
+         if (void 0 === ee && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const Pe = this.inGame();
+         if (this.game = ee, this.update(), this.inGame() !== Pe)
+           for (const Ne of this.gameListeners) Ne()
+       }
+       inGame() {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   44465: (UU, jU, eU) => {
+   43888: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L7-L8` → after: `L90-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L90-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/354.js#L90-L97) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/354.js#L7-L8)

```diff
-       f: () => TU,
-       g: () => qU
+       g: () => Qe,
+       h: () => De,
+       k: () => Le,
+       m: () => ke,
+       q: () => We,
+       r: () => ve,
+       v: () => pe,
+       z: () => ze
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L10-L37` → after: `L99-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L99-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/354.js#L99-L227) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/354.js#L10-L37)

```diff
-     var nU = eU(2698),
-       FU = eU(1670),
-       OU = eU(44153),
-       pU = eU(44155),
-       KU = eU(44174);
-     const TU = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(UU) {
-         const jU = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const nU of UU.bO) {
- ... (12 more removed lines; see GitHub link above)
+     var Me = Ne(3402),
+       qe = Ne(5858);
+     const ye = 8388608,
+       Ye = 65536;
+     const te = 1e3,
+       le = 3e4;
+     class se extends Error {
+       constructor(ee, Pe, Ne) {
+         super(`${"fetch"===ee?"fetching":"decoding"} ${Pe} failed`, Ne), this.stage = ee, this.source = Pe, this.name = "ShellImageError"
+       }
+     }
+     async function Qe(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.y,
+         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return me(await xe(ee, Pe), "string" === typeof ee ? ee : null, Ne)
+     }
+ ... (113 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L39-L94` → after: `L229-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L229-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/354.js#L229-L256) · [Before (L39-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/354.js#L39-L94)

```diff
-         }
-         for (const nU of UU.dO) {
-           const UU = this.members.get(nU);
-           var eU;
-           if (UU) this.members.delete(nU), jU.removed.push({
-             playerId: nU,
-             name: null !== (eU = UU.name) && void 0 !== eU ? eU : void 0
-           })
-         }
-         return jU
-       }
-       has(UU) {
-         return this.members.has(UU)
-       }
-       ids() {
-         return [...this.members.keys()]
- ... (40 more removed lines; see GitHub link above)
+           return Fe
+         }()) {
+         const Me = function(ee, Pe, Ne, Me) {
+           const qe = `${Ne} ${ee}`,
+             ye = de.get(qe);
+           if (void 0 === ye) {
+             const ye = {
+               key: qe,
+               holders: new Set([Me]),
+               loaded: Je(ee, Pe, Ne, !0)
+             };
+             return de.set(qe, ye), ye.loaded.then((ee => {
+               Ve.set(ee.id, ye)
+             }), (() => {
+               de.get(qe) === ye && de.delete(qe)
+             })), ye.loaded
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L96-L274` → after: `L258-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L258-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/354.js#L258-L291) · [Before (L96-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/354.js#L96-L274)

```diff
-           added: FU,
-           removed: KU,
-           settingChanges: wU
-         } = TU.apply(jU),
-         qU = new Set;
-       for (const nU of wU)
-         for (const UU in nU.settings) qU.add(UU);
-       const uU = eU || FU.length > 0 || KU.length > 0;
-       (uU || qU.has("hideNameSeed")) && function() {
-         const UU = new Map;
-         for (const jU of TU.ids()) {
-           const eU = TU.getName(jU),
-             nU = TU.getSetting(jU, "hideNameSeed");
-           void 0 !== eU && void 0 !== nU && null !== nU && UU.set(eU, nU)
-         }
-         nU.e.replaceAll(UU)
- ... (163 more removed lines; see GitHub link above)
+           width: Qe,
+           height: Re
+         } = se,
+         Le = He++;
+       return Me && Qe * Re * 4 >= ((0, qe.i)() ? Ye : ye) && Xe.set(Le, {
+         bytes: le.slice(),
+         url: te,
+         orientation: Ne,
+         decoding: !1,
+         failures: 0
+       }), je(Le, se), {
+         id: Le,
+         width: Qe,
+         height: Re
+       }
+     }
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/355.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/355.js#L4-L9)

```diff
-   44514: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       iconPackKib: () => AU,
-       loadIconPack: () => TU,
-       packedBlockTexture: () => qU,
-       packedItemSprite: () => uU
+   43930: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => qe,
+       h: () => ye
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L11-L15` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/355.js#L9) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/355.js#L11-L15)

```diff
-     let nU = null,
-       FU = null,
-       OU = null;
-     const pU = new Map,
-       KU = new Set;
+     let Me = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L18-L55` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/355.js#L12) · [Before (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/355.js#L18-L55)

```diff
-       const UU = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return OU ??= (async () => {
-         const jU = await fetch(`${eU.p}${UU}`, {
-           priority: "low"
-         });
-         if (!jU.ok) throw new Error(`HTTP ${jU.status}`);
-         const OU = await jU.blob(),
-           pU = new DataView(await OU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           KU = JSON.parse(await OU.slice(4, 4 + pU).text());
-         let TU = 4 + pU;
-         const wU = UU => {
-             const jU = new Map;
-             for (const [eU, nU] of UU) jU.set(eU, {
-               start: TU,
-               end: TU + nU
-             }), TU += nU;
- ... (22 more removed lines; see GitHub link above)
+       Me = performance.now()
```

#### 4. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L59` → after: `L16-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L16-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/355.js#L16-L53) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/355.js#L59)

```diff
-       return wU("blocks", UU, jU)
+       return Pe - Me <= ee
+     }
+   },
+   43897: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Me
+     });
+     const Me = {
+       stop: () => Me,
+       fade: () => Me,
+       rate: () => Me,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => Me,
+       setPannerAttr: () => Me,
+       setPosition: () => Me,
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L63` → after: `L57-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L57-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/355.js#L57-L99) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/355.js#L63)

```diff
-       return wU("items", UU, jU)
+       if (Ye) return !1;
+       switch (ee) {
+         case Me.M.MouseDown:
+         case Me.M.MouseUp:
+         case Me.M.TouchStart:
+         case Me.M.TouchEnd:
+         case Me.M.TouchCancel:
+         case Me.M.TouchButton:
+           return !0;
+         case Me.M.KeyDown:
+         case Me.M.KeyUp:
+           return 0 === (Pe & qe.d.Repeat) && !(0, ye.g)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L67` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/355.js#L103-L123) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/355.js#L67)

```diff
-       return null === nU ? 0 : Math.round(nU.size / 1024)
+       var ee;
+       null === (ee = Me) || void 0 === ee || ee()
+     }
+   },
+   43904: (ee, Pe, Ne) => {
+     function Me(ee, Pe) {
+       if (!Object.prototype.hasOwnProperty.call(ee, Pe)) throw new TypeError("attempted to use private field on non-instance");
+       return ee
+     }
+     Ne.d(Pe, {
+       c: () => Me
+     })
+   },
+   43913: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => qe
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/356.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   44618: (UU, jU, eU) => {
+   44052: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Re,
+       f: () => le,
+       g: () => Qe
+     });
+     var Me = Ne(2645),
+       qe = Ne(1665),
+       ye = Ne(43694),
+       Ye = Ne(43698),
+       te = Ne(43713);
+     const le = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(ee) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/356.js#L148) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/356.js#L6)

```diff
-       default: () => nU
+       packetTapSource: () => Re
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L63` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/356.js#L150-L274) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/356.js#L8-L63)

```diff
-     const nU = {
-       welcome: eU.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: eU.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: eU.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: eU.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: eU.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: eU.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: eU.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: eU.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: eU.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: eU.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: eU.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: eU.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: eU.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: eU.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: eU.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var Me = Ne(2676),
+       qe = Ne(43666),
+       ye = Ne(7832),
+       Ye = Ne(44052),
+       te = Ne(41496),
+       le = Ne(23),
+       se = (Ne(1818), Ne(41968), Ne(7847));
+ 
+     function Qe(ee) {
+       const Pe = ee.host(),
+         Ne = [],
+         Me = [NaN, NaN, NaN];
+       let ye = Number.MAX_SAFE_INTEGER,
+         Ye = !1;
+       if (null !== Pe && void 0 !== Pe && Pe.isCoreRunning)
+         if (Pe.api.readPosition(Pe.api.localId, Me)) {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L4)

```diff
-   44955: (UU, jU, eU) => {
+   44098: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L6-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L6-L9)

```diff
-       AchievementsMenuBody: () => NU,
-       AchievementsTabLabel: () => HU,
-       AchievementsTabShown: () => SU,
-       default: () => RU
+       iconPackKib: () => Re,
+       loadIconPack: () => le,
+       packedBlockTexture: () => Qe,
+       packedItemSprite: () => xe
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L11-L64` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L11-L15) · [Before (L11-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L11-L64)

```diff
-     eU(42035);
-     var nU = eU(70),
-       FU = eU(460),
-       OU = eU(1414),
-       pU = eU(1527),
-       KU = eU(2004),
-       TU = eU(44560),
-       wU = eU(44558),
-       qU = eU(44963),
-       uU = eU(44973),
-       AU = eU(45008),
-       lU = eU(44982),
-       JU = eU(45015),
-       WU = eU(42059),
-       aU = eU(45039),
-       zU = eU(39160),
- ... (38 more removed lines; see GitHub link above)
+     let Me = null,
+       qe = null,
+       ye = null;
+     const Ye = new Map,
+       te = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L67-L91` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L18-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L18-L43) · [Before (L67-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L67-L91)

```diff
-       const UU = (0, wU.h)(),
-         jU = !0 === UU.hidden;
-       (0, nU.useEffect)((() => {
-         jU && OU.d.openPage(FU.q.SETTINGS)
-       }), [jU]);
-       const eU = (0, wU.l)(),
-         pU = (0, lU.h)(),
-         [TU] = (0, nU.useState)(aU.c);
-       (0, nU.useEffect)((() => {
-         (0, KU.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, aU.b)()
-       }), []);
-       const qU = (0, WU.g)(eU ? null : JU.h),
-         uU = (0, JU.k)("loaded" === qU.status ? qU.response : null, JU.d);
-       return eU || null !== uU.snapshot ? (0, fU.jsx)(NU, {
- ... (9 more removed lines; see GitHub link above)
+       const ee = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return ye ??= (async () => {
+         const Pe = await fetch(`${Ne.p}${ee}`, {
+           priority: "low"
+         });
+         if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
+         const ye = await Pe.blob(),
+           Ye = new DataView(await ye.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           te = JSON.parse(await ye.slice(4, 4 + Ye).text());
+         let le = 4 + Ye;
+         const se = ee => {
+             const Pe = new Map;
+             for (const [Ne, Me] of ee) Pe.set(Ne, {
+               start: le,
+               end: le + Me
+             }), le += Me;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L94-L113` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L46-L55) · [Before (L94-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L94-L113)

```diff
-     function LU(UU) {
-       let {
-         failed: jU
-       } = UU;
-       const {
-         t: eU
-       } = (0, pU.P)();
-       return (0, fU.jsx)(zU.c, {
-         className: "AchievementsMenu",
-         children: (0, fU.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, fU.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: jU && (0, fU.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: eU("achievements:loadFailed")
- ... (4 more removed lines; see GitHub link above)
+     function se(ee, Pe, Ne) {
+       if (null === Ne) return null;
+       const ye = `${ee}/${Pe}`;
+       if (null === Me || null === qe) return te.add(ye), Ne;
+       const le = Ye.get(ye);
+       if (void 0 !== le) return le;
+       const se = qe[ee].get(Pe);
+       if (void 0 === se || te.has(ye)) return Ne;
+       const Qe = URL.createObjectURL(Me.slice(se.start, se.end, "image/png"));
+       return Ye.set(ye, Qe), Qe
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L116-L128` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L58-L59) · [Before (L116-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L116-L128)

```diff
-     function SU(UU) {
-       let {
-         children: jU
-       } = UU;
-       const {
-         hidden: eU
-       } = (0, wU.h)();
-       return !0 === eU ? null : (0, fU.jsx)(fU.Fragment, {
-         children: jU
-       })
-     }
-     async function cU(UU) {
-       if (!TU.achievementClientState.setShowcase(UU)) throw new Error("The showcase request wasn't sent")
+     function Qe(ee, Pe) {
+       return se("blocks", ee, Pe)
```

#### 7. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L131-L193` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L62-L63) · [Before (L131-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L131-L193)

```diff
-     function NU(UU) {
-       let {
-         snapshot: jU,
-         canChange: eU,
-         saveShowcase: nU = (eU ? cU : null),
-         claims: FU = (eU ? DU : null),
-         friends: OU,
-         openOnKey: KU = null,
-         tabsInMenuBar: TU = !0
-       } = UU;
-       const {
-         t: lU
-       } = (0, pU.P)(), JU = {
-         claims: FU,
-         saveShowcase: nU,
-         rarities: (0, wU.d)(),
- ... (47 more removed lines; see GitHub link above)
+     function xe(ee, Pe) {
+       return se("items", ee, Pe)
```

#### 8. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L197-L201` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/357.js#L67) · [Before (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/357.js#L197-L201)

```diff
-       return FU && performance.now() - FU.atMs < nU ? FU.key : null
-     }
- 
-     function KU() {
-       FU = null
+       return null === Me ? 0 : Math.round(Me.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/358.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/358.js#L4-L6)

```diff
-   44963: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => rj
+   44201: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       default: () => Me
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1933-L2145` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/358.js#L9-L63) · [Before (L1933-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/358.js#L1933-L2145)

```diff
-         saveShowcase: KU.c,
-         claim: pU.e
-       },
-       uU = {
-         achAll: !0
-       };
- 
-     function AU(UU, jU) {
-       const [eU, pU] = (0, nU.useState)(null), KU = (0, nU.useRef)(UU);
-       (0, nU.useEffect)((() => {
-         KU.current = UU
-       }), [UU]);
-       const qU = (0, wU.b)(),
-         uU = (0, nU.useMemo)((() => {
-           var jU;
-           if (null === UU || void 0 === UU || !UU.achView || !UU.achAll) return null;
- ... (197 more removed lines; see GitHub link above)
+       welcome: Ne.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Ne.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Ne.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Ne.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Ne.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Ne.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Ne.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Ne.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Ne.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Ne.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Ne.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Ne.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Ne.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Ne.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Ne.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: Ne.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/359.js#L4)

```diff
-   45045: (UU, jU, eU) => {
+   44515: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/359.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/359.js#L6)

```diff
-       BloxdInformation: () => lU
+       AchievementsMenuBody: () => ze,
+       AchievementsTabLabel: () => Ve,
+       AchievementsTabShown: () => je,
+       default: () => Se
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L16` → after: `L11-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L11-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/359.js#L11-L64) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/359.js#L8-L16)

```diff
-     var nU = eU(1527),
-       FU = eU(70),
-       OU = eU(113),
-       pU = eU(1979),
-       KU = eU(858),
-       TU = eU(1899),
-       wU = eU(1435);
-     const qU = (0, FU.lazy)((() => Promise.all([eU.e(189), eU.e(725)]).then((() => eU(10320))))),
-       uU = (0, FU.lazy)((() => eU.e(192).then((() => eU(10331)))));
+     Ne(41603);
+     var Me = Ne(64),
+       qe = Ne(449),
+       ye = Ne(1381),
+       Ye = Ne(1535),
+       te = Ne(1993),
+       le = Ne(44136),
+       se = Ne(44133),
+       Qe = Ne(44519),
+       xe = Ne(44527),
+       Re = Ne(44554),
+       Le = Ne(44531),
+       me = Ne(44556),
+       he = Ne(41622),
+       ue = Ne(44570),
+       He = Ne(38675),
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L19-L39` → after: `L67-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L67-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/359.js#L67-L110) · [Before (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/359.js#L19-L39)

```diff
-       return (0, wU.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, wU.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, wU.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, wU.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, wU.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, wU.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (5 more removed lines; see GitHub link above)
+       const ee = (0, se.c)(),
+         Pe = !0 === ee.hidden;
+       (0, Me.useEffect)((() => {
+         Pe && ye.h.openPage(qe.k.SETTINGS)
+       }), [Pe]);
+       const Ne = (0, se.g)(),
+         Ye = (0, Le.g)(),
+         [le] = (0, Me.useState)(ue.f);
+       (0, Me.useEffect)((() => {
+         (0, te.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, ue.b)()
+       }), []);
+       const Qe = (0, he.h)(Ne ? null : me.f),
+         xe = (0, me.h)("loaded" === Qe.status ? Qe.response : null, me.e);
+       return Ne || null !== xe.snapshot ? (0, Xe.jsx)(ze, {
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L41-L70` → after: `L112-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L112-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/359.js#L112-L168) · [Before (L41-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/359.js#L41-L70)

```diff
-         }), (0, wU.jsx)("p", {
-           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
-         }), (0, wU.jsx)("p", {
-           children: (0, wU.jsx)("b", {
-             children: "Q: Can I remain anonymous?"
-           })
-         }), (0, wU.jsx)("p", {
-           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
-         }), (0, wU.jsx)("p", {
-           children: (0, wU.jsx)("b", {
-             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
-           })
-         }), (0, wU.jsx)("p", {
-           children: "A: Typically, only the first reporter will receive the reward."
-         }), (0, wU.jsx)("p", {
-           children: (0, wU.jsx)("b", {
- ... (14 more removed lines; see GitHub link above)
+         })
+       })
+     }
+ 
+     function je(ee) {
+       let {
+         children: Pe
+       } = ee;
+       const {
+         hidden: Ne
+       } = (0, se.c)();
+       return !0 === Ne ? null : (0, Xe.jsx)(Xe.Fragment, {
+         children: Pe
+       })
+     }
+     async function Ke(ee) {
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L73-L80` → after: `L176-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L176-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/359.js#L176-L193) · [Before (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/359.js#L73-L80)

```diff
-         }), (0, wU.jsx)("p", {
-           children: (0, wU.jsx)("b", {
-             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
-           })
-         }), (0, wU.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
-         })]
-       })
+         })
+       })
+     }
+   },
+   44570: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => te,
+       f: () => Ye,
+       j: () => ye
+     });
+     const Me = 5e3;
+     let qe = null;
+ 
+     function ye(ee) {
+       qe = {
+         key: ee,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L84-L151` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/359.js#L197-L201) · [Before (L84-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/359.js#L84-L151)

```diff
-       const {
-         t: UU
-       } = (0, nU.P)(), [jU, eU] = (0, FU.useState)("partnersAndCredits"), lU = {
-         partnersAndCredits: {
-           title: OU.featureFlags.usePartnerLinks ? UU("homePage:partnersAndCredits") : UU("homePage:credits"),
-           content: (0, wU.jsxs)(wU.Fragment, {
-             children: [(0, wU.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: OU.featureFlags.usePartnerLinks ? UU("homePage:partnersAndCredits") : UU("homePage:credits")
-             }), OU.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: UU("homePage:bloxdIngameRules"),
-           content: (0, wU.jsxs)(wU.Fragment, {
-             children: [(0, wU.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       return qe && performance.now() - qe.atMs < Me ? qe.key : null
+     }
+ 
+     function te() {
+       qe = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/360.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/360.js#L4-L7)

```diff
-   45048: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       blankPhotoCode: () => TU,
-       reportBlankPhoto: () => wU
+   44519: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => pP
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L9-L13` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/360.js#L8-L27) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/360.js#L9-L13)

```diff
-     var nU = eU(2471),
-       FU = eU(1679),
-       OU = eU(113),
-       pU = eU(986),
-       KU = eU(7025);
+     var Me = Ne(64),
+       qe = Ne(80),
+       ye = Ne(1373),
+       Ye = Ne.n(ye),
+       te = Ne(4456),
+       le = Ne(41616),
+       se = Ne(1535),
+       Qe = Ne(4525),
+       xe = Ne(38682),
+       Re = Ne(7086),
+       Le = Ne(44522),
+       me = Ne(44186),
+       he = Ne(1974),
+       ue = Ne(1847),
+       He = Ne(1874),
+       Xe = Ne(44527),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L15-L16` → after: `L29-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L29-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/360.js#L29-L114) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/360.js#L15-L16)

```diff
-     function TU(UU, jU, eU, nU, FU) {
-       return `${UU}-${jU}-${null===eU?"noloss":eU>=nU?"loss_photo":`loss_${(0,KU.i)(nU-eU)}`}-${FU}`
+     function Ze(ee, Pe) {
+       return null !== Pe && ee.achName.toLowerCase() === Pe.toLowerCase()
+     }
+     var je = Ne(5535),
+       Ke = Ne(4930),
+       ze = Ne(1458),
+       We = Ne(2225),
+       ke = Ne(44531),
+       De = Ne(1411);
+ 
+     function Je(ee) {
+       let {
+         friends: Pe,
+         achievementKey: Ne,
+         companion: qe
+       } = ee;
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L20-L24` → after: `L118-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L118-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/360.js#L118-L2145) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/360.js#L20-L24)

```diff
-       var wU, qU;
-       const uU = (0, OU.getOperatingSystem)(),
-         AU = "ios" === uU ? `ios_${(0,pU.e)()}` : uU,
-         lU = TU(null !== (wU = null === (qU = (0, FU._)().gameRender()) || void 0 === qU ? void 0 : qU.renderer) && void 0 !== wU ? wU : "unknown", AU, KU, eU, jU);
-       (0, nU.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${UU} times on ${(0,OU.getBrowserName)()}, then ${jU}`), lU)
+       return Me ? Ne ? ee("achievements:otherFriendsHaveOne") : ee("achievements:otherFriendsHaveMany", {
+         count: Pe
+       }) : Ne ? ee("achievements:friendsHaveOne") : ee("achievements:friendsHaveMany", {
+         count: Pe
+       })
+     }
+ 
+     function pe(ee) {
+       let {
+         friend: Pe
+       } = ee;
+       const Ne = (0, Me.useRef)(null);
+       return (0, Me.useEffect)((() => () => {
+         Ke.c.release(Ne)
+       }), []), (0, De.jsx)("button", {
+         ref: Ne,
+ ... (2012 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/361.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/361.js#L4-L8)

```diff
-   45227: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => wU,
-       f: () => TU,
-       h: () => KU
+   44577: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       BloxdInformation: () => Le
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L10-L3976` → after: `L8-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L8-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/361.js#L8-L83) · [Before (L10-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/361.js#L10-L3976)

```diff
-     var nU = eU(144);
-     const FU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let OU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       pU = FU;
-     new Map, new Map, new Map;
- 
-     function KU(UU) {
-       var jU;
-       return null !== (jU = (0, nU.c)(OU, UU)) && void 0 !== jU ? jU : null
-     }
- 
-     function TU(UU) {
-       var jU;
-       return null !== (jU = (0, nU.c)(pU, UU)) && void 0 !== jU ? jU : null
-     }
- 
- ... (3951 more removed lines; see GitHub link above)
+     var Me = Ne(1535),
+       qe = Ne(64),
+       ye = Ne(99),
+       Ye = Ne(1974),
+       te = Ne(846),
+       le = Ne(1874),
+       se = Ne(1411);
+     const Qe = (0, qe.lazy)((() => Promise.all([Ne.e(189), Ne.e(728)]).then((() => Ne(10139))))),
+       xe = (0, qe.lazy)((() => Ne.e(192).then((() => Ne(10157)))));
+ 
+     function Re() {
+       return (0, se.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, se.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (60 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L3978-L4954` → after: `L85-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L85-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/361.js#L85-L121) · [Before (L3978-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/361.js#L3978-L4954)

```diff
-         rootId: KU,
-         rot: wU
-       } = nU.j[pU].meta, uU = (jU, eU) => {
-         let nU = jU,
-           FU = 1;
-         for (let OU = tU(UU, nU, eU, KU, wU); OU && FU < qU; OU = tU(UU, nU, eU, KU, wU)) nU = OU, FU++;
-         return {
-           end: nU,
-           cells: FU
-         }
-       }, aU = uU(uU([jU, eU, OU], AU).end, JU).end, zU = uU(aU, lU).cells, [fU, , HU] = FU.q[wU][lU];
-       let DU = 1;
-       UU: for (; DU < qU; DU++)
-         for (let jU = 0; jU < zU; jU++)
-           if (!tU(UU, [aU[0] + fU * jU, aU[1] - DU + 1, aU[2] + HU * jU], WU, KU, wU)) break UU;
-       return {
- ... (961 more removed lines; see GitHub link above)
+         t: ee
+       } = (0, Me.D)(), [Pe, Ne] = (0, qe.useState)("partnersAndCredits"), Le = {
+         partnersAndCredits: {
+           title: ye.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits"),
+           content: (0, se.jsxs)(se.Fragment, {
+             children: [(0, se.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: ye.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits")
+             }), ye.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: ee("homePage:bloxdIngameRules"),
+           content: (0, se.jsxs)(se.Fragment, {
+             children: [(0, se.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4957-L5031` → after: `L124-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L124-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/361.js#L124-L151) · [Before (L4957-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/361.js#L4957-L5031)

```diff
- 
-     function QU(UU) {
-       var jU;
-       return null === UU || void 0 === UU ? null : null !== (jU = gU[UU]) && void 0 !== jU ? jU : null
-     }
-     const CU = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       mU = {
-         "Wood Hang Glider": {
-           ...CU,
-           physicsState: {
- ... (59 more removed lines; see GitHub link above)
+       return (0, se.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, se.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(Le).map((Me => (0, se.jsx)(Ye.Z, {
+             active: Pe === Me,
+             onClick: () => {
+               Ne(Me)
+             },
+             children: ee(Le[Me].title)
+           }, Me))), ye.featureFlags.usePartnerLinks && (0, se.jsx)(se.Fragment, {
+             children: (0, se.jsxs)(Ye.Z, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, se.jsx)(le.b, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L12` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/362.js#L4-L7) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/362.js#L4-L12)

```diff
-   45863: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => uU,
-       e: () => nU,
-       i: () => wU,
-       l: () => FU,
-       o: () => pU,
-       s: () => KU,
-       u: () => TU
+   44582: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       blankPhotoCode: () => le,
+       reportBlankPhoto: () => se
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14-L225` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/362.js#L9-L13) · [Before (L14-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/362.js#L14-L225)

```diff
-     const nU = 1.001,
-       FU = .501,
-       OU = .025,
-       pU = .75,
-       KU = .375,
-       TU = 1 - (1 - pU) / (1 - KU);
-     const wU = .08,
-       qU = 4;
- 
-     function uU() {
-       const UU = FU,
-         jU = OU,
-         eU = UU - jU / 2,
-         nU = (2 * UU - 2 * jU) / (2 * qU - 1),
-         pU = [];
-       for (const FU of [-eU, eU])
- ... (196 more removed lines; see GitHub link above)
+     var Me = Ne(2429),
+       qe = Ne(1668),
+       ye = Ne(99),
+       Ye = Ne(973),
+       te = Ne(6899);
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L228-L267` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/362.js#L16) · [Before (L228-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/362.js#L228-L267)

```diff
-       return jU < JU.k || jU >= JU.k + JU.o || Math.floor(UU / JU.s) === Math.floor(nU / JU.s) && Math.floor(eU / JU.s) === Math.floor(FU / JU.s)
-     }
-     const aU = "Splitter",
-       zU = "Sorting Gate",
-       fU = new Set(JU.F),
-       tU = new Set([...JU.F, "Belt Loader", "Fast Loader", zU]),
-       HU = new Set(JU.r),
-       DU = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 0, 1],
-         [0, 0, -1],
-         [0, 1, 0],
-         [0, -1, 0]
-       ];
- 
- ... (24 more removed lines; see GitHub link above)
+       return `${ee}-${Pe}-${null===Ne?"noloss":Ne>=Me?"loss_photo":`loss_${(0,te.i)(Me-Ne)}`}-${qe}`
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L271-L717` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/362.js#L20-L24) · [Before (L271-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/362.js#L271-L717)

```diff
-       return XU(UU(jU, eU, nU))
-     }
- 
-     function EU(UU, jU) {
-       return null !== jU ? (0, cU.d)(cU.o, UU, jU) : 1 === UU ? cU.o : `${cU.o}|meta|rot${UU}`
-     }
- 
-     function BU(UU, jU, eU, nU, FU) {
-       let {
-         rot: OU,
-         half: pU
-       } = FU;
-       const [KU, TU] = (0, cU.n)(OU, pU), wU = oU(UU, jU + KU, eU, nU + TU);
-       return null !== wU && wU.rot === OU && wU.half === cU.s[pU]
-     }
-     var ZU = eU(10055);
- ... (431 more removed lines; see GitHub link above)
+       var se, Qe;
+       const xe = (0, ye.getOperatingSystem)(),
+         Re = "ios" === xe ? `ios_${(0,Ye.c)()}` : xe,
+         Le = le(null !== (se = null === (Qe = (0, qe.eb)().gameRender()) || void 0 === Qe ? void 0 : Qe.renderer) && void 0 !== se ? se : "unknown", Re, te, Ne, Pe);
+       (0, Me.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ee} times on ${(0,ye.getBrowserName)()}, then ${Pe}`), Le)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4-L3821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L3821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L4-L3821) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L4)

```diff
-   45712: (UU, jU, eU) => {
+   45104: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Re,
+       f: () => te
+     });
+     var Me = Ne(9764),
+       qe = Ne(9736),
+       ye = Ne(459),
+       Ye = Ne(6263);
+     const te = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+ ... (3802 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8-L12` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3824) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L8-L12)

```diff
-       g: () => uU,
-       k: () => KU,
-       n: () => tU,
-       p: () => TU,
-       t: () => AU
+       f: () => te
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L46` → after: `L3826-L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3826-L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3826-L3834) · [Before (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L14-L46)

```diff
-     var nU = eU(10036),
-       FU = eU(9945);
-     const OU = nU.n.map((UU => {
-         const jU = (0, nU.h)(UU.source, UU.reach).map((UU => FU.j[UU].id)),
-           eU = "water" === UU.family;
-         return Object.freeze({
-           name: UU.kind,
-           family: UU.family,
-           reach: UU.reach,
-           stepTicks: eU ? 5 : 10,
-           slopeDistance: eU ? 4 : 2,
-           sourceId: FU.j[UU.source].id,
-           fallingId: FU.j[(0, nU.g)(UU.source)].id,
-           flowingIds: Object.freeze(jU),
-           makesSources: "placedWater" === UU.kind,
-           stillId: FU.j[UU.still].id
- ... (17 more removed lines; see GitHub link above)
+     var Me = Ne(9736),
+       qe = Ne(9792),
+       ye = Ne(9798);
+     const Ye = qe.p.map((ee => {
+       let {
+         dx: Pe,
+         dz: Ne
+       } = ee;
+       return [Pe, 0, Ne]
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L50` → after: `L3838-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3838-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3838-L3839) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L50)

```diff
-       return OU.find((jU => jU.name === UU))
+       const Pe = Me.e[ee];
+       return !!Pe && ee !== Me.c && !Pe.model && !Pe.dR && !1 !== Pe.solid && !Pe.Lu
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L54` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3916) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L54)

```diff
-       return null === UU ? void 0 : pU.get(UU)
+       return Ye <= ee && ee <= te
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L56-L59` → after: `L3918-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3918-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3918-L3922) · [Before (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L56-L59)

```diff
-     const wU = new Uint8Array(65536);
-     for (const [DU, RU] of pU) wU[DU] = "source" === RU.state ? 1 : 2;
-     const qU = new Map;
-     for (const DU of OU) qU.set(DU.stillId, DU.family);
+     const se = new Uint8Array(te - Ye + 1);
+     for (let je = Ye; je <= te; je++) se[je - Ye] = (0, qe.p)(Me.e[je].meta.metaStr);
+     const Qe = 64,
+       xe = Qe * Qe,
+       [Re, Le, me, he] = [0, 1, 2, 3];
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L63` → after: `L3926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3926) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L63)

```diff
-       return null !== (jU = null === (eU = TU(UU)) || void 0 === eU ? void 0 : eU.kind.family) && void 0 !== jU ? jU : AU(UU)
+       return "string" === typeof(null === ee || void 0 === ee || null === (Pe = ee.persisted) || void 0 === Pe || null === (Ne = Pe.shared) || void 0 === Ne ? void 0 : Ne.text)
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L66` → after: `L3929-L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3929-L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3929-L3939) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L66)

```diff
-     function AU(UU) {
+     function He(ee, Pe) {
+       let [Ne, , Me] = Pe;
+       const [ye, , Ye] = qe.u[ee][Le];
+       return Ne * ye + Me * Ye
+     }
+ 
+     function Xe(ee, Pe, Ne) {
+       return Ne[1] - Pe[1] || He(ee, Pe) - He(ee, Ne)
+     }
+ 
+     function de(ee, Pe, Ne, ye, te) {
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L68` → after: `L3941-L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3941-L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3941-L3944) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L68)

```diff
-       return null === UU ? null : null !== (jU = qU.get(UU)) && void 0 !== jU ? jU : null
+       let Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee(Pe[0], Pe[1], Pe[2]);
+       if (!(se[Qe - Ye] & 1 << Ne)) return null;
+       const [xe, Re, Le] = qe.u[te][Ne], me = [Pe[0] + xe, Pe[1] + Re, Pe[2] + Le], he = ee(me[0], me[1], me[2]), ue = null === (le = Me.e[he]) || void 0 === le ? void 0 : le.meta;
+       return (null === ue || void 0 === ue ? void 0 : ue.rootId) === ye && ue.rot === te && se[he - Ye] & 1 << (1 ^ Ne) ? me : null
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L72-L73` → after: `L3947-L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3947-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3947-L3972) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L72-L73)

```diff
-     function lU(UU) {
-       return OU.filter((jU => jU.family === UU)).flatMap((UU => [UU.stillId, UU.sourceId, UU.fallingId, ...UU.flowingIds]))
+     function Ve(ee, Pe, Ne, ye) {
+       const Ye = ee(Pe, Ne, ye);
+       if (!le(Ye)) return null;
+       const {
+         rootId: te,
+         rot: se
+       } = Me.e[Ye].meta, xe = (Pe, Ne) => {
+         let Me = Pe,
+           qe = 1;
+         for (let ye = de(ee, Me, Ne, te, se); ye && qe < Qe; ye = de(ee, Me, Ne, te, se)) Me = ye, qe++;
+         return {
+           end: Me,
+           cells: qe
+         }
+       }, ue = xe(xe([Pe, Ne, ye], Re).end, me).end, He = xe(ue, Le).cells, [Xe, , Ve] = qe.u[se][Le];
+       let Fe = 1;
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L78` → after: `L3976-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3976-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3976-L3989) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L78)

```diff
-       return jU && "water" === UU ? JU : 0
+       for (const Ne of function(ee) {
+           let {
+             anchor: Pe,
+             rot: Ne,
+             width: Me,
+             height: ye
+           } = ee;
+           const [Ye, , te] = qe.u[Ne][Le], le = [];
+           for (let qe = 0; qe < ye; qe++)
+             for (let ee = 0; ee < Me; ee++) le.push([Pe[0] + Ye * ee, Pe[1] - qe, Pe[2] + te * ee]);
+           return le
+         }(ee))
+         if (ue(Pe(Ne[0], Ne[1], Ne[2]))) return Ne;
+       return null
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L80-L94` → after: `L3991-L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR3991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L3991-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L3991-L4018) · [Before (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L80-L94)

```diff
-     const aU = 64,
-       zU = 15,
-       fU = 128;
- 
-     function tU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HU() + 1,
-         jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nU.d,
-         eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nU.b;
-       const FU = new Uint8Array(UU);
-       for (const nU of OU) {
-         const OU = ("water" === nU.family ? 1 : 2) << 4,
-           TU = jU && "water" === nU.family ? fU : 0,
-           wU = OU | TU | WU(nU.family, jU);
-         for (const jU of [nU.stillId, nU.sourceId]) jU < UU && (FU[jU] = wU);
-         for (const jU of [nU.fallingId, ...nU.flowingIds]) jU < UU && (FU[jU] = eU ? OU | TU | aU | ("flowing" !== (KU = pU.get(jU)).state ? 0 : 2 + Math.round(12 * KU.distance / KU.kind.reach)) : wU)
+ 
+     function Se(ee, Pe, Ne, qe, ye) {
+       const Ye = ee(Ne, qe, ye);
+       if (!le(Ye)) return null;
+       const {
+         rootId: te,
+         rot: se
+       } = Me.e[Ye].meta, Qe = [
+         [Ne, qe, ye]
+       ], Re = new Set([Qe[0].join()]);
+       let Le = Qe[0],
+         me = null;
+       for (let Me = 0; Me < Qe.length; Me++) {
+         const Ne = Qe[Me];
+         if (Xe(se, Ne, Le) < 0 && (Le = Ne), ue(Pe(Ne[0], Ne[1], Ne[2]))) {
+           const Pe = Ve(ee, Ne[0], Ne[1], Ne[2]);
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L97` → after: `L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L4935) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L97)

```diff
-       return FU
+       return null === ee || void 0 === ee ? null : null !== (Pe = Ge[ee]) && void 0 !== Pe ? Pe : null
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L100-L103` → after: `L4977-L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4977-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/363.js#L4977-L5006) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/363.js#L100-L103)

```diff
-     function HU() {
-       let UU = 0;
-       for (const jU of OU) UU = Math.max(UU, jU.stillId, jU.sourceId, jU.fallingId, ...jU.flowingIds);
-       return UU
+     function ie(ee) {
+       return ee === Me.n.DEFAULT || function(ee) {
+         return fe.has(ee) || Ie.has(ee)
+       }(ee)
+     }
+ 
+     function Oe(ee) {
+       return !ie(ee) && ee !== Me.n.SLEEPING
+     }
+   },
+   45251: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => ye,
+       h: () => Ye,
+       k: () => qe,
+       o: () => te
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L4)

```diff
-   45966: (UU, jU, eU) => {
+   45348: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L7` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L7-L12) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L7)

```diff
-       e: () => tU
+       e: () => Me,
+       i: () => se,
+       l: () => qe,
+       p: () => Ye,
+       r: () => te,
+       u: () => le
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L9-L19` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L14-L21) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L9-L19)

```diff
-     var nU = eU(43581),
-       FU = eU(43589),
-       OU = eU(43381),
-       pU = eU(43547),
-       KU = eU(43579),
-       TU = eU(43576),
-       wU = eU(43429),
-       qU = eU(43437),
-       uU = eU(43686),
-       AU = eU(43785),
-       lU = eU(43635);
+     const Me = 1.001,
+       qe = .501,
+       ye = .025,
+       Ye = .75,
+       te = .375,
+       le = 1 - (1 - Ye) / (1 - te);
+     const se = .08,
+       Qe = 4;
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L21-L30` → after: `L23-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L23-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L23-L166) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L21-L30)

```diff
-     function JU(UU, jU) {
-       let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const nU = jU.width,
-         FU = jU.height;
-       if (UU instanceof Float32Array) {
-         let jU = UU.byteLength / UU.BYTES_PER_ELEMENT;
-         const eU = new Uint8Array(jU);
-         for (; --jU >= 0;) {
-           let nU = UU[jU];
-           nU < 0 ? nU = 0 : nU > 1 && (nU = 1), eU[jU] = 255 * nU
+     function xe() {
+       const ee = qe,
+         Pe = ye,
+         Ne = ee - Pe / 2,
+         Me = (2 * ee - 2 * Pe) / (2 * Qe - 1),
+         Ye = [];
+       for (const qe of [-Ne, Ne])
+         for (const ye of [-Ne, Ne])
+           for (let Ne = 0; Ne < Qe; Ne++) {
+             const te = -ee + Pe + Me * (2 * Ne + .5);
+             Ye.push([Me, Pe, Pe, te, qe, ye]), Ye.push([Pe, Me, Pe, qe, te, ye]), Ye.push([Pe, Pe, Me, qe, ye, te])
+           }
+       for (const qe of [-Ne, Ne])
+         for (const ee of [-Ne, Ne])
+           for (const Me of [-Ne, Ne]) Ye.push([Pe, Pe, Pe, qe, ee, Me]);
+       return Ye
+ ... (128 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L32-L45` → after: `L168-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L168-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L168-L217) · [Before (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L32-L45)

```diff
-         UU = eU
-       }
-       const OU = document.createElement("canvas");
-       OU.width = nU, OU.height = FU;
-       const pU = OU.getContext("2d");
-       if (!pU) return null;
-       const KU = pU.createImageData(nU, FU);
-       if (KU.data.set(UU), pU.putImageData(KU, 0, 0), eU) {
-         const UU = document.createElement("canvas");
-         UU.width = nU, UU.height = FU;
-         const jU = UU.getContext("2d");
-         return jU ? (jU.translate(0, FU), jU.scale(1, -1), jU.drawImage(OU, 0, 0), UU.toDataURL("image/png")) : null
-       }
-       return OU.toDataURL("image/png")
+       };
+ 
+     function Ve(ee, Pe) {
+       return 1e3 * (null !== Pe && void 0 !== Pe ? Pe : 0) / ee.opMs
+     }
+ 
+     function Fe(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const Ne = Ve(de["Coolant Mixer"], xe) * Pe;
+       return ee <= 0 ? 0 : Math.ceil(ee / Ne - 1e-9)
+     }
+     const Se = "baf2Water",
+       Ze = "baf2WaterRequest"
+   },
+   45379: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L49-L54` → after: `L291-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L291-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L291-L304) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L49-L54)

```diff
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const nU = UU.getInternalTexture();
-       if (!nU) return null;
-       const FU = UU._readPixelsSync(jU, eU);
-       return FU ? JU(FU, UU.getSize(), nU.invertY) : null
+       const Pe = Me.e[ee];
+       if (void 0 === Pe || 0 === ee) return null;
+       const {
+         rootName: Ne,
+         rot: qe,
+         open: ye,
+         metaStr: Ye
+       } = Pe.meta;
+       return "door" !== Me.e[Ne].model || Ne.startsWith("_") || null === qe || null === ye ? null : {
+         root: Ne,
+         rot: qe,
+         open: ye,
+         hingeRight: (0, Ae.l)(Ye)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L56-L62` → after: `L306-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L306-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L306-L314) · [Before (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L56-L62)

```diff
-     async function aU(UU) {
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const nU = UU.getInternalTexture();
-       if (!nU) return null;
-       const FU = await UU.readPixels(jU, eU);
-       return FU ? JU(FU, UU.getSize(), nU.invertY) : null
+ 
+     function Ue(ee) {
+       let {
+         root: Pe,
+         rot: Ne,
+         open: qe,
+         hingeRight: ye
+       } = ee;
+       return ye ? (0, Me.h)((0, Ae.q)(Pe, Ne, qe)) : 1 !== Ne || qe ? (0, Me.h)(`${Pe}|meta|rot${Ne}|${qe?"open":"closed"}`) : (0, Me.h)(Pe)
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L64-L66` → after: `L316-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L316-L320) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L64-L66)

```diff
-     var zU = eU(44015),
-       fU = eU(43602);
-     let tU = (() => {
+     const we = [new class {
+       constructor() {
+         this.reshapeOffsets = Le
+       }
+       handles(ee) {
```

#### 9. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L68-L352` → after: `L322-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L322-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L322-L420) · [Before (L68-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L68-L352)

```diff
-         let jU, eU, JU, tU, HU, DU, RU, LU, SU, cU, NU, XU, oU, EU = KU.c,
-           BU = [],
-           ZU = [],
-           rU = [],
-           YU = [],
-           IU = [],
-           GU = [],
-           hU = [],
-           VU = [],
-           yU = [],
-           iU = [],
-           gU = [],
-           QU = [],
-           CU = [],
-           mU = [],
-           kU = [],
- ... (269 more removed lines; see GitHub link above)
+         return "Stairs" === (null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.model)
+       }
+       affects(ee) {
+         return this.handles(ee)
+       }
+       shape(ee, Pe, Ne, qe, ye) {
+         const Ye = this.stairsOf(ye),
+           te = this.cornerAt(ee, Pe, Ne, qe, Ye),
+           se = Ye.half === le.d.top ? "top" : "bot";
+         return (0, Me.h)(`${Me.e[ye].meta.rootName}|meta|rot${Ye.rot}|${se}${null===te?"":`|${te}`}`)
+       }
+       stairsOf(ee) {
+         const {
+           rot: Pe,
+           halfblockPlacement: Ne
+         } = Me.e[ee].meta;
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L354-L536` → after: `L422-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L422-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L422-L522) · [Before (L354-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L354-L536)

```diff
-         }, (() => {
-           const OU = "function" === typeof Symbol && Symbol.metadata ? Object.create(EU[Symbol.metadata] ?? null) : void 0;
-           jU = [(0, FU.L)()], eU = [(0, FU.L)()], JU = [(0, FU.L)()], tU = [(0, FU.L)()], HU = [(0, FU.L)()], DU = [(0, FU.L)()], RU = [(0, FU.L)()], LU = [(0, FU.L)()], SU = [(0, FU.L)()], cU = [(0, FU.L)()], NU = [(0, FU.L)()], XU = [(0, FU.L)()], oU = [(0, FU.L)()], (0, nU.i)( … [truncated]
-             kind: "getter",
-             name: "isBlocking",
-             static: !1,
-             private: !1,
-             access: {
-               has: UU => "isBlocking" in UU,
-               get: UU => UU.isBlocking
-             },
-             metadata: OU
-           }, null, BU), (0, nU.i)(null, null, jU, {
-             kind: "field",
-             name: "url",
-             static: !1,
- ... (167 more removed lines; see GitHub link above)
+           return (0, Me.h)((0, me.ab)(ye, !1))
+         }(ee, Pe, Ne, qe, le) : (0, Me.h)((0, me.O)(te, le, function(ee, Pe, Ne, qe, ye) {
+           const [Ye, te] = me.f[ye - 1], le = (ye, Ye) => function(ee, Pe, Ne) {
+             var qe;
+             const ye = null === (qe = Me.e[ee]) || void 0 === qe ? void 0 : qe.meta;
+             if (!ye) return !1;
+             const Ye = ye.rootName,
+               te = de.has(Ye) || Ze(ee);
+             if (!te && !Ve.has(Ye) && Ye !== ue) return !1;
+             const [le, se] = me.f[ye.rot - 1];
+             if (te && le === -Pe && se === -Ne) return !0;
+             if (Ve.has(Ye)) return le === Pe && se === Ne;
+             const Qe = Me.e[ee].name;
+             return (Ye === ue ? (0, me.Y)(Qe, le, se) : Ye === He ? [(0, me.P)(Qe, le, se)] : []).some((ee => {
+               let [Me, qe] = ee;
+               return Me === -Pe && qe === -Ne
+ ... (85 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L538-L539` → after: `L524-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L524-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/364.js#L524-L717) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/364.js#L538-L539)

```diff
-     function DU() {
-       HU || (HU = !0, (0, TU.d)("BABYLON.Texture", tU), fU.b._TextureParser = tU.Parse)
+     function Ee(ee, Pe, Ne, Me, qe) {
+       let ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       for (const te of we)
+         if (te.handles(qe)) return te.shape(ee, Pe, Ne, Me, qe, ye, Ye);
+       return qe
+     }
+ 
+     function Te(ee) {
+       for (const Me of we) {
+         var Pe, Ne;
+         if (Me.handles(ee)) return null !== (Pe = null === (Ne = Me.placedBy) || void 0 === Ne ? void 0 : Ne.call(Me, ee)) && void 0 !== Pe ? Pe : null
+       }
+       return null
+     }
+   },
+ ... (178 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L11` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/365.js#L4-L12) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/365.js#L4-L11)

```diff
-   46676: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       RESET_AFTER_PICK_MS: () => DU,
-       chromiumMajorOf: () => zU,
-       pageGpuClass: () => fU,
-       resetStaleWebGpuOff: () => HU,
-       scheduleWebGpuOffReset: () => LU,
-       webGpuOffResetSkip: () => aU
+   45225: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => He,
+       d: () => Le,
+       h: () => xe,
+       j: () => te,
+       m: () => de,
+       n: () => le,
+       p: () => Re
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L13-L25` → after: `L14-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/365.js#L14-L47) · [Before (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/365.js#L13-L25)

```diff
-     var nU = eU(460),
-       FU = eU(2323),
-       OU = eU(974),
-       pU = eU(113),
-       KU = eU(858),
-       TU = eU(837),
-       wU = eU(839),
-       qU = eU(32),
-       uU = eU(823),
-       AU = eU(1070),
-       lU = eU(1061),
-       JU = eU(41807);
-     const WU = 134;
+     var Me = Ne(9840),
+       qe = Ne(9736);
+     const ye = Me.r.map((ee => {
+         const Pe = (0, Me.l)(ee.source, ee.reach).map((ee => qe.e[ee].id)),
+           Ne = "water" === ee.family;
+         return Object.freeze({
+           name: ee.kind,
+           family: ee.family,
+           reach: ee.reach,
+           stepTicks: Ne ? 5 : 10,
+           slopeDistance: Ne ? 4 : 2,
+           sourceId: qe.e[ee.source].id,
+           fallingId: qe.e[(0, Me.h)(ee.source)].id,
+           flowingIds: Object.freeze(Pe),
+           makesSources: "placedWater" === ee.kind,
+           stillId: qe.e[ee.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L28-L53` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/365.js#L50) · [Before (L28-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/365.js#L28-L53)

```diff
-       if (UU.override()) return "override";
-       if (UU.heldBack()) return "webgl_holdback";
-       const jU = UU.os();
-       if ("ios" === jU) return "ios";
-       if ("windows" === jU) {
-         const jU = UU.chromiumMajor();
-         if (null !== jU && jU <= WU) return "win_old_chromium"
-       }
-       if (!0 === UU.stored(uU.T)) return "intel_gen9";
-       const eU = UU.stored(uU.V);
-       if (!0 === eU || UU.oldIntelSeen()) return "old_intel";
-       const nU = UU.stored(uU.R);
-       if ("string" === typeof nU || !0 === nU) return "gpu_class_verdict";
-       if (!0 === UU.stored(uU.X)) return "webgl_family";
-       const FU = UU.gpuClass();
-       if (null === FU) return "unknown";
- ... (10 more removed lines; see GitHub link above)
+       return ye.find((Pe => Pe.name === ee))
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L57-L65` → after: `L78-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L78-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/365.js#L78-L94) · [Before (L57-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/365.js#L57-L65)

```diff
-       const eU = null === jU || void 0 === jU ? void 0 : jU.find((UU => {
-         let {
-           brand: jU
-         } = UU;
-         return "Chromium" === jU
-       }));
-       if (void 0 !== eU) {
-         const UU = Number.parseInt(eU.version, 10);
-         return Number.isFinite(UU) ? UU : null
+       return Pe && "water" === ee ? me : 0
+     }
+     const ue = 64,
+       He = 15,
+       Xe = 128;
+ 
+     function de() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ve() + 1,
+         Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.g,
+         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.e;
+       const qe = new Uint8Array(ee);
+       for (const Me of ye) {
+         const ye = ("water" === Me.family ? 1 : 2) << 4,
+           le = Pe && "water" === Me.family ? Xe : 0,
+           se = ye | le | he(Me.family, Pe);
+         for (const Pe of [Me.stillId, Me.sourceId]) Pe < ee && (qe[Pe] = se);
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L67-L69` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/365.js#L96-L97) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/365.js#L67-L69)

```diff
-       if (/\b(Firefox|FxiOS|Edge)\//.test(UU)) return null;
-       const nU = /\bChrome\/(\d+)/.exec(UU);
-       return null === nU ? null : Number.parseInt(nU[1], 10)
+       var te;
+       return qe
```

#### 6. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L73-L138` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/365.js#L101-L103) · [Before (L73-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/365.js#L73-L138)

```diff
-       var UU;
-       const jU = (0, TU.h)();
-       return "windows" === (0, pU.getOperatingSystem)() ? null === jU ? null : (0, OU.p)(jU) : (0, OU.o)(null !== (UU = null === jU || void 0 === jU ? void 0 : jU.vendor) && void 0 !== UU ? UU : "")
-     }
-     const tU = 2592e6;
- 
-     function HU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, JU._)(),
-           heldBack: () => AU.e,
-           os: pU.getOperatingSystem,
-           chromiumMajor: () => {
-             var UU;
-             const jU = null === (UU = navigator.userAgentData) || void 0 === UU ? void 0 : UU.brands;
-             return zU(navigator.userAgent, jU)
-           },
- ... (50 more removed lines; see GitHub link above)
+       let ee = 0;
+       for (const Pe of ye) ee = Math.max(ee, Pe.stillId, Pe.sourceId, Pe.fallingId, ...Pe.flowingIds);
+       return ee
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   55741: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       default: () => nn
+   45456: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Fe,
+       g: () => de
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L72` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L9-L19) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L8-L72)

```diff
-     var nU = eU(55746),
-       FU = eU(55796),
-       OU = eU(55800),
-       pU = eU(70),
-       KU = eU(91),
-       TU = eU(55814),
-       wU = eU(55821),
-       qU = eU(7931),
-       uU = eU(55825),
-       AU = eU(2648),
-       lU = eU(55833),
-       JU = eU(55847),
-       WU = eU.n(JU),
-       aU = eU(55806),
-       zU = eU(55812),
-       fU = eU(1985),
- ... (49 more removed lines; see GitHub link above)
+     var Me = Ne(43148),
+       qe = Ne(43155),
+       ye = Ne(42938),
+       Ye = Ne(43110),
+       te = Ne(43141),
+       le = Ne(43137),
+       se = Ne(43e3),
+       Qe = Ne(43007),
+       xe = Ne(43251),
+       Re = Ne(43347),
+       Le = Ne(43214);
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L75-L116` → after: `L22-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L22-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L22-L45) · [Before (L75-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L75-L116)

```diff
-       const eU = [],
-         nU = [];
-       for (const [, pU] of UU) {
-         const UU = jU - pU.lastMoved < gU;
-         if (eU.push({
-             pos: pU.head,
-             decoration: oU.c.widget({
-               widget: new kU(pU.colour, pU.playerName, UU),
-               side: 1
-             })
-           }), pU.anchor !== pU.head) {
-           const UU = Math.min(pU.anchor, pU.head),
-             jU = Math.max(pU.anchor, pU.head);
-           nU.push({
-             from: UU,
-             to: jU,
- ... (26 more removed lines; see GitHub link above)
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Me = Pe.width,
+         qe = Pe.height;
+       if (ee instanceof Float32Array) {
+         let Pe = ee.byteLength / ee.BYTES_PER_ELEMENT;
+         const Ne = new Uint8Array(Pe);
+         for (; --Pe >= 0;) {
+           let Me = ee[Pe];
+           Me < 0 ? Me = 0 : Me > 1 && (Me = 1), Ne[Pe] = 255 * Me
+         }
+         ee = Ne
+       }
+       const ye = document.createElement("canvas");
+       ye.width = Me, ye.height = qe;
+       const Ye = ye.getContext("2d");
+       if (!Ye) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L176-L349` → after: `L49-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L49-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L49-L66) · [Before (L176-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L176-L349)

```diff
-       return UU.field(PU)
-     }
-     const jj = XU.A.define(),
-       ej = ["CodeLineFlash", "CodeLineFlashAgain"].map((UU => oU.c.line({
-         class: "CodeLineFlash",
-         attributes: {
-           style: `animation: ${UU} 1500ms ease-out`
-         }
-       }))),
-       nj = [XU.B.define({
-         create: () => oU.c.none,
-         update(UU, jU) {
-           let eU = UU.map(jU.changes);
-           for (const nU of jU.effects)
-             if (nU.is(jj)) {
-               const UU = ej[eU.iter().value === ej[0] ? 1 : 0];
- ... (158 more removed lines; see GitHub link above)
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Me = ee.getInternalTexture();
+       if (!Me) return null;
+       const qe = ee._readPixelsSync(Pe, Ne);
+       return qe ? me(qe, ee.getSize(), Me.invertY) : null
+     }
+     async function ue(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Me = ee.getInternalTexture();
+       if (!Me) return null;
+       const qe = await ee.readPixels(Pe, Ne);
+       return qe ? me(qe, ee.getSize(), Me.invertY) : null
+     }
+     var He = Ne(43561),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L351-L514` → after: `L68-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L68-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L68-L97) · [Before (L351-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L351-L514)

```diff
-         const eU = null !== (nU = UU.getChild("FunctionDeclaration")) && void 0 !== nU ? nU : UU.getChild("VariableDeclaration");
-         return eU ? qj(eU, jU) : []
-       }
-       if ("FunctionDeclaration" === UU.name || "VariableDeclaration" === UU.name) return UU.getChildren("VariableDefinition");
-       const FU = "ExpressionStatement" === UU.name ? null === (eU = UU.getChild("AssignmentExpression")) || void 0 === eU ? void 0 : eU.firstChild : null;
-       return "VariableName" === (null === FU || void 0 === FU ? void 0 : FU.name) ? [FU] : "MemberExpression" === (null === FU || void 0 === FU ? void 0 : FU.name) && "globalThis." === jU(FU.from, FU.from + 11) && FU.lastChild ? [FU.lastChild] : []
-     }
-     var uj = eU(42588);
-     const Aj = 3e3;
- 
-     function lj(UU) {
-       return UU >= 10 ? 5 * Math.round(UU / 5) : Math.max(1, Math.round(UU))
-     }
- 
-     function Jj(UU) {
-       return UU < 10 ? Math.round(10 * UU) / 10 : UU < 1e3 ? Math.round(UU) : 100 * Math.round(UU / 100)
- ... (148 more removed lines; see GitHub link above)
+         let Pe, Ne, me, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De = te.d,
+           Je = [],
+           ve = [],
+           pe = [],
+           Ae = [],
+           ne = [],
+           Ue = [],
+           we = [],
+           Ee = [],
+           Te = [],
+           oe = [],
+           ge = [],
+           Ge = [],
+           re = [],
+           Be = [],
+           Ce = [],
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L516-L717` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L99-L100) · [Before (L516-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L516-L717)

```diff
-         }))
-       }(FU, nU())
-     }
- 
-     function Zj(UU) {
-       return oU.k.fromClass(class {
-         constructor(jU) {
-           this.view = jU, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Ej(jU.state.field(oj)), this.unsubscribe = UU.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), cj)
-         }
-         refresh() {
-           let jU = Bj(UU);
-           const eU = this.view.state.field(oj);
- ... (186 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
```

#### 7. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L719-L849` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L102-L103) · [Before (L719-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L719-L849)

```diff
-         }
-       }, {
-         dark: !1
-       }),
-       Mj = VU.d.define([{
-         tag: Vj.h.keyword,
-         color: "#a626a4"
-       }, {
-         tag: [Vj.h.name, Vj.h.deleted, Vj.h.character, Vj.h.propertyName, Vj.h.macroName],
-         color: yj
-       }, {
-         tag: [Vj.h.function(Vj.h.variableName), Vj.h.labelName],
-         color: "#4078f2"
-       }, {
-         tag: [Vj.h.color, Vj.h.constant(Vj.h.name), Vj.h.standard(Vj.h.name)],
-         color: Qj
- ... (115 more removed lines; see GitHub link above)
+           get mimeType() {
+             return this._mimeType
```

#### 8. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L851-L909` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L105-L106) · [Before (L851-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L851-L909)

```diff
-         }
-       }(eU, UU, jU)))]
-     }
-     var ne = eU(42677);
-     const Fe = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
-       Oe = {
-         n: "\n",
-         t: "\t",
-         r: "\r"
-       };
- 
-     function pe(UU, jU) {
-       const eU = UU[jU];
-       let nU = "",
-         FU = !1,
-         OU = jU + 1;
- ... (43 more removed lines; see GitHub link above)
+           set isBlocking(ee) {
+             this._isBlocking = ee
```

#### 9. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L911-L1095` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L108-L109) · [Before (L911-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L911-L1095)

```diff
-           const eU = Fe.lastIndex,
-             nU = UU[eU],
-             KU = "'" === nU || '"' === nU || "`" === nU ? pe(UU, eU).text : "";
-           jU.push({
-             pos: OU,
-             line: FU,
-             literal: "" === KU ? null : KU
-           }), OU = eU
-         }
-       }
-       return {
-         code: UU,
-         logCalls: jU,
-         closingBrace: eU
-       }
-     }
- ... (169 more removed lines; see GitHub link above)
+           get isBlocking() {
+             return this._isBlocking
```

#### 10. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1097-L1190` → after: `L111-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L111-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L111-L141) · [Before (L1097-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1097-L1190)

```diff
-         }(jU.ran, jU.changes, nU.line);
-         return FU ? [{
-           ...nU,
-           path: UU,
-           lineNow: eU.lineAt(FU.pos).number,
-           stale: FU.stale || jU.lostEdits
-         }] : []
-       }))
-     }
- 
-     function Ne(UU) {
-       return JSON.stringify(UU.map((UU => {
-         let {
-           line: jU,
-           kind: eU,
-           anchor: nU,
- ... (78 more removed lines; see GitHub link above)
+           get invertY() {
+             return this._invertY
+           }
+           constructor(Pe, Ne, qe, Ye) {
+             let te, le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.TRILINEAR_SAMPLINGMODE,
+               se = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               xe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               Re = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               Le = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               me = arguments.length > 9 ? arguments[9] : void 0,
+               he = arguments.length > 10 ? arguments[10] : void 0,
+               ue = arguments.length > 11 ? arguments[11] : void 0,
+               Xe = arguments.length > 12 ? arguments[12] : void 0,
+               de = arguments.length > 13 ? arguments[13] : void 0;
+             super(Ne), this.url = ((0, Me.l)(this, Je), (0, Me.l)(this, ve, null)), this.uOffset = ((0, Me.l)(this, pe), (0, Me.l)(this, Ae, 0)), this.vOffset = ((0, Me.l)(this, ne), (0, Me.l)(this, Ue, 0)), this.uScale = ((0, Me.l)(this, we), (0, Me.l)(this, Ee, 1)), this.vScale … [truncated]
+             let Ve = !1,
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1192-L1258` → after: `L143-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L143-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L143-L159) · [Before (L1192-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1192-L1258)

```diff
-             return {
-               ...uU,
-               placed: ce(UU, uU, nU.doc)
-             }
-           },
-           update(jU, eU) {
-             let nU = jU;
-             eU.docChanged && (nU = {
-               ...nU,
-               changes: nU.changes.compose(eU.changes)
-             });
-             for (const UU of eU.effects)
-               if (UU.is(Le)) {
-                 const {
-                   runKey: jU,
-                   notes: FU
- ... (51 more removed lines; see GitHub link above)
+             if (!this.url && !Fe) return this._delayedOnLoad = Ke, void(this._delayedOnError = ze);
+             if (this._texture = Fe ?? this._getFromCache(this.url, te, le, this._invertY, Ve, this.isCube), this._texture)
+               if (this._texture.isReady) Qe.d.SetImmediate((() => Ke()));
+               else {
+                 const ee = this._texture.onLoadedObservable.add(Ke);
+                 this._texture.onErrorObservable.add((Pe => {
+                   ze(Pe.message, Pe.exception), this._texture?.onLoadedObservable.remove(ee)
+                 }))
+               }
+             else if (Ze && Ze.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = Ke, this._delayedOnError = ze;
+             else {
+               try {
+                 this._texture = je.createTexture(this.url, te, this._invertY, Ze, le, Ke, ze, this._buffer, void 0, this._format, this._forcedExtension, he, ue, Xe, Ve)
+               } catch (We) {
+                 throw ze("error loading", We), We
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1261-L1344` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L162-L170) · [Before (L1261-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1261-L1344)

```diff
-         }, pU.set(UU, jU)), jU
-       }
-       const TU = oU.k.fromClass(class {
-         constructor(UU) {
-           this.view = UU, this.ZF = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = UU => {
-             const jU = this.view.state.field(OU).openLine;
-             this.view.dispatch({
-               effects: Se.of(jU === UU ? null : UU)
-             })
-           }, this.ZF = this.chips(), this.unsubscribe = eU.subscribe((() => {
-             this.schedule()
-           }))
-         }
-         update(jU) {
-           const eU = jU.state.field(OU);
-           (jU.docChanged || jU.viewportChanged || jU.startState.field(OU) !== eU) && (this.ZF = this.chips()), jU.docChanged && this.schedule(), FU.set(UU, eU)
- ... (68 more removed lines; see GitHub link above)
+           updateURL(ee) {
+             let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               Ne = arguments.length > 2 ? arguments[2] : void 0,
+               Me = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.W4().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Pe, this._forcedExtension = Me, this.delayLoadState = 4;
+             const qe = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               qe ? qe() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ne && Ne()
+             }, this.delayLoad()
```

#### 13. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1346-L1426` → after: `L172-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L172-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L172-L177) · [Before (L1346-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1346-L1426)

```diff
-         }
-       })]
-     }
-     var Be = eU(42655);
- 
-     function Ze(UU, jU, eU) {
-       const nU = eU || "\n",
-         FU = UU.getSourceFile(jU);
-       (null === FU || void 0 === FU ? void 0 : FU.text) !== nU && (FU && UU.deleteFile(jU), UU.createFile(jU, nU))
-     }
-     const re = new WeakMap;
- 
-     function Ye(UU, jU) {
-       let eU;
-       const nU = new Map;
-       return FU => {
- ... (65 more removed lines; see GitHub link above)
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const ee = this.W4();
+             if (!ee) return;
+             let Pe = this.url;
+             !Pe && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Pe = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Pe, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1428-L1436` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L179-L180) · [Before (L1428-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1428-L1436)

```diff
-         })), eU
-       }
-     };
-     class Ge {
-       constructor() {
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
-           for (const nU of UU) {
-             var jU, eU;
-             if (nU.isIntersecting) null === (jU = this.observer) || void 0 === jU || jU.unobserve(nU.target), null === (eU = this.callbacks.get(nU.target)) || void 0 === eU || eU()
+           _prepareRowForTextureGeneration(ee, Pe, Ne, Me) {
+             ee *= this._cachedUScale, Pe *= this._cachedVScale, ee -= this.uRotationCenter * this._cachedUScale, Pe -= this.vRotationCenter * this._cachedVScale, Ne -= this.wRotationCenter, Ye.q.TransformCoordinatesFromFloatsToRef(ee, Pe, Ne, this._rowGenerationMatrix, Me), Me.x  … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1438-L1528` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L182-L189) · [Before (L1438-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1438-L1528)

```diff
-         })), this.whenVisible = (UU, jU) => {
-           this.observer ? (this.callbacks.set(UU, jU), this.observer.observe(UU)) : jU()
-         }
-       }
-       disconnect() {
-         var UU;
-         null === (UU = this.observer) || void 0 === UU || UU.disconnect()
-       }
-     }
-     var he = eU(1435);
-     const Ve = new Set(["(", "{", "[", "<"]),
-       ye = new Set([")", "}", "]", ">"]),
-       ie = {
-         text: "var(--codeTooltipText, white)",
-         parameterName: "var(--codeTooltipParameterName, orange)",
-         parameter: "var(--codeTooltipParameter, cyan)",
- ... (75 more removed lines; see GitHub link above)
+           getTextureMatrix() {
+             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ee === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
+             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ee, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
+             const Pe = this.W4();
+             if (!Pe) return this._cachedTextureMatrix;
+             const Ne = this._cachedIdentity3x2;
+             return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Ne !== this._cachedIdentity3x2 && Pe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedTextureMatrix
```

#### 16. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1530-L1609` → after: `L191-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L191-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L191-L196) · [Before (L1530-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1530-L1609)

```diff
-         }
-       }
-     }
- 
-     function Pe(UU, jU, eU) {
-       return nU => {
-         var FU;
-         if (!jU) return [];
-         const OU = null === (FU = nU.selection.pA[0]) || void 0 === FU ? void 0 : FU.head;
-         if (void 0 === OU) return [];
-         const pU = UU.languageService.getSignatureHelpItems(eU, OU, {});
-         if (!pU || !pU.items.length) return [];
-         const KU = pU.applicableSpan.start - pU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
-           TU = pU.applicableSpan.start,
-           wU = nU.doc.lineAt(OU),
-           qU = wU.from,
- ... (64 more removed lines; see GitHub link above)
+           getReflectionTextureMatrix() {
+             const Pe = this.W4();
+             if (!Pe) return this._cachedReflectionTextureMatrix;
+             if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
+               if (this.coordinatesMode !== ee.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
+               if (this._cachedReflectionProjectionMatrixId === Pe.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
```

#### 17. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1611-L1726` → after: `L198-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L198-L208) · [Before (L1611-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1611-L1726)

```diff
-           })
-         }
-         return [{
-           pos: pU,
-           end: KU,
-           above: !0,
-           create: ve(TU)
-         }]
-       }
-     }
-     const Un = {
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
- ... (100 more removed lines; see GitHub link above)
+             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ye.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ye.c.Zero());
+             const Ne = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
+               case ee.PLANAR_MODE:
+                 Ye.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
+                 break;
+               case ee.PROJECTION_MODE: {
+                 Ye.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+                 const ee = Pe.getProjectionMatrix();
+                 this._cachedReflectionProjectionMatrixId = ee.updateFlag, ee.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+                 break
```

#### 18. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1729-L1778` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L213) · [Before (L1729-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1729-L1778)

```diff
-           } else OU.set(se, eU || "\n"), pU.push(se);
-           OU.set("/globals.d.ts", UU ? wU.e : TU.b), OU.set("/lib.d.ts", uU.e), pU.push("/globals.d.ts", "/lib.d.ts");
-           const KU = lU.d(OU),
-             AU = lU.g(KU, pU, WU(), FU);
-           uj({
-             Zu: AU,
-             fsMap: OU
-           })
-         }()
-       }), []), (0, pU.useEffect)((() => {
-         var UU, nU;
-         if (!qj || !jU) return;
-         const {
-           Zu: FU,
-           fsMap: OU
-         } = qj;
- ... (34 more removed lines; see GitHub link above)
+             return Ne && Pe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedReflectionTextureMatrix
```

#### 19. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1780-L1815` → after: `L215-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L215-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L215-L230) · [Before (L1780-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1780-L1815)

```diff
-         }), !0
-       })), () => {
-         aj.current = null, Hj.current = null, Fj(null)
-       })), [Fj, Uj]);
-       const Yj = jU ? Uj ? null : null !== PU && void 0 !== PU ? PU : HU.f : vj.e,
-         Ij = Oj(aj, Yj);
-       Tj(aj, JU), (0, LU.f)("FormatCode", (() => {
-         if (!qj || !aj.current || Uj) return;
-         const {
-           Zu: UU,
-           fsMap: eU
-         } = qj, nU = UU.getSourceFile(rj).getFullText();
-         let FU = 0;
-         if (jU && vU)
-           for (const [jU, KU] of Object.entries(vU)) jU !== (null !== PU && void 0 !== PU ? PU : HU.f) && (FU += KU.length);
-         const OU = function(UU, jU, eU, nU, FU) {
- ... (20 more removed lines; see GitHub link above)
+           clone() {
+             const Pe = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return Xe.e.Clone((() => new ee(this._texture ? this._texture.url : null, this.W4(), Pe)), this)
```

#### 20. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1817-L1856` → after: `L232-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L232-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L232-L254) · [Before (L1817-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1817-L1856)

```diff
-         }), Ze(UU, rj, pU), KU(pU))
-       }));
-       const Gj = (0, pU.useMemo)((() => {
-         if (!qj) return [];
-         const {
-           Zu: UU,
-           fsMap: eU
-         } = qj;
-         ! function(UU, jU, eU, nU) {
-           if (UU.getSourceFile(eU)) return;
-           const FU = nU || "\n";
-           jU.set(eU, FU), UU.createFile(eU, FU)
-         }(UU, eU, rj, (Uj ? cj.current : Sj.current) || "\n");
-         const pU = jU && Me(Uj ? null !== jj && void 0 !== jj ? jj : "index.ts" : PU),
-           KU = [(0, FU.e)({
-             jsx: !1,
- ... (24 more removed lines; see GitHub link above)
+           serialize() {
+             const Pe = this.name;
+             ee.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const Ne = super.serialize(ee._SerializeInternalTextureUniqueId);
+             if (!Ne) return null;
+             if (ee.SerializeBuffers || ee.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Ne.base64String = this._buffer, Ne.name = Ne.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const ee = this.mimeType || "image/png";
+               Ne.base64String = `data:${ee};base64,${(0,Le.g)(this._buffer)}`
+             } else(ee.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Ne.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? he(this) : ue(this));
+             return Ne.invertY = this._invertY, Ne.samplingMode = this.samplingMode, Ne._creationFlags = this._creationFlags, Ne._useSRGBBuffer = this._useSRGBBuffer, ee._SerializeInternalTextureUniqueId && (Ne.internalTextureUniqueId = this._texture?.uniqueId), Ne.internalTexture … [truncated]
+           }
+           getClassName() {
+             return "Texture"
+           }
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1858-L1867` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L256-L266) · [Before (L1858-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1858-L1867)

```diff
-           }), ...dU, ...nj, OU.d.lineWrapping, OU.k.define({
-             create: Pe(UU, kU, rj),
-             update(jU, eU) {
-               const nU = eU.effects.some((UU => UU.is(jn)));
-               return eU.docChanged || eU.selection || nU ? (Ze(UU, rj, eU.state.doc.toString()), Pe(UU, kU, rj)(eU.state)) : jU
-             },
-             provide: UU => OU.w.computeN([UU], (jU => jU.field(UU)))
-           }), (0, OU.s)(de(UU, rj)), (0, zU.f)(xe(jU, UU, rj)), OU.l.fromClass(class {
-             constructor(UU) {
-               this.view = UU, this.searchPanel = null
+             if (Pe.isCube && !Pe.isRenderTarget) return ee._CubeTextureParser(Pe, Ne, Me);
+             const qe = void 0 !== Pe.internalTextureUniqueId;
+             if (!Pe.name && !Pe.isRenderTarget && !qe) return null;
+             let ye;
+             if (qe) {
+               const ee = Ne.IH().getLoadedTexturesCache();
+               for (const Ne of ee)
+                 if (Ne.uniqueId === Pe.internalTextureUniqueId) {
+                   ye = Ne;
+                   break
+                 }
```

#### 22. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1869-L1875` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L268-L271) · [Before (L1869-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1869-L1875)

```diff
-             update(UU) {
-               const jU = UU.view.dom.querySelector(".cm-search");
-               if (jU !== this.searchPanel) {
-                 if (this.searchPanel = jU, !this.searchPanel) return;
-                 this.searchPanel.addEventListener("keydown", (UU => {
-                   "Escape" === UU.key && (0, aU.d)(this.view), UU.stopPropagation()
-                 }))
+             const Ye = ee => {
+               if (ee && ee._texture && (ee._texture._cachedWrapU = null, ee._texture._cachedWrapV = null, ee._texture._cachedWrapR = null), Pe.samplingMode) {
+                 const Ne = Pe.samplingMode;
+                 ee && ee.samplingMode !== Ne && ee.updateSamplingMode(Ne)
```

#### 23. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1877-L1987` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L273-L277) · [Before (L1877-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1877-L1987)

```diff
-             }
-           })];
-         var TU;
-         jU && !Uj && Ej && KU.push((TU = {
-           source: YU.e,
-           now: Date.now,
-           translate: fj,
-           plainWords: tj
-         }, [oj.init((() => Bj(TU))), Zj(TU), hj(TU)])), pj && !Uj && KU.push(ee(jU ? null !== PU && void 0 !== PU ? PU : HU.f : vj.e, Kj)), wj && !Uj && KU.push(Ee(jU ? null !== PU && void 0 !== PU ? PU : HU.f : vj.e, {
-           errors: Nj,
-           logs: Xj
-         }, wj));
-         const wU = zj.current;
-         if (wU && !Uj) {
-           KU.push(... function(UU, jU, eU, nU, FU) {
-             let OU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
- ... (95 more removed lines; see GitHub link above)
+               if (ee && Pe.animations)
+                 for (let Ne = 0; Ne < Pe.animations.length; Ne++) {
+                   const Me = Pe.animations[Ne],
+                     qe = (0, le.d)("BABYLON.Animation");
+                   qe && ee.animations.push(qe.Parse(Me))
```

#### 24. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L1989-L2053` → after: `L279-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L279-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L279-L293) · [Before (L1989-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L1989-L2053)

```diff
-                 sendCursor() {
-                   const UU = Date.now();
-                   if (UU - this.lastCursorSent < GU) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
-                     this.cursorTimeout = null, this.sendCursor()
-                   }), GU)));
-                   this.lastCursorSent = UU;
-                   const jU = this.view.state.selection.main;
-                   EU.gameBridge.send("sendCodeCollab", {
-                     Zn: DU.e.Cursor,
-                     rn: pU,
-                     Cn: jU.anchor,
-                     mn: jU.head
-                   })
-                 }
-                 destroy() {
-                   this.destroyed = !0, ZU.m.unsubscribe(this.subToken), ZU.m.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
- ... (49 more removed lines; see GitHub link above)
+               ee && ee._texture && (qe && !ye && ee._texture._setUniqueId(Pe.internalTextureUniqueId), ee._texture.label = Pe.internalTextureLabel)
+             };
+             return Xe.e.Parse((() => {
+               let qe = !0;
+               if (Pe.noMipmap && (qe = !1), Pe.mirrorPlane) {
+                 const Me = ee._CreateMirror(Pe.name, Pe.renderTargetSize, Ne, qe);
+                 return Me._waitingRenderList = Pe.renderList, Me.mirrorPlane = Re.c.FromArray(Pe.mirrorPlane), Ye(Me), Me
+               }
+               if (Pe.isRenderTarget && !Pe.base64String) {
+                 let Me = null;
+                 if (Pe.isCube) {
+                   if (Ne.reflectionProbes)
+                     for (let ee = 0; ee < Ne.reflectionProbes.length; ee++) {
+                       const Me = Ne.reflectionProbes[ee];
+                       if (Me.name === Pe.name) return Me.cubeTexture
```

#### 25. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2055-L2062` → after: `L295-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L295-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L295-L332) · [Before (L2055-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L2055-L2062)

```diff
-                   })),
-                   FU = setInterval((() => {
-                     UU.dom.isConnected ? UU.dispatch({
-                       effects: mU.of(Date.now())
-                     }) : clearInterval(FU)
-                   }), gU);
-                 return () => {
-                   ZU.m.unsubscribe(nU), clearInterval(FU)
+                 } else Me = ee._CreateRenderTargetTexture(Pe.name, Pe.renderTargetSize, Ne, qe, Pe._creationFlags ?? 0), Me._waitingRenderList = Pe.renderList;
+                 return Ye(Me), Me
+               }
+               if (Pe.isVideo) {
+                 const ye = ee._CreateVideoTexture(Me + (Pe.url || Pe.name), Me + (Pe.src || Pe.url), Ne, qe, Pe.invertY, Pe.samplingMode, Pe.settings || {});
+                 return Ye(ye), ye
+               } {
+                 let te;
+                 if ("string" === typeof Pe.base64String && Pe.base64String && !ye) {
+                   const Me = {
+                       buffer: Pe.base64String,
+                       noMipmap: !qe,
+                       invertY: Pe.invertY,
+                       samplingMode: Pe.samplingMode,
+                       useSRGBBuffer: Pe._useSRGBBuffer ?? !1,
+                       creationFlags: Pe._creationFlags ?? 0,
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L2065-L2088` → after: `L336-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L336-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/366.js#L336-L539) · [Before (L2065-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/366.js#L2065-L2088)

```diff
-             }
-           }(wU.docKey, wU.existingCursors);
-           KU.push(...UU.extensions), Rj.current = UU.connect
-         } else Rj.current = null;
-         return KU
-       }), [jU, qj, kU, Aj, lj, rj, PU, Uj, jj, AU, pj, Kj, Nj, Xj, Ej, wj]);
-       if (!qj || !MU && !Uj) return (0, he.jsx)("div", {
-         className: "CodeEditorContent",
-         children: (0, he.jsx)(fU.e, {})
-       });
-       const Vj = Uj ? `plugin-${Uj}-${null!==jj&&void 0!==jj?jj:"index.ts"}` : MU ? `collab-${MU.clientID}` : `local-${jU}`;
-       return (0, he.jsx)(OU.o, {
-         value: Uj ? null !== ej && void 0 !== ej ? ej : "" : eU,
-         onChange: KU,
-         extensions: Gj,
-         className: "CodeEditorContent",
- ... (8 more removed lines; see GitHub link above)
+             }), Pe, Ne)
+           }
+           static CreateFromBase64String(Pe, Ne, Me, qe, ye) {
+             let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.TRILINEAR_SAMPLINGMODE;
+             return new ee("data:" + Ne, Me, qe, ye, Ye, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Pe, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
+           }
+           static LoadFromDataString(Pe, Ne, Me) {
+             let qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               ye = arguments.length > 4 ? arguments[4] : void 0,
+               Ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+               te = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ee.TRILINEAR_SAMPLINGMODE,
+               le = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               se = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+               Qe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+               xe = arguments.length > 10 ? arguments[10] : void 0,
+               Re = arguments.length > 11 ? arguments[11] : void 0;
+ ... (188 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L15515` → after: `L4-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L4-L67) · [Before (L4-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L4-L15515)

```diff
-   55746: (UU, jU, eU) => {
-     eU.d(jU, {
-       e: () => rj,
-       g: () => Sj,
-       h: () => fj,
-       j: () => TU,
-       k: () => Yj,
-       n: () => wU,
-       o: () => Aj
-     });
-     var nU = eU(55755),
-       FU = eU(55757),
-       OU = eU(55778);
-     class pU {
-       constructor(UU, jU, eU, nU) {
-         this.state = UU, this.pos = jU, this.explicit = eU, this.view = nU, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15496 more removed lines; see GitHub link above)
+   46159: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       RESET_AFTER_PICK_MS: () => Se,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => he,
+       chromiumMajorOf: () => Xe,
+       pageGpuClass: () => de,
+       resetStaleWebGpuOff: () => Fe,
+       scheduleWebGpuOffReset: () => je,
+       webGpuOffResetSkip: () => He
+     });
+     var Me = Ne(449),
+       qe = Ne(2308),
+       ye = Ne(957),
+       Ye = Ne(99),
+       te = Ne(846),
+       le = Ne(818),
+ ... (48 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L15559` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L73) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L15559)

```diff
-       return function(eU) {
+       const Ne = null === Pe || void 0 === Pe ? void 0 : Pe.find((ee => {
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L15561-L15562` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L75) · [Before (L15561-L15562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L15561-L15562)

```diff
-           state: nU,
-           dispatch: FU
+           brand: Pe
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L15564-L15883` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L77) · [Before (L15564-L15883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L15564-L15883)

```diff
-         if (!jU && nU.readOnly) return !1;
-         let OU = nU.field(RU, !1);
-         if (!OU) return !1;
-         let pU = OU.pop(UU, nU, jU);
-         return !!pU && (FU(pU), !0)
-       }
-     }
-     const SU = LU(0, !1),
-       cU = LU(1, !1),
-       NU = LU(0, !0),
-       XU = LU(1, !0);
-     class oU {
-       constructor(UU, jU, eU, nU, FU) {
-         this.changes = UU, this.effects = jU, this.mapped = eU, this.startSelection = nU, this.selectionsAfter = FU
-       }
-       setSelAfter(UU) {
- ... (304 more removed lines; see GitHub link above)
+         return "Chromium" === Pe
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L15885-L16090` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L79-L81) · [Before (L15885-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L15885-L16090)

```diff
-       return !eU.eq(UU.state.selection) && (UU.dispatch(QU(UU.state, eU)), !0)
-     }
- 
-     function wj(UU, jU) {
-       return Tj(UU, (eU => UU.moveByChar(eU, jU)))
-     }
-     const qj = UU => wj(UU, !sU(UU)),
-       uj = UU => wj(UU, sU(UU));
- 
-     function Aj(UU, jU) {
-       return Tj(UU, (eU => UU.moveByGroup(eU, jU)))
-     }
- 
-     function lj(UU, jU) {
-       return Tj(UU, (eU => UU.moveVertically(eU, jU)))
-     }
- ... (190 more removed lines; see GitHub link above)
+       if (void 0 !== Ne) {
+         const ee = Number.parseInt(Ne.version, 10);
+         return Number.isFinite(ee) ? ee : null
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L16092-L16116` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L83-L85) · [Before (L16092-L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L16092-L16116)

```diff
-       return !!nU.length && (jU(UU.update({
-         changes: nU,
-         scrollIntoView: !0,
-         selection: pU.l.create(FU, UU.selection.mainIndex),
-         userEvent: "move.line"
-       })), !0)
-     }
- 
-     function Yj(UU, jU, eU) {
-       if (UU.readOnly) return !1;
-       let nU = [];
-       for (let OU of Zj(UU)) eU ? nU.push({
-         from: OU.from,
-         insert: UU.doc.slice(OU.from, OU.to) + UU.lineBreak
-       }) : nU.push({
-         from: OU.to,
- ... (9 more removed lines; see GitHub link above)
+       if (/\b(Firefox|FxiOS|Edge)\//.test(ee)) return null;
+       const Me = /\bChrome\/(\d+)/.exec(ee);
+       return null === Me ? null : Number.parseInt(Me[1], 10)
```

#### 7. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L16120-L16169` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L88-L91) · [Before (L16120-L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L16120-L16169)

```diff
-     function Gj(UU) {
-       return jU => {
-         let {
-           state: eU,
-           dispatch: nU
-         } = jU;
-         if (eU.readOnly) return !1;
-         let FU = eU.changeByRange((jU => {
-           let {
-             from: nU,
-             to: FU
-           } = jU, OU = eU.doc.lineAt(nU), KU = !UU && nU == FU && function(UU, jU) {
-             if (/\(\)|\[\]|\{\}/.test(UU.sliceDoc(jU - 1, jU + 1))) return {
-               from: jU,
-               to: jU
-             };
- ... (34 more removed lines; see GitHub link above)
+     function de() {
+       var ee;
+       const Pe = (0, le.n)();
+       return "windows" === (0, Ye.getOperatingSystem)() ? null === Pe ? null : (0, ye.t)(Pe) : (0, ye.p)(null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.vendor) && void 0 !== ee ? ee : "")
```

#### 8. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L16172-L16204` → after: `L95-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L95-L117) · [Before (L16172-L16204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L16172-L16204)

```diff
-     function hj(UU, jU) {
-       let eU = -1;
-       return UU.changeByRange((nU => {
-         let FU = [];
-         for (let pU = nU.from; pU <= nU.to;) {
-           let OU = UU.doc.lineAt(pU);
-           OU.number > eU && (nU.empty || nU.to > OU.from) && (jU(OU, FU, nU), eU = OU.number), pU = OU.to + 1
-         }
-         let OU = UU.changes(FU);
-         return {
-           changes: FU,
-           range: pU.l.range(OU.mapPos(nU.anchor, 1), OU.mapPos(nU.head, 1))
-         }
-       }))
-     }
-     const Vj = UU => {
- ... (17 more removed lines; see GitHub link above)
+     function Fe() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           override: () => null !== (0, me.M)(),
+           heldBack: () => Re.d,
+           os: Ye.getOperatingSystem,
+           chromiumMajor: () => {
+             var ee;
+             const Pe = null === (ee = navigator.userAgentData) || void 0 === ee ? void 0 : ee.brands;
+             return Xe(navigator.userAgent, Pe)
+           },
+           stored: ee => Qe.k.getItem(ee),
+           oldIntelSeen: se.q,
+           gpuClass: de,
+           androidApp: () => "mobileAndroid" === te.siteUsed,
+           gpuNames: le.n
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L16206-L16847` → after: `L119-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L119-L128) · [Before (L16206-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L16206-L16847)

```diff
-         return !jU.readOnly && (eU(jU.update(hj(jU, ((UU, eU) => {
-           let nU = /^\s*/.exec(UU.text)[0];
-           if (!nU) return;
-           let FU = (0, pU.S)(nU, jU.tabSize),
-             OU = 0,
-             KU = (0, TU.U)(jU, Math.max(0, FU - (0, TU.N)(jU)));
-           for (; OU < nU.length && OU < KU.length && nU.charCodeAt(OU) == KU.charCodeAt(OU);) OU++;
-           eU.push({
-             from: UU.from + OU,
-             to: UU.from + nU.length,
-             insert: KU.slice(OU)
-           })
-         })), {
-           userEvent: "delete.dedent"
-         })), !0)
-       },
- ... (626 more removed lines; see GitHub link above)
+         if (!0 !== Me || "number" !== typeof Ne || !Number.isFinite(Ne) || Pe - Ne >= Ve) return null;
+         return `after:${(0,Le.g)(Pe-Ne)}`
+       }(Ne, Pe);
+       const qe = !1 === Qe.k.getItem(Me.jc) && "nostamp" === (0, Le.j)(!1, Pe);
+       if (qe) {
+         let Pe;
+         try {
+           Pe = He(ee)
+         } catch {
+           Pe = "unread"
```

#### 10. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L16850-L16879` → after: `L134-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L134-L138) · [Before (L16850-L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L16850-L16879)

```diff
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
-       }
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
-       }
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
-       }
-     }
-     class We {
-       constructor() {
-         this.interval = null, this.latches = new Set
-       }
-       add(UU) {
-         this.latches.add(UU), this.start()
- ... (14 more removed lines; see GitHub link above)
+       const ye = {
+         at: Pe,
+         reset: qe
+       };
+       return Qe.k.setItem(Me.nc, ye), qe ? "reset" : null
```

#### 11. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L16881-L16883` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L140-L141) · [Before (L16881-L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L16881-L16883)

```diff
-     var ae = null,
-       ze = pU.c.define(),
-       fe = [];
+     const Se = 2e4;
+     let Ze = !1;
```

#### 12. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L17114-L17222` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L144-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L144-L152) · [Before (L17114-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L17114-L17222)

```diff
-       var UU = arguments[0];
-       "string" == typeof UU && (UU = document.createElement(UU));
-       var jU = 1,
-         eU = arguments[1];
-       if (eU && "object" == typeof eU && null == eU.nodeType && !Array.isArray(eU)) {
-         for (var nU in eU)
-           if (Object.prototype.hasOwnProperty.call(eU, nU)) {
-             var OU = eU[nU];
-             "string" == typeof OU ? UU.setAttribute(nU, OU) : null != OU && (UU[nU] = OU)
-           } jU++
-       }
-       for (; jU < arguments.length; jU++) FU(UU, arguments[jU]);
-       return UU
-     }
- 
-     function FU(UU, jU) {
- ... (93 more removed lines; see GitHub link above)
+       Ze || (Ze = !0, setTimeout((() => {
+         try {
+           const ee = Fe();
+           null !== ee && (0, qe.h)({
+             id: "device.webgpu_off_reset",
+             value: ee
+           })
+         } catch (ee) {
+           console.error("The WebGPU setting's off reset failed", ee)
```

#### 13. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L17224-L17227` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/367.js#L154) · [Before (L17224-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/367.js#L17224-L17227)

```diff
-       }
-       setNonce(UU) {
-         this.styleTag && this.styleTag.getAttribute("nonce") != UU && this.styleTag.setAttribute("nonce", UU)
-       }
+       }), Se))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L4-L28)

```diff
-   55755: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => fj,
-       f: () => ZU,
-       ChangeSet: () => rU,
-       h: () => Ej,
-       l: () => gU,
-       n: () => Yj,
-       q: () => mU,
-       r: () => BU,
-       v: () => Fj,
-       y: () => gj,
-       w: () => Qj,
-       z: () => Gj,
-       A: () => Dj,
-       B: () => PU,
- ... (9 more removed lines; see GitHub link above)
+   55050: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       default: () => MM
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L30-L40` → after: `L8-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L8-L59) · [Before (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L30-L40)

```diff
-     let nU = [],
-       FU = [];
- 
-     function OU(UU) {
-       if (UU < 768) return !1;
-       for (let jU = 0, eU = nU.length;;) {
-         let OU = jU + eU >> 1;
-         if (UU < nU[OU]) eU = OU;
-         else {
-           if (!(UU >= FU[OU])) return !0;
-           jU = OU + 1
+     var Me = Ne(55056),
+       qe = Ne(55097),
+       ye = Ne(55105),
+       Ye = Ne(64),
+       te = Ne(80),
+       le = Ne(55123),
+       se = Ne(55130),
+       Qe = Ne(7814),
+       xe = Ne(55132),
+       Re = Ne(2610),
+       Le = Ne(55137),
+       me = Ne(55151),
+       he = Ne.n(me),
+       ue = Ne(55107),
+       He = Ne(55115),
+       Xe = Ne(1982),
+ ... (36 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L42` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L61-L70) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L42)

```diff
-         if (jU == eU) return !1
+         return ee
+       }
+       eq(ee) {
+         return this.colour === ee.colour && this.playerName === ee.playerName && this.showName === ee.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L47-L52` → after: `L176-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L176-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L176-L211) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L47-L52)

```diff
-       return UU >= 127462 && UU <= 127487
-     }(() => {
-       let UU = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let jU = 0, eU = 0; jU < UU.length; jU++)(jU % 2 ? FU : nU).push(eU += UU[jU])
-     })();
-     const KU = 8205;
+       return ee.field(ae)
+     }
+     const PP = We.L.define(),
+       NP = ["CodeLineFlash", "CodeLineFlashAgain"].map((ee => ke.c.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${ee} 1500ms ease-out`
+         }
+       }))),
+       MP = [We.M.define({
+         create: () => ke.c.none,
+         update(ee, Pe) {
+           let Ne = ee.map(Pe.changes);
+           for (const Me of Pe.effects)
+             if (Me.is(PP)) {
+               const ee = NP[Ne.iter().value === NP[0] ? 1 : 0];
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L55` → after: `L214-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L214-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L214-L285) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L55)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? wU : qU)(UU, jU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       const Ne = (0, Ye.useRef)(null);
+       (0, Ye.useEffect)((() => {
+         var ee;
+         (null === (ee = Ne.current) || void 0 === ee ? void 0 : ee.path) !== Pe && (Ne.current = null)
+       }), [Pe]);
+       const Me = ee => {
+         var Me;
+         const qe = Ne.current;
+         if (null === ee || void 0 === ee || !ee.dom.isConnected || !qe || qe.path !== Pe) return;
+         Ne.current = null;
+         const {
+           Ax: Ye
+         } = qe;
+         if (Ye && null !== Ye.text && performance.now() - Ye.at < qP) {
+           const Pe = function(ee, Pe) {
+             if (ee === Pe) return null;
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L58-L74` → after: `L290-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L290-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L290-L352) · [Before (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L58-L74)

```diff
-     function wU(UU, jU, eU) {
-       if (jU == UU.length) return jU;
-       jU && AU(UU.charCodeAt(jU)) && lU(UU.charCodeAt(jU - 1)) && jU--;
-       let nU = uU(UU, jU);
-       for (jU += JU(nU); jU < UU.length;) {
-         let FU = uU(UU, jU);
-         if (nU == KU || FU == KU || eU && OU(FU)) jU += JU(FU), nU = FU;
-         else {
-           if (!pU(FU)) break;
-           {
-             let eU = 0,
-               nU = jU - 2;
-             for (; nU >= 0 && pU(uU(UU, nU));) eU++, nU -= 2;
-             if (eU % 2 == 0) break;
-             jU += 2
-           }
- ... (1 more removed lines; see GitHub link above)
+     function lP(ee, Pe) {
+       const {
+         t: Ne
+       } = (0, tP.D)();
+       (0, Ze.i)("CodeEditorInsertText", (Me => {
+         let {
+           text: qe,
+           focus: ye
+         } = Me;
+         const Ye = ee.current,
+           te = null !== Ye && void 0 !== Ye && Ye.dom.isConnected ? function(ee, Pe) {
+             if (!eP(ee)) return null;
+             const {
+               from: Ne,
+               to: Me
+             } = ee.selection.main, qe = Ne + Pe.length;
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L76` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L354-L356) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L76)

```diff
-       return jU
+       if ("FunctionDeclaration" === ee.name || "VariableDeclaration" === ee.name) return ee.getChildren("VariableDefinition");
+       const qe = "ExpressionStatement" === ee.name ? null === (Ne = ee.getChild("AssignmentExpression")) || void 0 === Ne ? void 0 : Ne.firstChild : null;
+       return "VariableName" === (null === qe || void 0 === qe ? void 0 : qe.name) ? [qe] : "MemberExpression" === (null === qe || void 0 === qe ? void 0 : qe.name) && "globalThis." === Pe(qe.from, qe.from + 11) && qe.lastChild ? [qe.lastChild] : []
```

#### 8. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L79-L83` → after: `L361-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L361-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L361-L376) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L79-L83)

```diff
-     function qU(UU, jU, eU) {
-       for (; jU > 0;) {
-         let nU = wU(UU, jU - 2, eU);
-         if (nU < jU) return nU;
-         jU--
+     function LP(ee) {
+       return ee >= 10 ? 5 * Math.round(ee / 5) : Math.max(1, Math.round(ee))
+     }
+ 
+     function mP(ee) {
+       return ee < 10 ? Math.round(10 * ee) / 10 : ee < 1e3 ? Math.round(ee) : 100 * Math.round(ee / 100)
+     }
+ 
+     function hP(ee) {
+       const Pe = Math.floor(ee / 1e3);
+       return Pe < 60 ? {
+         unit: "s",
+         count: Pe
+       } : {
+         unit: "min",
+         count: Math.floor(Pe / 60)
```

#### 9. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L89-L92` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L383) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L89-L92)

```diff
-       let eU = UU.charCodeAt(jU);
-       if (!lU(eU) || jU + 1 == UU.length) return eU;
-       let nU = UU.charCodeAt(jU + 1);
-       return AU(nU) ? nU - 56320 + (eU - 55296 << 10) + 65536 : eU
+       return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), ee, Pe)
```

#### 10. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L95-L96` → after: `L386-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L386-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L386-L440) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L95-L96)

```diff
-     function AU(UU) {
-       return UU >= 56320 && UU < 57344
+     function dP() {
+       return HP.h.get().getCurrentLanguageCode() === HP.d.ENGLISH ? uP.p : new Map
+     }
+ 
+     function VP(ee, Pe) {
+       let {
+         agoMs: Ne
+       } = ee;
+       if (null === Ne || Ne < 1e3) return Pe("codeEditorWhatRan:justNow");
+       const {
+         unit: Me,
+         count: qe
+       } = hP(Ne);
+       return Pe("s" === Me ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(qe)
+       })
+ ... (39 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L100` → after: `L461-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L461-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L461-L474) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L100)

```diff
-       return UU >= 55296 && UU < 56320
+       var Pe;
+       return JSON.stringify(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.map((ee => {
+         let {
+           callback: Pe,
+           state: Ne,
+           runs: Me,
+           errors: qe,
+           ms: ye,
+           fresh: Ye,
+           perSecond: te,
+           agoMs: le
+         } = ee;
+         return [Pe, Ne, Me, qe, mP(ye), Ye, LP(te), null === le ? null : hP(le)]
+       }))) && void 0 !== Pe ? Pe : null)
```

#### 12. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L104` → after: `L478-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L478-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L478-L517) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L104)

```diff
-       return UU < 65536 ? 1 : 2
+       var Pe;
+       let {
+         source: Ne,
+         now: Me
+       } = ee;
+       const {
+         activity: qe,
+         runs: ye
+       } = Ne.getState();
+       return null === qe || "notStarted" === (null === (Pe = (0, sP.k)(ye)) || void 0 === Pe ? void 0 : Pe.verdict) ? null : function(ee, Pe) {
+         const Ne = Math.max(1, ee.windowMs / 1e3);
+         return ee.callbacks.filter((ee => {
+           let {
+             callback: Pe
+           } = ee;
+           return Pe !== xP.f
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L106-L138` → after: `L519-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L519-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L519-L527) · [Before (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L106-L138)

```diff
-     class WU {
-       lineAt(UU) {
-         if (UU < 0 || UU > this.length) throw new RangeError(`Invalid position ${UU} in document of length ${this.length}`);
-         return this.lineInner(UU, !1, 1, 0)
-       }
-       line(UU) {
-         if (UU < 1 || UU > this.lines) throw new RangeError(`Invalid line number ${UU} in ${this.lines}-line document`);
-         return this.lineInner(UU, !0, 1, 0)
-       }
-       replace(UU, jU, eU) {
-         [UU, jU] = SU(this, UU, jU);
-         let nU = [];
-         return this.decompose(0, UU, nU, 2), eU.length && eU.decompose(0, eU.length, nU, 3), this.decompose(jU, this.length, nU, 1), zU.from(nU, this.length - (jU - UU) + eU.length)
-       }
-       append(UU) {
-         return this.replace(this.length, this.length, UU)
- ... (17 more removed lines; see GitHub link above)
+ 
+     function vP(ee) {
+       return ke.n.fromClass(class {
+         constructor(Pe) {
+           this.view = Pe, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = DP(Pe.state.field(kP)), this.unsubscribe = ee.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), KP)
```

#### 14. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L140-L154` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L529-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L529-L536) · [Before (L140-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L140-L154)

```diff
-       }
-       iter() {
-         return new HU(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
-       }
-       iterRange(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         return new DU(this, UU, jU)
-       }
-       iterLines(UU, jU) {
-         let eU;
-         if (null == UU) eU = this.iter();
-         else {
-           null == jU && (jU = this.lines + 1);
-           let nU = this.line(UU).from;
-           eU = this.iterRange(nU, Math.max(nU, jU == this.lines + 1 ? this.length : jU <= 1 ? 0 : this.line(jU - 1).to))
+         refresh() {
+           let Pe = JP(ee);
+           const Ne = this.view.state.field(kP);
+           null === Pe && null !== Ne ? (this.clearedAt ??= ee.now(), ee.now() - this.clearedAt < zP && (Pe = Ne)) : this.clearedAt = null;
+           const Me = DP(Pe);
+           Me !== this.shown && (this.shown = Me, this.view.dispatch({
+             effects: WP.of(Pe)
+           }))
```

#### 15. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L156-L159` → after: `L538-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L538-L545) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L156-L159)

```diff
-         return new RU(eU)
-       }
-       toString() {
-         return this.sliceString(0)
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
+         }
+       })
+     }
+     class pP extends ke.q {
+       constructor(ee, Pe) {
+         super(), this.text = ee, this.className = Pe
```

#### 16. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L161-L163` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L547-L548) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L161-L163)

```diff
-       toJSON() {
-         let UU = [];
-         return this.flatten(UU), UU
+       eq(ee) {
+         return ee.text === this.text && ee.className === this.className
```

#### 17. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L165-L168` → after: `L550-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L550-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L550-L552) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L165-L168)

```diff
-       constructor() {}
-       static of (UU) {
-         if (0 == UU.length) throw new RangeError("A document must have at least one line");
-         return 1 != UU.length || UU[0] ? UU.length <= 32 ? new aU(UU) : zU.from(aU.split(UU, [])) : WU.empty
+       toDOM() {
+         const ee = document.createElement("span");
+         return ee.className = this.className, ee.textContent = this.text, ee
```

#### 18. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L171-L178` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L555-L557) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L171-L178)

```diff
-     class aU extends WU {
-       constructor(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(UU) {
-           let jU = -1;
-           for (let eU of UU) jU += eU.length + 1;
-           return jU
-         }(UU);
-         super(), this.text = UU, this.length = jU
+     class AP extends ke.q {
+       constructor(ee, Pe) {
+         super(), this.title = ee, this.text = Pe
```

#### 19. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L180-L181` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L559-L560) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L180-L181)

```diff
-       get lines() {
-         return this.text.length
+       eq(ee) {
+         return ee.title === this.title && ee.text === this.text
```

#### 20. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L183-L184` → after: `L562-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L562-L566) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L183-L184)

```diff
-       get children() {
-         return null
+       toDOM() {
+         const ee = document.createElement("div");
+         ee.className = "WhatRanWaitingBox";
+         const Pe = document.createElement("strong");
+         return Pe.textContent = this.title, ee.append(Pe, ` ${this.text}`), ee
```

#### 21. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L186-L191` → after: `L568-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L568-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L568-L593) · [Before (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L186-L191)

```diff
-       lineInner(UU, jU, eU, nU) {
-         for (let FU = 0;; FU++) {
-           let OU = this.text[FU],
-             pU = nU + OU.length;
-           if ((jU ? eU : pU) >= UU) return new LU(nU, pU, eU, OU);
-           nU = pU + 1, eU++
+     }
+ 
+     function nP(ee) {
+       let {
+         state: Pe,
+         fresh: Ne,
+         errors: Me
+       } = ee;
+       return `WhatRan-${Pe}${Ne?" WhatRanFresh":""}${Me>0?" WhatRanErrors":""}`
+     }
+ 
+     function UP(ee, Pe) {
+       let {
+         translate: Ne,
+         plainWords: Me
+       } = Pe;
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L193-L221` → after: `L595-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L595-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L595-L627) · [Before (L193-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L193-L221)

```diff
-       }
-       decompose(UU, jU, eU, nU) {
-         let FU = UU <= 0 && jU >= this.length ? this : new aU(tU(this.text, UU, jU), Math.min(jU, this.length) - Math.max(0, UU));
-         if (1 & nU) {
-           let UU = eU.pop(),
-             jU = fU(FU.text, UU.text.slice(), 0, FU.length);
-           if (jU.length <= 32) eU.push(new aU(jU, UU.length + FU.length));
-           else {
-             let UU = jU.length >> 1;
-             eU.push(new aU(jU.slice(0, UU)), new aU(jU.slice(UU)))
-           }
-         } else eU.push(FU)
-       }
-       replace(UU, jU, eU) {
-         if (!(eU instanceof aU)) return super.replace(UU, jU, eU);
-         [UU, jU] = SU(this, UU, jU);
- ... (13 more removed lines; see GitHub link above)
+         of
+         function(ee, Pe, Ne) {
+           const Me = new Map;
+           for (let qe = ee.topNode.firstChild; null !== qe; qe = qe.nextSibling)
+             for (const ee of QP(qe, Pe)) {
+               const ye = Pe(ee.from, ee.to);
+               Ne.has(ye) && (Me.delete(ye), Me.set(ye, {
+                 callback: ye,
+                 from: qe.from,
+                 to: qe.to
+               }))
+             }
+           return [...Me.values()]
+         }((0, Ee.nb)(ee), Ye, new Set(ye.keys()))) {
+         const Pe = ye.get(se),
+           Me = nP(Pe),
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L238-L258` → after: `L632-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L632-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L632-L717) · [Before (L238-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L238-L258)

```diff
-     class zU extends WU {
-       constructor(UU, jU) {
-         super(), this.children = UU, this.length = jU, this.lines = 0;
-         for (let eU of UU) this.lines += eU.lines
-       }
-       lineInner(UU, jU, eU, nU) {
-         for (let FU = 0;; FU++) {
-           let OU = this.children[FU],
-             pU = nU + OU.length,
-             KU = eU + OU.lines - 1;
-           if ((jU ? KU : pU) >= UU) return OU.lineInner(UU, jU, eU, nU);
-           nU = pU + 1, eU = KU + 1
-         }
-       }
-       decompose(UU, jU, eU, nU) {
-         for (let FU = 0, OU = 0; OU <= jU && FU < this.children.length; FU++) {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function wP(ee) {
+       return We.M.define({
+         create: Pe => UP(Pe, ee),
+         update: (Pe, Ne) => Ne.state.field(kP) !== Ne.startState.field(kP, !1) || Ne.docChanged || (0, Ee.nb)(Ne.state) !== (0, Ee.nb)(Ne.startState) ? UP(Ne.state, ee) : Pe,
+         provide: ee => ke.i.IP.from(ee)
+       })
+     }
+     var EP = Ne(55095);
+     const TP = "#e45649",
+       oP = "#383a42",
+       gP = "#696c77",
+       GP = "#986801",
+       rP = "#e5e5e6",
+       BP = "#fafafa",
+       CP = "#eaeaeb",
+ ... (70 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L262-L273` → after: `L720-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L720-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L720-L823) · [Before (L262-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L262-L273)

```diff
-       }
-       replace(UU, jU, eU) {
-         if ([UU, jU] = SU(this, UU, jU), eU.lines < this.lines)
-           for (let nU = 0, FU = 0; nU < this.children.length; nU++) {
-             let OU = this.children[nU],
-               pU = FU + OU.length;
-             if (UU >= FU && jU <= pU) {
-               let KU = OU.replace(UU - FU, jU - FU, eU),
-                 TU = this.lines - OU.lines + KU.lines;
-               if (KU.lines < TU >> 4 && KU.lines > TU >> 6) {
-                 let FU = this.children.slice();
-                 return FU[nU] = KU, new zU(FU, this.length - (jU - UU) + eU.length)
+       }, {
+         dark: !1
+       }),
+       iP = Ee.c.define([{
+         tag: EP.l.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [EP.l.name, EP.l.deleted, EP.l.character, EP.l.propertyName, EP.l.macroName],
+         color: TP
+       }, {
+         tag: [EP.l.function(EP.l.variableName), EP.l.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [EP.l.color, EP.l.constant(EP.l.name), EP.l.standard(EP.l.name)],
+         color: GP
+       }, {
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L275` → after: `L825-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L825-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L825-L848) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L275)

```diff
-               return super.replace(FU, pU, KU)
+               of PN) {
+               if (!Ne && "explain" !== qe) continue;
+               const Ye = document.createElement("button");
+               Ye.type = "button", Ye.textContent = ye, "change" !== qe && (Ye.title = aP.e, Ye.dataset.asksAi = "true"), Ye.addEventListener("mousedown", (ee => {
+                 ee.preventDefault()
+               })), Ye.addEventListener("click", (() => {
+                 const Ne = ee.state.selection.main;
+                 if (Ne.empty) return;
+                 const Me = {
+                   action: qe,
+                   path: Pe,
+                   fromLine: ee.state.doc.lineAt(Ne.from).number,
+                   toLine: ee.state.doc.lineAt(Ne.to > Ne.from && ee.state.doc.lineAt(Ne.to).from === Ne.to ? Ne.to - 1 : Ne.to).number,
+                   text: ee.state.sliceDoc(Ne.from, Ne.to)
+                 };
+                 ve.l.Dx("WorldCodeAiSelection", Me), ee.dispatch({
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L317-L323` → after: `L852-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L852-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L852-L860) · [Before (L317-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L317-L323)

```diff
-         let nU = Math.max(32, eU >> 5),
-           FU = nU << 1,
-           OU = nU >> 1,
-           pU = [],
-           KU = 0,
-           TU = -1,
-           wU = [];
+       }(Ne, ee, Pe)))]
+     }
+     var MN = Ne(42265);
+     const qN = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
+       yN = {
+         n: "\n",
+         t: "\t",
+         r: "\r"
+       };
```

#### 27. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L325-L330` → after: `L862-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L862-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L862-L879) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L325-L330)

```diff
-         function qU(UU) {
-           let jU;
-           if (UU.lines > FU && UU instanceof zU)
-             for (let eU of UU.children) qU(eU);
-           else UU.lines > OU && (KU > OU || !KU) ? (uU(), pU.push(UU)) : UU instanceof aU && KU && (jU = wU[wU.length - 1]) instanceof aU && UU.lines + jU.lines <= 32 ? (KU += UU.lines, TU += UU.length + 1, wU[wU.length - 1] = new aU(jU.text.concat(UU.text), jU.length + 1 + UU.le … [truncated]
-         }
+     function YN(ee, Pe) {
+       const Ne = ee[Pe];
+       let Me = "",
+         qe = !1,
+         ye = Pe + 1;
+       for (; ye < ee.length && ee[ye] !== Ne && ("`" === Ne || "\n" !== ee[ye]);)
+         if ("\\" !== ee[ye]) "`" === Ne && "$" === ee[ye] && "{" === ee[ye + 1] && (qe = !0), qe || (Me += ee[ye]), ye++;
+         else {
+           var Ye;
+           const Pe = null !== (Ye = ee[ye + 1]) && void 0 !== Ye ? Ye : "";
+           var te;
+           qe || (Me += null !== (te = yN[Pe]) && void 0 !== te ? te : Pe), ye += 2
+         } return {
+         end: ye + 1,
+         text: Me,
+         dynamic: qe
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L332-L333` → after: `L881-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L881-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L881-L918) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L332-L333)

```diff
-         function uU() {
-           0 != KU && (pU.push(1 == wU.length ? wU[0] : zU.from(wU, TU)), TU = -1, KU = wU.length = 0)
+     function tN(ee) {
+       const Pe = [],
+         Ne = new Map,
+         Me = [];
+       let qe = 1,
+         ye = 0;
+       for (; ye < ee.length;) {
+         const te = ee[ye];
+         if ("\n" === te) qe++, ye++;
+         else if ("/" === te && "/" === ee[ye + 1]) ye = ee.indexOf("\n", ye), ye = -1 === ye ? ee.length : ye;
+         else if ("/" === te && "*" === ee[ye + 1]) {
+           const Pe = ee.indexOf("*/", ye + 2),
+             Ne = -1 === Pe ? ee.length : Pe + 2;
+           qe += ee.slice(ye, Ne).split("\n").length - 1, ye = Ne
+         } else if ("'" === te || '"' === te || "`" === te) {
+           const {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L335-L336` → after: `L920-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L920-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L920-L924) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L335-L336)

```diff
-         for (let AU of UU) qU(AU);
-         return uU(), 1 == pU.length ? pU[0] : new zU(pU, jU)
+       }
+       return {
+         code: ee,
+         logCalls: Pe,
+         closingBrace: Ne
```

#### 30. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L341-L346` → after: `L929-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L929-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L929-L939) · [Before (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L341-L346)

```diff
-       let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let FU = 0, OU = 0, pU = !0; OU < UU.length && FU <= nU; OU++) {
-         let KU = UU[OU],
-           TU = FU + KU.length;
-         TU >= eU && (TU > nU && (KU = KU.slice(0, nU - FU)), FU < eU && (KU = KU.slice(eU - FU)), pU ? (jU[jU.length - 1] += KU, pU = !1) : jU.push(KU)), FU = TU + 1
+       const Ne = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Me=Pe,Me.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var Me;
+       const qe = [...ee.matchAll(Ne)];
+       if (1 !== qe.length) return;
+       const {
+         index: ye
+       } = qe[0];
+       return {
+         line: ee.slice(0, ye).split("\n").length,
+         index: ye,
+         end: ye + qe[0][0].length
```

#### 31. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L351-L352` → after: `L943-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L943-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L943-L945) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L351-L352)

```diff
-     function tU(UU, jU, eU) {
-       return fU(UU, [""], jU, eU)
+     function sN(ee, Pe) {
+       var Ne;
+       return null === (Ne = lN(ee, Pe)) || void 0 === Ne ? void 0 : Ne.line
```

#### 32. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L354-L380` → after: `L947-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L947-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L947-L956) · [Before (L354-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L354-L380)

```diff
-     WU.empty = new aU([""], 0);
-     class HU {
-       constructor(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = jU, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [UU], this.offsets = [jU > 0 ? 1 : (UU instanceof aU ? UU.text.length : UU.children.length) << 1]
-       }
-       nextInner(UU, jU) {
-         for (this.done = this.lineBreak = !1;;) {
-           let eU = this.nodes.length - 1,
-             nU = this.nodes[eU],
-             FU = this.offsets[eU],
-             OU = FU >> 1,
-             pU = nU instanceof aU ? nU.text.length : nU.children.length;
-           if (OU == (jU > 0 ? pU : 0)) {
-             if (0 == eU) return this.done = !0, this.value = "", this;
-             jU > 0 && this.offsets[eU - 1]++, this.nodes.pop(), this.offsets.pop()
- ... (11 more removed lines; see GitHub link above)
+ 
+     function QN(ee, Pe) {
+       const Ne = lN(ee.code, Pe);
+       if (!Ne) return;
+       const Me = ee.code.indexOf("\n", ee.code.indexOf("\n", Ne.end) + 1),
+         qe = -1 === Me ? ee.code.length : Me;
+       for (const [ye, Ye] of ee.closingBrace)
+         if (ye >= Ne.end && ye < qe) return {
+           from: ye,
+           to: Ye
```

#### 33. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L388-L408` → after: `L959-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L959-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L959-L973) · [Before (L388-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L388-L408)

```diff
-     class DU {
-       constructor(UU, jU, eU) {
-         this.value = "", this.done = !1, this.cursor = new HU(UU, jU > eU ? -1 : 1), this.pos = jU > eU ? UU.length : 0, this.from = Math.min(jU, eU), this.to = Math.max(jU, eU)
-       }
-       nextInner(UU, jU) {
-         if (jU < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         UU += Math.max(0, jU < 0 ? this.pos - this.to : this.from - this.pos);
-         let eU = jU < 0 ? this.pos - this.from : this.to - this.pos;
-         UU > eU && (UU = eU), eU -= UU;
-         let {
-           value: nU
-         } = this.cursor.next(UU);
-         return this.pos += (nU.length + UU) * jU, this.value = nU.length <= eU ? nU : jU < 0 ? nU.slice(nU.length - eU) : nU.slice(0, eU), this.done = !this.value, this
-       }
-       next() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (5 more removed lines; see GitHub link above)
+ 
+     function xN(ee, Pe, Ne, Me) {
+       const qe = new Map;
+       for (const Ye of new Set([...Me, Ne])) {
+         const Pe = QN(ee, Ye);
+         Pe && qe.set(Ye, Pe)
+       }
+       if (Ne !== xP.f && !qe.has(Ne)) return;
+       const ye = ee.logCalls.filter((ee => {
+         if (null !== ee.literal && !Pe.startsWith(`"${ee.literal}`)) return !1;
+         for (const [Pe, Me] of qe)
+           if (Pe !== Ne && ee.pos > Me.from && ee.pos < Me.to) return !1;
+         return !0
+       }));
+       return 1 === ye.length ? ye[0].line : void 0
```

#### 34. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L410-L425` → after: `L975-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L975-L979) · [Before (L410-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L410-L425)

```diff
-     class RU {
-       constructor(UU) {
-         this.inner = UU, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: jU,
-             lineBreak: eU,
-             value: nU
-           } = this.inner.next(UU);
-         return jU && this.afterBreak ? (this.value = "", this.afterBreak = !1) : jU ? (this.done = !0, this.value = "") : eU ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = nU, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
+ 
+     function RN(ee) {
+       var Pe;
+       const Ne = ee.runs.at(-1);
+       return "pending" === (null === Ne || void 0 === Ne ? void 0 : Ne.verdict) ? null : null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : 0
```

#### 35. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L427-L438` → after: `L981-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L981-L983) · [Before (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L427-L438)

```diff
-     "undefined" != typeof Symbol && (WU.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, HU.prototype[Symbol.iterator] = DU.prototype[Symbol.iterator] = RU.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class LU {
-       constructor(UU, jU, eU, nU) {
-         this.from = UU, this.to = jU, this.number = eU, this.text = nU
-       }
-       get length() {
-         return this.to - this.from
-       }
+ 
+     function LN(ee, Pe) {
+       return "notStarted" === ee.kind || "notStarted" !== (null === Pe || void 0 === Pe ? void 0 : Pe.verdict) && ("error" === ee.kind || "log" === ee.kind)
```

#### 36. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L442` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L987-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L987-L1001) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L442)

```diff
-       return [jU = Math.max(0, Math.min(UU.length, jU)), Math.max(jU, Math.min(UU.length, eU))]
+       const Me = (0, xP.m)(ee.kind);
+       return {
+         line: Pe,
+         kind: Me ? "error" : "log",
+         anchor: Ne,
+         ...void 0 !== ee.callback ? {
+           callback: ee.callback
+         } : {},
+         text: Me ? (0, MN.c)(ee.text).text : ee.text,
+         raw: ee.text,
+         count: ee.count,
+         lastAt: ee.lastAt,
+         emptyValue: Me && /\b(?:undefined|null)\b/.test(ee.text),
+         entryIds: [ee.id]
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L445-L446` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1004-L1005) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L445-L446)

```diff
-     function cU(UU, jU) {
-       return TU(UU, jU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function hN(ee) {
+       return ("error" === ee.kind ? 2 : 0) + ("line" === ee.anchor ? 1 : 0)
```

#### 38. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L449-L451` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1008) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L449-L451)

```diff
-     function NU(UU, jU) {
-       let eU = UU.charCodeAt(jU);
-       if (!((nU = eU) >= 55296 && nU < 56320) || jU + 1 == UU.length) return eU;
+     function uN(ee, Pe, Ne, Me) {
```

#### 39. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L453-L456` → after: `L1010-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1010-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1010-L1046) · [Before (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L453-L456)

```diff
-       let FU = UU.charCodeAt(jU + 1);
-       return function(UU) {
-         return UU >= 56320 && UU < 57344
-       }(FU) ? FU - 56320 + (eU - 55296 << 10) + 65536 : eU
+       const ye = ee.runs.at(-1),
+         Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.callbacks) && void 0 !== qe ? qe : [],
+         te = new Map,
+         le = ee => {
+           const Pe = te.get(ee.line);
+           te.set(ee.line, Pe ? function(ee, Pe) {
+             const [Ne, Me] = hN(Pe) > hN(ee) || hN(Pe) === hN(ee) && Pe.lastAt >= ee.lastAt ? [Pe, ee] : [ee, Pe];
+             return {
+               ...Ne,
+               count: Ne.kind === Me.kind ? Ne.count + Me.count : Ne.count,
+               lastAt: Math.max(Ne.lastAt, Me.lastAt),
+               entryIds: [...Ne.entryIds, ...Me.entryIds]
+             }
+           }(Pe, ee) : ee)
+         };
+       let se;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L459-L460` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1049-L1050) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L459-L460)

```diff
-     function XU(UU) {
-       return UU <= 65535 ? String.fromCharCode(UU) : (UU -= 65536, String.fromCharCode(55296 + (UU >> 10), 56320 + (1023 & UU)))
+     function HN(ee, Pe) {
+       return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ee}`, Pe)
```

#### 41. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L463-L464` → after: `L1053-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1053-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1053-L1055) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L463-L464)

```diff
-     function oU(UU) {
-       return UU < 65536 ? 1 : 2
+     function XN(ee, Pe, Ne) {
+       const Me = document.createElement(ee);
+       return Me.className = Pe, Ne.appendChild(Me), Me
```

#### 42. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L472` → after: `L1059-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1059-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1059-L1121) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L472)

```diff
-         this.sections = UU
+         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
+         const Pe = XN("div", "cm-codeNotePopoverHeader", this.dom);
+         this.title = XN("strong", "cm-codeNotePopoverTitle", Pe);
+         const Ne = XN("button", "cm-codeNotePopoverClose", Pe);
+         Ne.type = "button", Ne.textContent = "\xd7", Ne.setAttribute("aria-label", HN("close")), Ne.addEventListener("mousedown", (ee => {
+           ee.preventDefault()
+         })), Ne.addEventListener("click", ee), this.value = XN("pre", "cm-codeNotePopoverValue", this.dom), this.count = XN("div", "cm-codeNotePopoverCount", this.dom), this.where = XN("div", "cm-codeNotePopoverWhere", this.dom), this.stale = XN("div", "cm-codeNotePopoverStale",  … [truncated]
+       }
+       show(ee) {
+         var Pe;
+         const Ne = "error" === ee.kind;
+         this.dom.classList.toggle("cm-codeNotePopoverError", Ne), this.title.textContent = Ne ? ee.text : HN("logTitle"), this.value.hidden = Ne, this.value.textContent = Ne ? "" : ee.text, this.count.hidden = ee.count < 2, this.count.textContent = HN(Ne ? "happened" : "printed", … [truncated]
+           count: String(ee.count)
+         }), this.where.textContent = HN(function(ee) {
+           return "log" === ee.kind ? "whereLog" : "callback" === ee.anchor ? "whereCallback" : ee.emptyValue ? "whereEmpty" : "whereLine"
+         }(ee), {
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L474-L564` → after: `L1123-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1123-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1123-L1143) · [Before (L474-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L474-L564)

```diff
-       get length() {
-         let UU = 0;
-         for (let jU = 0; jU < this.sections.length; jU += 2) UU += this.sections[jU];
-         return UU
-       }
-       get newLength() {
-         let UU = 0;
-         for (let jU = 0; jU < this.sections.length; jU += 2) {
-           let eU = this.sections[jU + 1];
-           UU += eU < 0 ? this.sections[jU] : eU
-         }
-         return UU
-       }
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
-       }
- ... (75 more removed lines; see GitHub link above)
+       eq(ee) {
+         const [Pe, Ne] = [this.note, ee.note];
+         return Pe.line === Ne.line && Pe.kind === Ne.kind && Pe.anchor === Ne.anchor && Pe.text === Ne.text && Pe.count === Ne.count && Pe.stale === Ne.stale
+       }
+       toDOM() {
+         const {
+           note: ee
+         } = this, Pe = document.createElement("span");
+         Pe.className = `cm-codeNoteChip cm-codeNote-${ee.kind}`, Pe.classList.toggle("cm-codeNoteSomewhere", "callback" === ee.anchor), Pe.classList.toggle("cm-codeNoteStale", ee.stale), Pe.setAttribute("role", "button"), Pe.title = ee.text;
+         const Ne = document.createElement("span");
+         if (Ne.className = "cm-codeNoteChipText", Ne.textContent = function(ee) {
+             return "log" === ee.kind ? ee.text : (0, MN.c)(ee.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
+           }(ee), Pe.appendChild(Ne), ee.count > 1) {
+           const Ne = document.createElement("span");
+           Ne.className = "cm-codeNoteChipCount", Ne.textContent = `\xd7${ee.count}`, Pe.appendChild(Ne)
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L567-L693` → after: `L1146-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1146-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1146-L1148) · [Before (L567-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L567-L693)

```diff
-     class rU extends ZU {
-       constructor(UU, jU) {
-         super(UU), this.inserted = jU
-       }
-       apply(UU) {
-         if (this.length != UU.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return GU(this, ((jU, eU, nU, FU, OU) => UU = UU.replace(nU, nU + (eU - jU), OU)), !1), UU
-       }
-       mapDesc(UU) {
-         return hU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(UU) {
-         let jU = this.sections.slice(),
-           eU = [];
-         for (let nU = 0, FU = 0; nU < jU.length; nU += 2) {
-           let OU = jU[nU],
- ... (111 more removed lines; see GitHub link above)
+     class kN extends ke.j {
+       constructor(ee) {
+         super(), this.note = ee
```

#### 45. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L695-L696` → after: `L1150-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1150-L1152) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L695-L696)

```diff
-       static createSet(UU, jU) {
-         return new rU(UU, jU)
+       eq(ee) {
+         var Pe, Ne, Me, qe, ye, Ye;
+         return (null === (Pe = this.note) || void 0 === Pe ? void 0 : Pe.kind) === (null === (Ne = ee.note) || void 0 === Ne ? void 0 : Ne.kind) && (null === (Me = this.note) || void 0 === Me ? void 0 : Me.anchor) === (null === (qe = ee.note) || void 0 === qe ? void 0 : qe.anchor … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L698-L713` → after: `L1154-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1154-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1154-L1159) · [Before (L698-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L698-L713)

```diff
-     }
- 
-     function YU(UU, jU, eU) {
-       let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == jU && eU <= 0) return;
-       let FU = UU.length - 2;
-       FU >= 0 && eU <= 0 && eU == UU[FU + 1] ? UU[FU] += jU : FU >= 0 && 0 == jU && 0 == UU[FU] ? UU[FU + 1] += eU : nU ? (UU[FU] += jU, UU[FU + 1] += eU) : UU.push(jU, eU)
-     }
- 
-     function IU(UU, jU, eU) {
-       if (0 == eU.length) return;
-       let nU = jU.length - 2 >> 1;
-       if (nU < UU.length) UU[UU.length - 1] = UU[UU.length - 1].append(eU);
-       else {
-         for (; UU.length < nU;) UU.push(WU.empty);
-         UU.push(eU)
+       toDOM() {
+         const ee = document.createElement("span"),
+           {
+             note: Pe
+           } = this;
+         return ee.className = Pe ? `cm-codeNoteDot cm-codeNote-${Pe.kind}` : "cm-codeNoteDot", ee.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Pe || void 0 === Pe ? void 0 : Pe.anchor)), ee.classList.toggle("cm-codeNoteStale", !0 === (null === Pe || void 0 == … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L718-L731` → after: `L1164-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1164-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1164-L1241) · [Before (L718-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L718-L731)

```diff
-       let nU = UU.inserted;
-       for (let FU = 0, OU = 0, pU = 0; pU < UU.sections.length;) {
-         let KU = UU.sections[pU++],
-           TU = UU.sections[pU++];
-         if (TU < 0) FU += KU, OU += KU;
-         else {
-           let wU = FU,
-             qU = OU,
-             uU = WU.empty;
-           for (; wU += KU, qU += TU, TU && nU && (uU = uU.append(nU[pU - 2 >> 1])), !(eU || pU == UU.sections.length || UU.sections[pU + 1] < 0);) KU = UU.sections[pU++], TU = UU.sections[pU++];
-           jU(FU, wU, OU, qU, uU), FU = wU, OU = qU
-         }
-       }
-     }
+       var Me;
+       if (!Pe.errors && !Pe.logs) return [];
+       const qe = null !== (Me = SN.get(Ne)) && void 0 !== Me ? Me : new Map;
+       SN.set(Ne, qe);
+       const ye = We.M.define({
+           create(Me) {
+             const ye = Ne.getState(),
+               Ye = RN(ye),
+               te = qe.get(ee),
+               le = {
+                 ran: Me.doc,
+                 changes: We.ChangeSet.empty(Me.doc.length),
+                 lostEdits: !1
+               };
+             let se = le;
+             te && te.runKey === Ye && (se = te.changes.apply(te.ran).eq(Me.doc) ? te : {
+ ... (62 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L733-L768` → after: `L1243-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1243-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1243-L1258) · [Before (L733-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L733-L768)

```diff
-     function hU(UU, jU, eU) {
-       let nU = [],
-         FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         OU = new yU(UU),
-         pU = new yU(jU),
-         KU = 0;
-       for (let TU = -1;;) {
-         if (++KU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (OU.done && pU.len || pU.done && OU.len) throw new Error("Mismatched change set lengths");
-         if (-1 == OU.ins && -1 == pU.ins) {
-           let UU = Math.min(OU.len, pU.len);
-           YU(nU, UU, -1), OU.forward(UU), pU.forward(UU)
-         } else if (pU.ins >= 0 && (OU.ins < 0 || TU == OU.i || 0 == OU.off && (pU.len < OU.len || pU.len == OU.len && !eU))) {
-           let UU = pU.len;
-           for (YU(nU, pU.ins, -1); UU;) {
-             if (++KU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (20 more removed lines; see GitHub link above)
+       function te(ee) {
+         let Pe = Ye.get(ee);
+         return Pe || (Pe = Pe => {
+           const Ne = new dN((() => {
+               Pe.dispatch({
+                 effects: jN.of(null)
+               })
+             })),
+             Me = Pe => {
+               const Me = Pe.field(ye).placed.find((Pe => Pe.line === ee));
+               Me && Ne.show(Me)
+             };
+           return Me(Pe.state), {
+             dom: Ne.dom,
+             update: ee => {
+               Me(ee.state)
```

#### 49. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L773-L877` → after: `L1274-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1274-L1276) · [Before (L773-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L773-L877)

```diff
-       }
-     }
- 
-     function VU(UU, jU) {
-       let eU = [],
-         nU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         FU = new yU(UU),
-         OU = new yU(jU),
-         pU = 0;
-       for (let KU = !1;;) {
-         if (++pU > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (FU.done && OU.done) return nU ? rU.createSet(eU, nU) : ZU.create(eU);
-         if (0 == FU.ins) YU(eU, FU.len, 0, KU), FU.next();
-         else if (0 != OU.len || OU.done) {
-           if (FU.done || OU.done) throw new Error("Mismatched change set lengths");
-           {
- ... (89 more removed lines; see GitHub link above)
+         update(Pe) {
+           const Ne = Pe.state.field(ye);
+           (Pe.docChanged || Pe.viewportChanged || Pe.startState.field(ye) !== Ne) && (this.IP = this.chips()), Pe.docChanged && this.schedule(), qe.set(ee, Ne)
```

#### 50. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L879-L921` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1278-L1280) · [Before (L879-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L879-L921)

```diff
-       }
-       static fromJSON(UU) {
-         if (!UU || "number" != typeof UU.anchor || "number" != typeof UU.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return gU.range(UU.anchor, UU.head)
-       }
-       static create(UU, jU, eU) {
-         return new iU(UU, jU, eU)
-       }
-     }
-     class gU {
-       constructor(UU, jU) {
-         this.pA = UU, this.mainIndex = jU
-       }
-       map(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return UU.empty ? this : gU.create(this.pA.map((eU => eU.map(UU, jU))), this.mainIndex)
- ... (27 more removed lines; see GitHub link above)
+         destroy() {
+           var ee;
+           window.clearTimeout(null !== (ee = this.timer) && void 0 !== ee ? ee : void 0), this.unsubscribe()
```

#### 51. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L923-L938` → after: `L1282-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1282-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1282-L1298) · [Before (L923-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L923-L938)

```diff
-       }
-       static fromJSON(UU) {
-         if (!UU || !Array.isArray(UU.pA) || "number" != typeof UU.main || UU.main >= UU.pA.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new gU(UU.pA.map((UU => iU.fromJSON(UU))), UU.main)
-       }
-       static single(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
-         return new gU([gU.range(UU, jU)], 0)
-       }
-       static create(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == UU.length) throw new RangeError("A selection needs at least one range");
-         for (let eU = 0, nU = 0; nU < UU.length; nU++) {
-           let FU = UU[nU];
-           if (FU.empty ? FU.from <= eU : FU.from < eU) return gU.normalized(UU.slice(), jU);
-           eU = FU.to
+         chips() {
+           const {
+             state: ee
+           } = this.view, Pe = [... function(ee, Pe, Ne) {
+             const Me = ee.filter(Pe).sort(((ee, Pe) => hN(Pe) - hN(ee) || ee.line - Pe.line));
+             return new Set(Me.slice(0, Ne))
+           }(ee.field(ye).placed, (Pe => {
+             const {
+               from: Ne,
+               to: Me
+             } = ee.doc.line(Pe.lineNow);
+             return this.view.pNe.some((ee => ee.from <= Me && ee.to >= Ne))
+           }), VN)].map((Pe => ke.c.widget({
+             widget: new WN(Pe, this.toggle),
+             side: 1
+           }).range(ee.doc.line(Pe.lineNow).to)));
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L940-L963` → after: `L1300-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1300-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1300-L1303) · [Before (L940-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L940-L963)

```diff
-         return new gU(UU, jU)
-       }
-       static cursor(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           eU = arguments.length > 2 ? arguments[2] : void 0,
-           nU = arguments.length > 3 ? arguments[3] : void 0;
-         return iU.create(UU, UU, (0 == jU ? 0 : jU < 0 ? 8 : 16) | (null == eU ? 7 : Math.min(6, eU)) | (null !== nU && void 0 !== nU ? nU : 16777215) << 6)
-       }
-       static range(UU, jU, eU, nU, FU) {
-         let OU = (null !== eU && void 0 !== eU ? eU : 16777215) << 6 | (null == nU ? 7 : Math.min(6, nU));
-         return FU || UU == jU || (FU = jU < UU ? 1 : -1), jU < UU ? iU.create(jU, UU, 48 | OU) : iU.create(UU, jU, (FU ? FU < 0 ? 8 : 16 : 0) | OU)
-       }
-       static normalized(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           eU = UU[jU];
-         UU.sort(((UU, jU) => UU.from - jU.from)), jU = UU.indexOf(eU);
- ... (8 more removed lines; see GitHub link above)
+         schedule() {
+           null === this.timer && (this.timer = window.setTimeout((() => {
+             this.timer = null, this.refresh()
+           }), FN))
```

#### 53. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L965-L1034` → after: `L1305-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1305-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1305-L1344) · [Before (L965-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L965-L1034)

```diff
-         return new gU(UU, jU)
-       }
-     }
- 
-     function QU(UU, jU) {
-       for (let eU of UU.pA)
-         if (eU.to > jU) throw new RangeError("Selection points outside of document")
-     }
-     let CU = 0;
-     class mU {
-       constructor(UU, jU, eU, nU, FU) {
-         this.combine = UU, this.compareInput = jU, this.compare = eU, this.isStatic = nU, this.id = CU++, this.default = UU([]), this.extensions = "function" == typeof FU ? FU(this) : FU
-       }
-       get reader() {
-         return this
-       }
- ... (54 more removed lines; see GitHub link above)
+         refresh() {
+           const Me = Ne.getState(),
+             qe = RN(Me),
+             Ye = this.view.state.field(ye),
+             te = qe !== Ye.runKey && null !== Ye.runKey ? this.view.state.doc : Ye.ran,
+             le = null === qe ? [] : uN(Me, ee, te.toString(), Pe);
+           qe === Ye.runKey && zN(le) === zN(Ye.notes) || this.view.dispatch({
+             effects: ZN.of({
+               runKey: qe,
+               notes: le
+             })
+           })
+         }
+       }, {
+         provide: ee => ke.i.IP.of((Pe => {
+           var Ne, Me;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1037` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1347) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1037)

```diff
-       }
+       })]
```

#### 55. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1041-L1044` → after: `L1352-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1352-L1354) · [Before (L1041-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1041-L1044)

```diff
-       if (UU.length != jU.length) return !1;
-       for (let nU = 0; nU < UU.length; nU++)
-         if (!eU(UU[nU], jU[nU])) return !1;
-       return !0
+       const Me = Ne || "\n",
+         qe = ee.getSourceFile(Pe);
+       (null === qe || void 0 === qe ? void 0 : qe.text) !== Me && (qe && ee.deleteFile(Pe), ee.createFile(Pe, Me))
```

#### 56. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1048-L1085` → after: `L1359-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1359-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1359-L1374) · [Before (L1048-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1048-L1085)

```diff
-       let eU = !1;
-       for (let nU of jU) 1 & wj(UU, nU) && (eU = !0);
-       return eU
-     }
- 
-     function xU(UU, jU, eU) {
-       let nU = eU.map((jU => UU[jU.id])),
-         FU = eU.map((UU => UU.type)),
-         OU = nU.filter((UU => !(1 & UU))),
-         pU = UU[jU.id] >> 1;
- 
-       function KU(UU) {
-         let eU = [];
-         for (let jU = 0; jU < nU.length; jU++) {
-           let OU = qj(UU, nU[jU]);
-           if (2 == FU[jU])
- ... (22 more removed lines; see GitHub link above)
+       let Ne;
+       const Me = new Map;
+       return qe => {
+         var ye, Ye, te;
+         null === (ye = Ne) || void 0 === ye || ye.disconnect(), Ne = new UN;
+         const le = Ne.whenVisible,
+           se = ee.languageService.getCompletionsAtPosition(Pe, qe.pos, {}),
+           Qe = ee.getSourceFile(Pe);
+         if (!se) return {
+           from: qe.pos,
+           options: []
+         };
+         let xe = null !== (Ye = null === (te = se.optionalReplacementSpan) || void 0 === te ? void 0 : te.start) && void 0 !== Ye ? Ye : qe.pos;
+         if (!se.optionalReplacementSpan) {
+           const ee = qe.state.doc.sliceString(0, qe.pos);
+           for (; xe > 0 && /[\w$]/.test(ee[xe - 1]);) xe--
```

#### 57. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1087-L1105` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1376) · [Before (L1087-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1087-L1105)

```diff
-       }
-     }
-     const vU = mU.define({
-       static: !0
-     });
-     class PU {
-       constructor(UU, jU, eU, nU, FU) {
-         this.id = UU, this.createF = jU, this.updateF = eU, this.compareF = nU, this.spec = FU, this.provides = void 0
-       }
-       static define(UU) {
-         let jU = new PU(CU++, UU.create, UU.update, UU.compare || ((UU, jU) => UU === jU), UU);
-         return UU.provide && (jU.provides = UU.provide(jU)), jU
-       }
-       create(UU) {
-         let jU = UU.facet(vU).find((UU => UU.field == this));
-         return ((null === jU || void 0 === jU ? void 0 : jU.create) || this.createF)(UU)
- ... (3 more removed lines; see GitHub link above)
+         const Re = se.entries.filter((ee => ee.kind !== he().ScriptElementKind.warning));
```

#### 58. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1107-L1117` → after: `L1378-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1378-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1378-L1412) · [Before (L1107-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1107-L1117)

```diff
-           create: UU => (UU.values[jU] = this.create(UU), 1),
-           update: (UU, eU) => {
-             let nU = UU.values[jU],
-               FU = this.updateF(nU, eU);
-             return this.compareF(nU, FU) ? 0 : (UU.values[jU] = FU, 1)
-           },
-           reconfigure: (UU, eU) => {
-             let nU, FU = UU.facet(vU),
-               OU = eU.facet(vU);
-             return (nU = FU.find((UU => UU.field == this))) && nU != OU.find((UU => UU.field == this)) ? (UU.values[jU] = nU.create(UU), 1) : null != eU.config.address[this.id] ? (UU.values[jU] = eU.field(this), 0) : (UU.values[jU] = this.create(UU), 1)
-           }
+           from: xe,
+           options: Re.map((Ne => {
+             var ye, Ye, te, se;
+             const Re = null !== (ye = null === (Ye = Ne.replacementSpan) || void 0 === Ye ? void 0 : Ye.start) && void 0 !== ye ? ye : xe,
+               Le = Ne.replacementSpan ? Ne.replacementSpan.start + Ne.replacementSpan.length : qe.pos,
+               me = null !== (te = Ne.insertText) && void 0 !== te ? te : Ne.name;
+             let ue;
+             const He = () => (ue || ee.getSourceFile(Pe) !== Qe || (ue = ee.languageService.getCompletionEntryDetails(Pe, qe.pos, Ne.name, {}, Ne.source, {}, Ne.data)), ue),
+               Xe = {
+                 label: Ne.name,
+                 info: () => {
+                   var ee;
+                   const Pe = he().displayPartsToString(null === (ee = He()) || void 0 === ee ? void 0 : ee.documentation);
+                   return Pe ? document.createTextNode(Pe) : null
+                 },
+                 apply: ee => {
+ ... (19 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1139-L1166` → after: `L1417-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1417-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1417-L1428) · [Before (L1139-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1139-L1166)

```diff
-       highest: nj(0),
-       high: nj(ej),
-       default: nj(jj),
-       low: nj(Uj),
-       lowest: nj(dU)
-     };
-     class Oj {
-       constructor(UU, jU) {
-         this.inner = UU, this.prec = jU
-       }
-     }
-     class pj {
-       of(UU) {
-         return new Kj(this, UU)
-       }
-       reconfigure(UU) {
- ... (12 more removed lines; see GitHub link above)
+       position: 80,
+       render(ee) {
+         const Pe = pN.get(ee);
+         if (!Pe) return null;
+         const Ne = document.createElement("span");
+         return Ne.className = "cm-completionDetail", Ne.textContent = Pe.knownType.get(Pe.typeKey) || "\xa0", Pe.whenVisible(Ne, (() => {
+           const ee = Pe.details();
+           if (ee) {
+             const Me = he().displayPartsToString(ee.displayParts);
+             Pe.knownType.set(Pe.typeKey, Me), Ne.textContent = Me || "\xa0"
+           }
+         })), Ne
```

#### 60. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1168` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1430) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1168)

```diff
-     }
+     };
```

#### 61. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1170-L1232` → after: `L1432-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1432-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1432-L1436) · [Before (L1170-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1170-L1232)

```diff
-       constructor(UU, jU, eU, nU, FU, OU) {
-         for (this.base = UU, this.compartments = jU, this.dynamicSlots = eU, this.address = nU, this.staticValues = FU, this.facets = OU, this.statusTemplate = []; this.statusTemplate.length < eU.length;) this.statusTemplate.push(0)
-       }
-       staticFacet(UU) {
-         let jU = this.address[UU.id];
-         return null == jU ? UU.default : this.staticValues[jU >> 1]
-       }
-       static resolve(UU, jU, eU) {
-         let nU = [],
-           FU = Object.create(null),
-           OU = new Map;
-         for (let uU of function(UU, jU, eU) {
-             let nU = [
-                 [],
-                 [],
-                 [],
- ... (47 more removed lines; see GitHub link above)
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ee => {
+           for (const Me of ee) {
+             var Pe, Ne;
+             if (Me.isIntersecting) null === (Pe = this.observer) || void 0 === Pe || Pe.unobserve(Me.target), null === (Ne = this.callbacks.get(Me.target)) || void 0 === Ne || Ne()
```

#### 62. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1238` → after: `L1442-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1442-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1442-L1456) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1238)

```diff
-     }
+       disconnect() {
+         var ee;
+         null === (ee = this.observer) || void 0 === ee || ee.disconnect()
+       }
+     }
+     var wN = Ne(1411);
+     const EN = new Set(["(", "{", "[", "<"]),
+       TN = new Set([")", "}", "]", ">"]),
+       oN = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
```

#### 63. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1240-L1249` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1458-L1459) · [Before (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1240-L1249)

```diff
-     function wj(UU, jU) {
-       if (1 & jU) return 2;
-       let eU = jU >> 1,
-         nU = UU.status[eU];
-       if (4 == nU) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & nU) return nU;
-       UU.status[eU] = 4;
-       let FU = UU.computeSlot(UU, UU.config.dynamicSlots[eU]);
-       return UU.status[eU] = 2 | FU
-     }
+     function gN(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
```

#### 64. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1251-L1309` → after: `L1461-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1461-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1461-L1472) · [Before (L1251-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1251-L1309)

```diff
-     function qj(UU, jU) {
-       return 1 & jU ? UU.config.staticValues[jU >> 1] : UU.values[jU >> 1]
-     }
-     const uj = mU.define(),
-       Aj = mU.define({
-         combine: UU => UU.some((UU => UU)),
-         static: !0
-       }),
-       lj = mU.define({
-         combine: UU => UU.length ? UU[0] : void 0,
-         static: !0
-       }),
-       Jj = mU.define(),
-       Wj = mU.define(),
-       aj = mU.define(),
-       zj = mU.define({
- ... (43 more removed lines; see GitHub link above)
+       function Ne(ee, Pe) {
+         let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Me = [];
+         for (const qe of ee) {
+           let ee;
+           ee = "punctuation" === qe.kind ? oN.text : "parameterName" === qe.kind ? oN.parameterName : Pe, Me.push({
+             str: qe.text,
+             style: {
+               color: ee,
+               opacity: Ne ? .5 : void 0
+             }
+           })
```

#### 65. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1313-L1355` → after: `L1476-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1476-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1476-L1482) · [Before (L1313-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1313-L1355)

```diff
-     }
-     Dj.reconfigure = Dj.define(), Dj.appendConfig = Dj.define();
-     class Rj {
-       constructor(UU, jU, eU, nU, FU, OU) {
-         this.startState = UU, this.changes = jU, this.selection = eU, this.effects = nU, this.annotations = FU, this.scrollIntoView = OU, this._doc = null, this._state = null, eU && QU(eU, jU.newLength), FU.some((UU => UU.type == Rj.time)) || (this.annotations = FU.concat(Rj.time … [truncated]
-       }
-       static create(UU, jU, eU, nU, FU, OU) {
-         return new Rj(UU, jU, eU, nU, FU, OU)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
- ... (27 more removed lines; see GitHub link above)
+       const Me = [];
+       if (Me.push(...Ne(ee.prefixDisplayParts, oN.text)), ee.parameters.length > 0) {
+         Me.push("\n");
+         for (let qe = 0; qe < ee.parameters.length; qe++) {
+           const ye = ee.parameters[qe];
+           Me.push("\t"), Me.push(...Ne(ye.displayParts, oN.parameter, null !== Pe && qe !== Pe)), Me.push("\n")
+         }
```

#### 66. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1359-L1368` → after: `L1494-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1494-L1495) · [Before (L1359-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1359-L1368)

```diff
-     function Sj(UU, jU, eU) {
-       var nU;
-       let FU, OU, pU;
-       return eU ? (FU = jU.changes, OU = rU.empty(jU.changes.length), pU = UU.changes.compose(jU.changes)) : (FU = jU.changes.map(UU.changes), OU = UU.changes.mapDesc(jU.changes, !0), pU = UU.changes.compose(FU)), {
-         changes: pU,
-         selection: jU.selection ? jU.selection.map(OU) : null === (nU = UU.selection) || void 0 === nU ? void 0 : nU.map(FU),
-         effects: Dj.mapEffects(UU.effects, FU).concat(Dj.mapEffects(jU.effects, OU)),
-         annotations: UU.annotations.length ? UU.annotations.concat(jU.annotations) : jU.annotations,
-         scrollIntoView: UU.scrollIntoView || jU.scrollIntoView
-       }
+     function IN(ee) {
+       return "/" + ee
```

#### 67. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1371-L1380` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1498-L1499) · [Before (L1371-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1371-L1380)

```diff
-     function cj(UU, jU, eU) {
-       let nU = jU.selection,
-         FU = oj(jU.annotations);
-       return jU.userEvent && (FU = FU.concat(Rj.userEvent.of(jU.userEvent))), {
-         changes: jU.changes instanceof rU ? jU.changes : rU.of(jU.changes || [], eU, UU.facet(lj)),
-         selection: nU && (nU instanceof gU ? nU : gU.single(nU.anchor, nU.head)),
-         effects: oj(jU.effects),
-         annotations: FU,
-         scrollIntoView: !!jU.scrollIntoView
-       }
+     function iN(ee) {
+       return !!ee && ((0, Fe.r)(ee) || (0, Fe.n)(ee))
```

#### 68. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1384-L1389` → after: `L1503-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1503-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1503-L1510) · [Before (L1384-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1384-L1389)

```diff
-       let nU = cj(UU, jU.length ? jU[0] : {}, UU.doc.length);
-       jU.length && !1 === jU[0].filter && (eU = !1);
-       for (let OU = 1; OU < jU.length; OU++) {
-         !1 === jU[OU].filter && (eU = !1);
-         let FU = !!jU[OU].sequential;
-         nU = Sj(nU, cj(UU, jU[OU], FU ? nU.changes.newLength : UU.doc.length), FU)
+       return () => {
+         let Me = [...Pe.languageService.getSemanticDiagnostics(Ne), ...Pe.languageService.getSyntacticDiagnostics(Ne)];
+         return Me = Me.filter((ee => !(0, je.B)(ee.start) && !(0, je.B)(ee.length) && !rN.has(ee.code))), ee || (Me = Me.filter((ee => !BN.has(ee.code)))), Me.map((ee => ({
+           from: ee.start,
+           to: ee.start + ee.length,
+           message: "string" === typeof ee.messageText ? ee.messageText : ee.messageText.messageText,
+           severity: CN.has(ee.code) ? "warning" : "error"
+         })))
```

#### 69. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1446-L1635` → after: `L1516-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1516-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1516-L1528) · [Before (L1446-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1446-L1635)

```diff
-         if (!/\S/.test(jU)) return Ej.Space;
-         if (function(UU) {
-             if (Zj) return Zj.test(UU);
-             for (let jU = 0; jU < UU.length; jU++) {
-               let eU = UU[jU];
-               if (/\w/.test(eU) || eU > "\x80" && (eU.toUpperCase() != eU.toLowerCase() || Bj.test(eU))) return !0
-             }
-             return !1
-           }(jU)) return Ej.Word;
-         for (let eU = 0; eU < UU.length; eU++)
-           if (jU.indexOf(UU[eU]) > -1) return Ej.Word;
-         return Ej.Other
-       }
-     }
-     class Yj {
-       constructor(UU, jU, eU, nU, FU, OU) {
- ... (174 more removed lines; see GitHub link above)
+         const Ne = document.createElement("div");
+         Ne.className = "CodeEditorTooltip";
+         let Me = !1;
+         return queueMicrotask((() => {
+           Me || (te.render((0, wN.jsx)(Re.b, {
+             text: ee
+           }), Ne), Pe.requestMeasure())
+         })), {
+           dom: Ne,
+           destroy() {
+             Me = !0, queueMicrotask((() => {
+               te.unmountComponentAtNode(Ne)
+             }))
```

#### 70. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1660-L1669` → after: `L1534-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1534-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1534-L1553) · [Before (L1660-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1660-L1669)

```diff
-     function hj(UU, jU) {
-       return UU == jU || UU.constructor == jU.constructor && UU.eq(jU)
-     }
-     Gj.prototype.startSide = Gj.prototype.endSide = 0, Gj.prototype.point = !1, Gj.prototype.mapMode = BU.TrackDel;
-     class Vj {
-       constructor(UU, jU, eU) {
-         this.from = UU, this.to = jU, this.value = eU
-       }
-       static create(UU, jU, eU) {
-         return new Vj(UU, jU, eU)
+     function aN(ee, Pe, Ne) {
+       return Me => {
+         var qe;
+         if (!Pe) return [];
+         const ye = null === (qe = Me.selection.FR[0]) || void 0 === qe ? void 0 : qe.head;
+         if (void 0 === ye) return [];
+         const Ye = ee.languageService.getSignatureHelpItems(Ne, ye, {});
+         if (!Ye || !Ye.items.length) return [];
+         const te = Ye.applicableSpan.start - Ye.items[0].prefixDisplayParts.map((ee => ee.text)).join("").length,
+           le = Ye.applicableSpan.start,
+           se = Me.doc.lineAt(ye),
+           Qe = se.from,
+           xe = Math.min(se.to, ye);
+         let Re, Le;
+         return te < Qe ? (Re = Qe, Le = xe) : (Re = te, Le = le), [{
+           pos: Re,
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1674-L1717` → after: `L1558-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1558-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1558-L1595) · [Before (L1674-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1674-L1717)

```diff
-       return UU.from - jU.from || UU.value.startSide - jU.value.startSide
-     }
-     class ij {
-       constructor(UU, jU, eU, nU) {
-         this.from = UU, this.to = jU, this.value = eU, this.ReU = nU
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(UU, jU, eU) {
-         let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           FU = eU ? this.to : this.from;
-         for (let OU = nU, pU = FU.length;;) {
-           if (OU == pU) return OU;
-           let nU = OU + pU >> 1,
-             KU = FU[nU] - UU || (eU ? this.value[nU].endSide : this.value[nU].startSide) - jU;
- ... (28 more removed lines; see GitHub link above)
+       return (Ne, Me, qe) => {
+         const ye = ee.languageService.getQuickInfoAtPosition(Pe, Me);
+         if (!ye) return [];
+         const Ye = ye.textSpan.start,
+           te = ye.textSpan.start + ye.textSpan.length;
+         if (Me < Ye || Me >= te) return [];
+         if (ye.kind === he().ScriptElementKind.memberFunctionElement || ye.kind === he().ScriptElementKind.variableElement && "declare" === ye.kindModifiers) {
+           const ee = ye.displayParts.findIndex((ee => "space" === ee.kind)); - 1 !== ee && (ye.displayParts = ye.displayParts.slice(ee));
+           const Pe = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+             },
+             Ne = ye.displayParts.findIndex((ee => "punctuation" === ee.kind && "(" === ee.text)); - 1 !== Ne && (Pe.prefixDisplayParts = ye.displayParts.slice(0, Ne + 1), ye.displayParts = ye.displayParts.slice(Ne + 1));
+           const Me = ye.displayParts.findLastIndex((ee => "punctuation" === ee.kind && ")" === ee.text)); - 1 !== Me && (Pe.suffixDisplayParts = ye.displayParts.slice(Me), ye.displayParts = ye.displayParts.slice(0, Me));
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1719-L1781` → after: `L1597-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1597-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1597-L1601) · [Before (L1719-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1719-L1781)

```diff
-       }
-     }
-     class gj {
-       constructor(UU, jU, eU, nU) {
-         this.chunkPos = UU, this.chunk = jU, this.nextLayer = eU, this.ReU = nU
-       }
-       static create(UU, jU, eU, nU) {
-         return new gj(UU, jU, eU, nU)
-       }
-       get length() {
-         let UU = this.chunk.length - 1;
-         return UU < 0 ? 0 : Math.max(this.chunkEnd(UU), this.nextLayer.length)
-       }
-       get size() {
-         if (this.isEmpty) return 0;
-         let UU = this.nextLayer.size;
- ... (47 more removed lines; see GitHub link above)
+         const le = [];
+         for (const ee of ye.displayParts) le.push({
+           str: ee.text,
+           style: {
+             color: oN.text
```

#### 73. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L1784-L2003` → after: `L1613-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1613-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1613-L1618) · [Before (L1784-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L1784-L2003)

```diff
-         let FU = this.nextLayer.map(UU);
-         return 0 == jU.length ? FU : new gj(eU, jU, FU || gj.empty, nU)
-       }
-       between(UU, jU, eU) {
-         if (!this.isEmpty) {
-           for (let nU = 0; nU < this.chunk.length; nU++) {
-             let FU = this.chunkPos[nU],
-               OU = this.chunk[nU];
-             if (jU >= FU && UU <= FU + OU.length && !1 === OU.between(FU, UU - FU, jU - FU, eU)) return
-           }
-           this.nextLayer.between(UU, jU, eU)
-         }
-       }
-       iter() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return kj.from([this]).goto(UU)
- ... (204 more removed lines; see GitHub link above)
+         return [{
+           pos: Ye,
+           end: te,
+           above: !0,
+           create: cN(le)
+         }]
```

#### 74. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2007-L2051` → after: `L1648-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1648-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1648-L1709) · [Before (L2007-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L2007-L2051)

```diff
-     function sj(UU, jU) {
-       for (let eU = UU[jU];;) {
-         let nU = 1 + (jU << 1);
-         if (nU >= UU.length) break;
-         let FU = UU[nU];
-         if (nU + 1 < UU.length && FU.compare(UU[nU + 1]) >= 0 && (FU = UU[nU + 1], nU++), eU.compare(FU) < 0) break;
-         UU[nU] = eU, UU[jU] = FU, jU = nU
-       }
-     }
-     class bj {
-       constructor(UU, jU, eU) {
-         this.LeU = eU, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = kj.from(UU, jU, eU)
-       }
-       goto(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(UU, jU), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = UU, this.endSide = jU, this.openStart = -1, this.next(), this
- ... (29 more removed lines; see GitHub link above)
+     function MM(ee) {
+       let {
+         isLobbyCode: Pe,
+         code: Ne,
+         onChange: te,
+         canEditCode: Re,
+         setTemporaryMessage: me,
+         onEscape: je,
+         showTooltips: Ce,
+         lightMode: fe,
+         collabState: ie,
+         onRemoteDocChange: Oe,
+         files: ce,
+         activePath: ae,
+         pluginName: eP,
+         pluginFile: PP,
+ ... (46 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2053-L2057` → after: `L1711-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1711-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1711-L1718) · [Before (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L2053-L2057)

```diff
-             this.removeActive(nU), eU && vj(eU, nU)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+           }, ye = new Map, Ye = [];
+           if (ee) {
+             const ee = null !== Pe && void 0 !== Pe ? Pe : {
+               [Ve.c]: Ne || "\n"
+             };
+             for (const [Pe, Ne] of Object.entries(ee)) {
+               const ee = IN(Pe);
+               ye.set(ee, Ne || "\n"), Ye.push(ee)
```
