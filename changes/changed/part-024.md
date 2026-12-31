# Changed — Bundle Modifications Report (Part 024 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `24 / 104` (**370** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (1243 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 443. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L5858` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L5958) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L5858)

```diff
-       cm = Qm(9932),
+       hU = aU(10111),
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L5860-L5869` → after: `L5960-L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L5960-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L5960-L5969) · [Before (L5860-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L5860-L5869)

```diff
-       ym = Qm(8824),
-       em = Qm(10077),
-       Fm = Qm(9836),
-       bm = Qm(9686),
-       Vm = Qm(10004),
-       Dm = Qm(9946),
-       um = Qm(8902),
-       Pm = Qm(9174),
-       tm = Qm(9694),
-       Jm = Qm(9863),
+       vU = aU(8964),
+       AU = aU(10273),
+       nU = aU(10016),
+       MU = aU(9868),
+       KU = aU(10193),
+       VU = aU(10120),
+       bU = aU(9051),
+       CU = aU(9306),
+       rU = aU(9882),
+       TU = aU(10046),
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L5883-L5891` → after: `L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L5983) · [Before (L5883-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L5883-L5891)

```diff
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if (Object.prototype.hasOwnProperty.call(mm, am)) {
-             if (xm.indexOf(am) >= 0) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
+       var aU, EU, cU = RU(UU, pU);
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L5933-L5938` → after: `L6035-L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6035-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6035-L6043) · [Before (L5933-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L5933-L5938)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return sm(mm)
-       }(mm) || function(mm) {
-         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
-       }(mm) || function(mm, xm) {
-         if (!mm) return;
+       return uU(UU) || BU(UU) || zU(UU) || xU()
+     }
+ 
+     function xU() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function zU(UU, pU) {
+       if (UU) {
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L5941-L5946` → after: `L6046-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6046-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6046-L6055) · [Before (L5941-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L5941-L5946)

```diff
-         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
-         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
-         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return sm(mm, xm)
-       }(mm) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? YU(UU, pU) : void 0
+       }
+     }
+ 
+     function BU(UU) {
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+     }
+ 
+     function uU(UU) {
+       if (Array.isArray(UU)) return YU(UU)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L5962-L5971` → after: `L6075-L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6075-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6075-L6083) · [Before (L5962-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L5962-L5971)

```diff
-     function fm(mm, xm, Qm) {
-       return xm = Um(xm),
-         function(mm, xm) {
-           if (xm && ("object" === km(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, hm() ? Reflect.construct(xm, Qm || [], Um(mm).constructor) : xm.apply(mm, Qm))
+     function GU(UU, pU) {
+       if (pU && ("object" === qU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return SU(UU)
+     }
+ 
+     function SU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6005-L6015` → after: `L6130-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6130-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6130-L6142) · [Before (L6005-L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6005-L6015)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != km(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != km(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == km(xm) ? xm : xm + ""
+       var pU = yU(UU, "string");
+       return "symbol" == qU(pU) ? pU : pU + ""
+     }
+ 
+     function yU(UU, pU) {
+       if ("object" != qU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != qU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6019-L6022` → after: `L6146-L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6146-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6146-L6147) · [Before (L6019-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6019-L6022)

```diff
-         var mm;
-         ! function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm);
+         var UU, aU, EU, cU;
+         NU(this, pU);
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6024` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6149) · [Before (L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6024)

```diff
-         return wm(mm = fm(this, xm, [].concat(am)), "state", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = jU(EU), tU(UU = GU(aU, iU() ? Reflect.construct(EU, cU || [], jU(aU).constructor) : EU.apply(aU, cU)), "state", {
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6042` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6167) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6042)

```diff
-         })), wm(mm, "id", (0, um.L)("recharts-line-")), wm(mm, "pathRef", (function(xm) {
+         })), tU(UU, "id", (0, bU.G)("recharts-line-")), tU(UU, "pathRef", (function(pU) {
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6054-L6065` → after: `L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6179) · [Before (L6054-L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6054-L6065)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && Nm(mm, xm)
-       }(xm, mm), Qm = xm, Om = [{
+       return eU(pU, UU), aU = pU, XU = [{
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6105` → after: `L6219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6219) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6105)

```diff
-             cm = (0, Pm.h)(Ym, Dm.d);
+             hU = (0, CU.g)(sU, VU.e);
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6112` → after: `L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6226) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6112)

```diff
-                 errorVal: (0, Jm._)(mm.payload, xm)
+                 errorVal: (0, TU.jb)(UU.payload, pU)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6118` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6232) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6118)

```diff
-           return am.createElement(bm.b, ym, cm.map((function(mm) {
+           return EU.createElement(MU.e, vU, hU.map((function(UU) {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6137-L6138` → after: `L6251-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6251-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6251-L6252) · [Before (L6137-L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6137-L6138)

```diff
-             cm = (0, Pm.d)(this.props, !1),
-             Km = (0, Pm.d)(nm, !0),
+             hU = (0, CU.c)(this.props, !1),
+             DU = (0, CU.c)(dU, !0),
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6157` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6271) · [Before (L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6157)

```diff
-           return am.createElement(bm.b, Sm({
+           return EU.createElement(MU.e, FU({
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6170` → after: `L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6284) · [Before (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6170)

```diff
-             Km = rm(rm(rm({}, (0, Pm.d)(cm, !0)), {}, {
+             DU = IU(IU(IU({}, (0, CU.c)(hU, !0)), {}, {
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6202-L6203` → after: `L6316-L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6316-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6316-L6317) · [Before (L6202-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6202-L6203)

```diff
-           return am.createElement(Xm.d, {
-             yy: cm,
+           return EU.createElement(cU.c, {
+             nA: hU,
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6224-L6225` → after: `L6338-L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6338-L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6338-L6339) · [Before (L6224-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6224-L6225)

```diff
-                       nm = (0, um.u)(am.x, mm.x),
-                       gm = (0, um.u)(am.y, mm.y);
+                       dU = (0, bU.s)(EU.x, UU.x),
+                       HU = (0, bU.s)(EU.y, UU.y);
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6232-L6233` → after: `L6346-L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6346-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6346-L6347) · [Before (L6232-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6232-L6233)

```diff
-                     var Ym = (0, um.u)(2 * bm, mm.x),
-                       cm = (0, um.u)(Vm / 2, mm.y);
+                     var sU = (0, bU.s)(2 * MU, UU.x),
+                       hU = (0, bU.s)(KU / 2, UU.y);
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6246` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6360) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6246)

```diff
-             var cm, Km = (0, um.u)(0, tm)(Xm);
+             var hU, DU = (0, bU.s)(0, rU)(cU);
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6288` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6402) · [Before (L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6288)

```diff
-             Zm = (0, ym.e)("recharts-line", nm),
+             WU = (0, vU.d)("recharts-line", dU),
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6293` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6407) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6293)

```diff
-             rm = null !== (mm = (0, Pm.d)(Xm, !1)) && void 0 !== mm ? mm : {
+             PU = null !== (UU = (0, CU.c)(cU, !1)) && void 0 !== UU ? UU : {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6301` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6415) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6301)

```diff
-             hm = ((0, Pm.r)(Xm) ? Xm : {}).clipDot,
+             BU = ((0, CU.q)(cU) ? cU : {}).clipDot,
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6304` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6418) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6304)

```diff
-           return am.createElement(bm.b, {
+           return EU.createElement(MU.e, {
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6309-L6312` → after: `L6423-L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6423-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6423-L6426) · [Before (L6309-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6309-L6312)

```diff
-             x: km ? em : em - Fm / 2,
-             y: om ? Km : Km - Dm / 2,
-             width: km ? Fm : 2 * Fm,
-             height: om ? Dm : 2 * Dm
+             x: qU ? AU : AU - nU / 2,
+             y: lU ? DU : DU - VU / 2,
+             width: qU ? nU : 2 * nU,
+             height: lU ? VU : 2 * VU
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6320` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6434) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6320)

```diff
-           }))) : null, !Am && this.renderCurve(Sm, Tm), this.renderErrorBar(Sm, Tm), (Am || Xm) && this.renderDots(Sm, Um, Tm), (!um || Jm) && Vm.e.renderCallByParent(this.props, Om))
+           }))) : null, !fU && this.renderCurve(RU, FU), this.renderErrorBar(RU, FU), (fU || cU) && this.renderDots(RU, uU, FU), (!bU || TU) && KU.b.renderCallByParent(this.props, XU))
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6348-L6349` → after: `L6462-L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6462-L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6462-L6463) · [Before (L6348-L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6348-L6349)

```diff
-               gm = (0, ym.e)("recharts-line-dot", "boolean" !== typeof mm ? mm.className : "");
-             Qm = am.createElement(Fm.d, Sm({
+               HU = (0, vU.d)("recharts-line-dot", "boolean" !== typeof UU ? UU.className : "");
+             aU = EU.createElement(nU.e, FU({
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6373` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6487) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6373)

```diff
-       isAnimationActive: !tm.c.isSsr,
+       isAnimationActive: !rU.b.isSsr,
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6393` → after: `L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6507) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6393)

```diff
-           var cm = (0, Jm._)(mm, nm);
+           var hU = (0, TU.jb)(UU, dU);
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6395` → after: `L6509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6509) · [Before (L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6395)

```diff
-             x: (0, Jm.B)({
+             x: (0, TU.E)({
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6407` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6521) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6407)

```diff
-             y: (0, Jm.B)({
+             y: (0, TU.E)({
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6422` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6536) · [Before (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6422)

```diff
-   10036: (mm, xm, Qm) => {
+   10239: (UU, pU, aU) => {
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6426-L6427` → after: `L6540-L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6540-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6540-L6541) · [Before (L6426-L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6426-L6427)

```diff
-     var am = Qm(54),
-       Xm = Qm(8999),
+     var EU = aU(76),
+       cU = aU(9141),
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6429` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6543) · [Before (L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6429)

```diff
-       nm = Qm(10040),
+       dU = aU(10243),
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6431-L6439` → after: `L6545-L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6545-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6545-L6553) · [Before (L6431-L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6431-L6439)

```diff
-       Ym = Qm(8824),
-       cm = Qm(9686),
-       Km = Qm(9960),
-       ym = Qm(9967),
-       em = Qm(8902),
-       Fm = Qm(9970),
-       bm = Qm(9165),
-       Vm = Qm(9174),
-       Dm = Qm(10046);
+       sU = aU(8964),
+       hU = aU(9868),
+       DU = aU(10141),
+       vU = aU(10158),
+       AU = aU(9051),
+       nU = aU(10160),
+       MU = aU(9297),
+       KU = aU(9306),
+       VU = aU(10254);
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6456-L6465` → after: `L6574-L6582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6574-L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6574-L6582) · [Before (L6456-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6456-L6465)

```diff
-     function tm(mm, xm, Qm) {
-       return xm = Am(xm),
-         function(mm, xm) {
-           if (xm && ("object" === um(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, Jm() ? Reflect.construct(xm, Qm || [], Am(mm).constructor) : xm.apply(mm, Qm))
+     function TU(UU, pU) {
+       if (pU && ("object" === bU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return fU(UU)
+     }
+ 
+     function fU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6522-L6532` → after: `L6652-L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6652-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6652-L6653) · [Before (L6522-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6522-L6532)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != um(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != um(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == um(xm) ? xm : xm + ""
+       var pU = xU(UU, "string");
+       return "symbol" == bU(pU) ? pU : pU + ""
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6536-L6562` → after: `L6657-L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6657-L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6657-L6672) · [Before (L6536-L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6536-L6562)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return mm
-       }(mm) || function(mm, xm) {
-         var Qm = null == mm ? null : "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
-         if (null != Qm) {
-           var am, Xm, Om, nm, gm = [],
-             Ym = !0,
-             cm = !1;
-           try {
-             if (Om = (Qm = Qm.call(mm)).next, 0 === xm) {
-               if (Object(Qm) !== Qm) return;
-               Ym = !1
-             } else
-               for (; !(Ym = (am = Om.call(Qm)).done) && (gm.push(am.value), gm.length !== xm); Ym = !0);
-           } catch (mm) {
-             cm = !0, Xm = mm
- ... (11 more removed lines; see GitHub link above)
+       if ("object" != bU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != bU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ 
+     function zU() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function BU(UU, pU) {
+       if (UU) {
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6565-L6570` → after: `L6675-L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6675-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6675-L6676) · [Before (L6565-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6565-L6570)

```diff
-         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
-         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
-         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return dm(mm, xm)
-       }(mm, xm) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? uU(UU, pU) : void 0
+       }
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6588-L6604` → after: `L6723-L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6723-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6723-L6728) · [Before (L6588-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6588-L6604)

```diff
- 
-     function Gm(mm) {
-       var xm = mm.x,
-         Qm = mm.y,
-         Xm = mm.segment,
-         nm = mm.xAxisId,
-         um = mm.yAxisId,
-         Pm = mm.shape,
-         tm = mm.className,
-         Jm = mm.alwaysShow,
-         Am = (0, Dm.o)(),
-         Zm = (0, Dm.w)(nm),
-         km = (0, Dm.A)(um),
-         Sm = (0, Dm.t)();
-       if (!Am || !Sm) return null;
-       (0, bm.c)(void 0 === Jm, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
- ... (1 more removed lines; see GitHub link above)
+     var GU = function(UU, pU) {
+         return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : XU()(UU) ? UU(pU) : EU.createElement("line", LU({}, pU, {
+           className: "recharts-reference-line-line"
+         }))
+       },
+       SU = function(UU, pU, aU, EU, cU, XU, dU, sU, hU) {
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6650-L6653` → after: `L6774-L6798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6774-L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6774-L6798) · [Before (L6650-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6650-L6653)

```diff
-       }((0, Fm.e)({
-         x: Zm.scale,
-         y: km.scale
-       }), (0, em.A)(xm), (0, em.A)(Qm), Xm && 2 === Xm.length, Sm, mm.position, Zm.orientation, km.orientation, mm);
+       };
+ 
+     function iU(UU) {
+       var pU = UU.x,
+         aU = UU.y,
+         cU = UU.segment,
+         XU = UU.xAxisId,
+         dU = UU.yAxisId,
+         HU = UU.shape,
+         bU = UU.className,
+         CU = UU.alwaysShow,
+         rU = (0, VU.p)(),
+         TU = (0, VU.v)(XU),
+         fU = (0, VU.x)(dU),
+         WU = (0, VU.t)();
+       if (!rU || !WU) return null;
+ ... (9 more added lines; see GitHub link above)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6655` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6800) · [Before (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6655)

```diff
-       var dm = rm(Tm, 2),
+       var ZU, xU, uU = (xU = 2, NU(ZU = IU) || YU(ZU, xU) || BU(ZU, xU) || zU()),
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6664` → after: `L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6809) · [Before (L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6664)

```diff
-         }, (0, Vm.d)(mm, !0)), {}, {
+         }, (0, KU.c)(UU, !0)), {}, {
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6670-L6676` → after: `L6815-L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6815-L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6815-L6817) · [Before (L6670-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6670-L6676)

```diff
-       return am.createElement(cm.b, {
-         className: (0, Ym.e)("recharts-reference-line", tm)
-       }, function(mm, xm) {
-         return am.isValidElement(mm) ? am.cloneElement(mm, xm) : Om()(mm) ? mm(xm) : am.createElement("line", sm({}, xm, {
-           className: "recharts-reference-line-line"
-         }))
-       }(Pm, Im), Km.c.renderCallByParent(mm, (0, Fm.k)({
+       return EU.createElement(hU.e, {
+         className: (0, sU.d)("recharts-reference-line", bU)
+       }, GU(HU, JU), DU.d.renderCallByParent(UU, (0, nU.h)({
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6685-L6687` → after: `L6826-L6827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6826-L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6826-L6827) · [Before (L6685-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6685-L6687)

```diff
-         return function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm), tm(this, xm, arguments)
+         return CU(this, pU), UU = this, EU = arguments, aU = qU(aU = pU), TU(UU, WU() ? Reflect.construct(aU, EU || [], qU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6689-L6700` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6829) · [Before (L6689-L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6689-L6700)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && Zm(mm, xm)
-       }(xm, mm), Qm = xm, (Xm = [{
+       return lU(pU, UU), aU = pU, (cU = [{
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6722` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6851) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6722)

```diff
-   10098: (mm, xm, Qm) => {
+   10284: (UU, pU, aU) => {
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6724` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6853) · [Before (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6724)

```diff
-       b: () => Pm
+       c: () => WU
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6726-L6730` → after: `L6855-L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6855-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6855-L6859) · [Before (L6726-L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6726-L6730)

```diff
-     var am = Qm(54),
-       Xm = Qm(8824),
-       Om = Qm(10046),
-       nm = Qm(10104),
-       gm = Qm(9863);
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(10254),
+       dU = aU(10288),
+       HU = aU(10046);
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6741-L6742` → after: `L6870-L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6870-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6870-L6875) · [Before (L6741-L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6741-L6742)

```diff
-       for (var Qm = 0; Qm < xm.length; Qm++) {
-         var am = xm[Qm];
+       if (!(UU instanceof pU)) throw new TypeError("Cannot call a class as a function")
+     }
+ 
+     function DU(UU, pU) {
+       for (var aU = 0; aU < pU.length; aU++) {
+         var EU = pU[aU];
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6747-L6756` → after: `L6880-L6888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6880-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6880-L6888) · [Before (L6747-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6747-L6756)

```diff
-     function Km(mm, xm, Qm) {
-       return xm = em(xm),
-         function(mm, xm) {
-           if (xm && ("object" === Ym(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, ym() ? Reflect.construct(xm, Qm || [], em(mm).constructor) : xm.apply(mm, Qm))
+     function vU(UU, pU) {
+       if (pU && ("object" === sU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return AU(UU)
+     }
+ 
+     function AU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6790-L6800` → after: `L6935-L6947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6935-L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6935-L6947) · [Before (L6790-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6790-L6800)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != Ym(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != Ym(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == Ym(xm) ? xm : xm + ""
+       var pU = rU(UU, "string");
+       return "symbol" == sU(pU) ? pU : pU + ""
+     }
+ 
+     function rU(UU, pU) {
+       if ("object" != sU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != sU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6815` → after: `L6962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6962) · [Before (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6815)

```diff
-         Qm = (0, Om.k)(),
+         aU = (0, XU.m)(),
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6817` → after: `L6964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6964) · [Before (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6817)

```diff
-         cm = (0, Om.w)(xm);
+         hU = (0, XU.v)(pU);
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6819` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6966) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6819)

```diff
-         className: (0, Xm.e)("recharts-".concat(cm.axisType, " ").concat(cm.axisType), cm.className),
+         className: (0, cU.d)("recharts-".concat(hU.axisType, " ").concat(hU.axisType), hU.className),
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6827` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6974) · [Before (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6827)

```diff
-           return (0, gm.U)(mm, !0)
+           return (0, HU.cb)(UU, !0)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6833-L6835` → after: `L6980-L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6980-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6980-L6981) · [Before (L6833-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6833-L6835)

```diff
-         return function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm), Km(this, xm, arguments)
+         return hU(this, pU), UU = this, EU = arguments, aU = MU(aU = pU), vU(UU, nU() ? Reflect.construct(aU, EU || [], MU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6837-L6848` → after: `L6983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L6983) · [Before (L6837-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6837-L6848)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && Fm(mm, xm)
-       }(xm, mm), Qm = xm, (Xm = [{
+       return KU(pU, UU), aU = pU, (cU = [{
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6878` → after: `L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7013) · [Before (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6878)

```diff
-   10111: (mm, xm, Qm) => {
+   10298: (UU, pU, aU) => {
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6880` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7015) · [Before (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6880)

```diff
-       d: () => Pm
+       b: () => WU
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6882-L6886` → after: `L7017-L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7017-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7017-L7021) · [Before (L6882-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6882-L6886)

```diff
-     var am = Qm(54),
-       Xm = Qm(8824),
-       Om = Qm(10046),
-       nm = Qm(10104),
-       gm = Qm(9863);
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(10254),
+       dU = aU(10288),
+       HU = aU(10046);
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6903-L6912` → after: `L7042-L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7042-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7042-L7050) · [Before (L6903-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6903-L6912)

```diff
-     function Km(mm, xm, Qm) {
-       return xm = em(xm),
-         function(mm, xm) {
-           if (xm && ("object" === Ym(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, ym() ? Reflect.construct(xm, Qm || [], em(mm).constructor) : xm.apply(mm, Qm))
+     function vU(UU, pU) {
+       if (pU && ("object" === sU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return AU(UU)
+     }
+ 
+     function AU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6946-L6956` → after: `L7097-L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7097-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7097-L7109) · [Before (L6946-L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6946-L6956)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != Ym(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != Ym(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == Ym(xm) ? xm : xm + ""
+       var pU = rU(UU, "string");
+       return "symbol" == sU(pU) ? pU : pU + ""
+     }
+ 
+     function rU(UU, pU) {
+       if ("object" != sU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != sU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6970` → after: `L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7123) · [Before (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6970)

```diff
-           Qm = (0, Om.k)(),
+           aU = (0, XU.m)(),
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6972` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7125) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6972)

```diff
-           cm = (0, Om.A)(xm);
+           hU = (0, XU.x)(pU);
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6974` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7127) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6974)

```diff
-           className: (0, Xm.e)("recharts-".concat(cm.axisType, " ").concat(cm.axisType), cm.className),
+           className: (0, cU.d)("recharts-".concat(hU.axisType, " ").concat(hU.axisType), hU.className),
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6982` → after: `L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7135) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6982)

```diff
-             return (0, gm.U)(mm, !0)
+             return (0, HU.cb)(UU, !0)
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6988-L6990` → after: `L7141-L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7141-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7141-L7142) · [Before (L6988-L6990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6988-L6990)

```diff
-           return function(mm, xm) {
-             if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-           }(this, xm), Km(this, xm, arguments)
+           return hU(this, pU), UU = this, EU = arguments, aU = MU(aU = pU), vU(UU, nU() ? Reflect.construct(aU, EU || [], MU(UU).constructor) : aU.apply(UU, EU));
+           var UU, aU, EU
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6992-L7003` → after: `L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7144) · [Before (L6992-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L6992-L7003)

```diff
-         return function(mm, xm) {
-           if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-           mm.prototype = Object.create(xm && xm.prototype, {
-             constructor: {
-               value: mm,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(mm, "prototype", {
-             writable: !1
-           }), xm && Fm(mm, xm)
-         }(xm, mm), Qm = xm, (Xm = [{
+         return KU(pU, UU), aU = pU, (cU = [{
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7033` → after: `L7174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7174) · [Before (L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7033)

```diff
-   10106: (mm, xm, Qm) => {
+   10292: (UU, pU, aU) => {
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7035` → after: `L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7176) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7035)

```diff
-       d: () => Vm
+       b: () => qU
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7037` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7178) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7037)

```diff
-     var am = Qm(8999),
+     var EU = aU(9141),
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7039-L7042` → after: `L7180-L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7180-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7180-L7183) · [Before (L7039-L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7039-L7042)

```diff
-       Om = Qm(8902),
-       nm = Qm(9861),
-       gm = Qm(9694),
-       Ym = Qm(9970);
+       XU = aU(9051),
+       dU = aU(10038),
+       HU = aU(9882),
+       sU = aU(10160);
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7092-L7104` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7278) · [Before (L7092-L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7092-L7104)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm, xm) {
-           if ("object" != ym(mm) || !mm) return mm;
-           var Qm = mm[Symbol.toPrimitive];
-           if (void 0 !== Qm) {
-             var am = Qm.call(mm, xm || "default");
-             if ("object" != ym(am)) return am;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === xm ? String : Number)(mm)
-         }(mm, "string");
-         return "symbol" == ym(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+       return (pU = rU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7113` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7361) · [Before (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7113)

```diff
-       var am = mm.Py,
+       var EU = UU.rA,
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7123-L7127` → after: `L7371-L7372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7371-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7371-L7372) · [Before (L7123-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7123-L7127)

```diff
-       if ((0, Om.C)(Dm) || gm.c.isSsr) return function(mm, xm) {
-         return cm(mm, xm + 1)
-       }(ym, "number" === typeof Dm && (0, Om.C)(Dm) ? Dm : 0);
-       var Jm = [],
-         Am = "top" === Vm || "bottom" === Vm ? "width" : "height",
+       if ((0, XU.y)(VU) || HU.b.isSsr) return nU(sU, "number" === typeof VU && (0, XU.y)(VU) ? VU : 0);
+       var TU = "top" === KU || "bottom" === KU ? "width" : "height",
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7137-L7143` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7382) · [Before (L7137-L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7137-L7143)

```diff
-           return "width" === Am ? function(mm, xm, Qm) {
-             var am = {
-               width: mm.width + xm.width,
-               height: mm.height + xm.height
-             };
-             return (0, Ym.i)(am, Qm)
-           }((0, nm.g)(Om, {
+           return "width" === TU ? DU((0, dU.g)(XU, {
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7151-L7236` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7390-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7390-L7392) · [Before (L7151-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7151-L7236)

```diff
-         om = ym.length >= 2 ? (0, Om.J)(ym[1].coordinate - ym[0].coordinate) : 1,
-         Sm = function(mm, xm, Qm) {
-           var am = "width" === Qm,
-             Xm = mm.x,
-             Om = mm.y,
-             nm = mm.width,
-             gm = mm.height;
-           return 1 === xm ? {
-             start: am ? Xm : Om,
-             end: am ? Xm + nm : Om + gm
-           } : {
-             start: am ? Xm + nm : Om + gm,
-             end: am ? Xm : Om
-           }
-         }(em, om, Am);
-       return "equidistantPreserveStart" === Dm ? function(mm, xm, Qm, am, Xm) {
- ... (70 more removed lines; see GitHub link above)
+         RU = sU.length >= 2 ? (0, XU.D)(sU[1].coordinate - sU[0].coordinate) : 1,
+         FU = vU(hU, RU, TU);
+       return "equidistantPreserveStart" === VU ? MU(RU, FU, lU, sU, AU) : ("preserveStart" === VU || "preserveStartEnd" === VU ? WU(RU, FU, lU, sU, AU, "preserveStartEnd" === VU) : fU(RU, FU, lU, sU, AU)).filter((function(UU) {
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7238` → after: `L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7394) · [Before (L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7238)

```diff
-       })))
+       }))
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7241` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7397) · [Before (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7241)

```diff
-   10120: (mm, xm, Qm) => {
+   10310: (UU, pU, aU) => {
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7243` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7399) · [Before (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7243)

```diff
-       b: () => Ym
+       d: () => sU
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7245-L7250` → after: `L7401-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7401-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7401-L7406) · [Before (L7245-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7245-L7250)

```diff
-     var am = Qm(9207),
-       Xm = Qm(9995),
-       Om = Qm(10098),
-       nm = Qm(10111),
-       gm = Qm(9970),
-       Ym = (0, am.e)({
+     var EU = aU(9344),
+       cU = aU(10186),
+       XU = aU(10284),
+       dU = aU(10298),
+       HU = aU(10160),
+       sU = (0, EU.d)({
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7257` → after: `L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7413) · [Before (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7257)

```diff
-           AxisComp: Om.b
+           AxisComp: XU.c
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7260` → after: `L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7416) · [Before (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7260)

```diff
-           AxisComp: nm.d
+           AxisComp: dU.b
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7262` → after: `L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7418) · [Before (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7262)

```diff
-         formatAxisMap: gm.f
+         formatAxisMap: HU.d
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7265` → after: `L7421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7421) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7265)

```diff
-   9202: (mm, xm, Qm) => {
+   9342: (UU, pU, aU) => {
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7267` → after: `L7423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7423) · [Before (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7267)

```diff
-       c: () => Ox
+       b: () => np
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7269-L7275` → after: `L7425-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7425-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7425-L7431) · [Before (L7269-L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7269-L7275)

```diff
-     var am = Qm(9207),
-       Xm = Qm(10085),
-       Om = Qm(9995),
-       nm = Qm(10092),
-       gm = Qm(54),
-       Ym = Qm(9848),
-       cm = Qm(9162),
+     var EU = aU(9344),
+       cU = aU(10276),
+       XU = aU(10186),
+       dU = aU(10280),
+       HU = aU(76),
+       sU = aU(10032),
+       hU = aU(9292),
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7277` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7433) · [Before (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7277)

```diff
-       ym = Qm(9932),
+       vU = aU(10111),
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7279` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7435) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7279)

```diff
-       Fm = Qm(8999),
+       nU = aU(9141),
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7281-L7285` → after: `L7437-L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7437-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7437-L7441) · [Before (L7281-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7281-L7285)

```diff
-       Vm = Qm(8824),
-       Dm = Qm(9686),
-       um = Qm(10004),
-       Pm = Qm(9174),
-       tm = Qm(9694);
+       KU = aU(8964),
+       VU = aU(9868),
+       bU = aU(10193),
+       CU = aU(9306),
+       rU = aU(9882);
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7302-L7311` → after: `L7462-L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7462-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7462-L7470) · [Before (L7302-L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7302-L7311)

```diff
-     function Zm(mm, xm, Qm) {
-       return xm = om(xm),
-         function(mm, xm) {
-           if (xm && ("object" === Jm(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, km() ? Reflect.construct(xm, Qm || [], om(mm).constructor) : xm.apply(mm, Qm))
+     function qU(UU, pU) {
+       if (pU && ("object" === TU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return lU(UU)
+     }
+ 
+     function lU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7345-L7355` → after: `L7517-L7529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7517-L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7517-L7529) · [Before (L7345-L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7345-L7355)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != Jm(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != Jm(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == Jm(xm) ? xm : xm + ""
+       var pU = zU(UU, "string");
+       return "symbol" == TU(pU) ? pU : pU + ""
+     }
+ 
+     function zU(UU, pU) {
+       if ("object" != TU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != TU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7359-L7361` → after: `L7533-L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7533-L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7533-L7534) · [Before (L7359-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7359-L7361)

```diff
-         return function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm), Zm(this, xm, arguments)
+         return fU(this, pU), UU = this, EU = arguments, aU = FU(aU = pU), qU(UU, RU() ? Reflect.construct(aU, EU || [], FU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7363-L7374` → after: `L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7536) · [Before (L7363-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7363-L7374)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && Sm(mm, xm)
-       }(xm, mm), Qm = xm, (am = [{
+       return PU(pU, UU), aU = pU, (EU = [{
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7390-L7397` → after: `L7552-L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7552-L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7552-L7559) · [Before (L7390-L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7390-L7397)

```diff
-     var sm = Qm(10077),
-       Gm = Qm(9946),
-       fm = Qm(10002),
-       hm = Qm(8902),
-       Um = Qm(9863),
-       Nm = Qm(9195),
-       wm = Qm(9764),
-       Im = Qm(10013),
+     var uU = aU(10273),
+       YU = aU(10120),
+       NU = aU(10188),
+       LU = aU(9051),
+       GU = aU(10046),
+       SU = aU(9336),
+       iU = aU(9958),
+       jU = aU(10207),
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7412-L7420` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7574) · [Before (L7412-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7412-L7420)

```diff
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if (Object.prototype.hasOwnProperty.call(mm, am)) {
-             if (xm.indexOf(am) >= 0) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
+       var aU, EU, cU = JU(UU, pU);
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7432-L7433` → after: `L7596-L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7596-L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7596-L7597) · [Before (L7432-L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7432-L7433)

```diff
-       return "string" === typeof xm ? gm.createElement(Im.b, Bm({
-         option: gm.createElement(wm.b, Bm({
+       return "string" === typeof pU ? HU.createElement(jU.d, QU({
+         option: HU.createElement(iU.c, QU({
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7438` → after: `L7602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7602) · [Before (L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7438)

```diff
-       }, am)) : gm.createElement(Im.b, Bm({
+       }, EU)) : HU.createElement(jU.d, QU({
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7493-L7502` → after: `L7661-L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7661-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7661-L7669) · [Before (L7493-L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7493-L7502)

```diff
-     function zm(mm, xm, Qm) {
-       return xm = Cm(xm),
-         function(mm, xm) {
-           if (xm && ("object" === Mm(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, Lm() ? Reflect.construct(xm, Qm || [], Cm(mm).constructor) : xm.apply(mm, Qm))
+     function Up(UU, pU) {
+       if (pU && ("object" === kU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return pp(UU)
+     }
+ 
+     function pp(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7536-L7546` → after: `L7716-L7728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7716-L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7716-L7728) · [Before (L7536-L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7536-L7546)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != Mm(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != Mm(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == Mm(xm) ? xm : xm + ""
+       var pU = sp(UU, "string");
+       return "symbol" == kU(pU) ? pU : pU + ""
+     }
+ 
+     function sp(UU, pU) {
+       if ("object" != kU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != kU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7550-L7553` → after: `L7732-L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7732-L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7732-L7733) · [Before (L7550-L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7550-L7553)

```diff
-         var mm;
-         ! function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm);
+         var UU, aU, EU, cU;
+         wU(this, pU);
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7555` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7735) · [Before (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7555)

```diff
-         return Hm(mm = zm(this, xm, [].concat(am)), "state", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = Ep(EU), dp(UU = Up(aU, ap() ? Reflect.construct(EU, cU || [], Ep(aU).constructor) : EU.apply(aU, cU)), "state", {
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7565` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7745) · [Before (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7565)

```diff
-         })), Hm(mm, "id", (0, hm.L)("recharts-scatter-")), mm
+         })), dp(UU, "id", (0, LU.G)("recharts-scatter-")), UU
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7567-L7578` → after: `L7747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7747) · [Before (L7567-L7578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7567-L7578)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && Rm(mm, xm)
-       }(xm, mm), Qm = xm, am = [{
+       return cp(pU, UU), aU = pU, EU = [{
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7586` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7755) · [Before (L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7586)

```diff
-             nm = (0, Pm.d)(this.props, !1);
+             dU = (0, CU.c)(this.props, !1);
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7589` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7758) · [Before (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7589)

```diff
-               cm = Ym ? Xm : am,
+               hU = sU ? cU : EU,
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7591` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7760) · [Before (L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7591)

```diff
-             return gm.createElement(Dm.b, im({
+             return HU.createElement(VU.e, oU({
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7594` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7763) · [Before (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7594)

```diff
-             }, (0, Nm.k)(xm.props, mm, Qm), {
+             }, (0, SU.r)(pU.props, UU, aU), {
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7615-L7616` → after: `L7784-L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7784-L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7784-L7785) · [Before (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7615-L7616)

```diff
-           return gm.createElement(Ym.d, {
-             yy: Xm,
+           return HU.createElement(sU.c, {
+             nA: cU,
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7634-L7636` → after: `L7803-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7803-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7803-L7805) · [Before (L7634-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7634-L7636)

```diff
-                   var Xm = (0, hm.u)(Qm.cx, mm.cx),
-                     Om = (0, hm.u)(Qm.cy, mm.cy),
-                     nm = (0, hm.u)(Qm.size, mm.size);
+                   var cU = (0, LU.s)(aU.cx, UU.cx),
+                     XU = (0, LU.s)(aU.cy, UU.cy),
+                     dU = (0, LU.s)(aU.size, UU.size);
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7643` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7812) · [Before (L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7643)

```diff
-                 var gm = (0, hm.u)(0, mm.size);
+                 var HU = (0, LU.s)(0, UU.size);
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7648` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7817) · [Before (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7648)

```diff
-             return gm.createElement(Dm.b, null, mm.renderSymbolsStatically(Xm))
+             return HU.createElement(VU.e, null, UU.renderSymbolsStatically(cU))
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7669` → after: `L7838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7838) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7669)

```diff
-             Om = (0, Pm.h)(Xm, Gm.d);
+             XU = (0, CU.g)(cU, YU.e);
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7685` → after: `L7854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7854) · [Before (L7685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7685)

```diff
-                   errorVal: (0, Um._)(mm, xm)
+                   errorVal: (0, GU.jb)(UU, pU)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7699-L7700` → after: `L7868-L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7868-L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7868-L7869) · [Before (L7699-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7699-L7700)

```diff
-             Ym = (0, Pm.d)(this.props, !1),
-             cm = (0, Pm.d)(Xm, !1);
+             sU = (0, CU.c)(this.props, !1),
+             hU = (0, CU.c)(cU, !1);
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7732` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7901) · [Before (L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7732)

```diff
-           })), gm.createElement(Dm.b, {
+           })), HU.createElement(VU.e, {
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7755` → after: `L7924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7924) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7755)

```diff
-             tm = (0, Vm.e)("recharts-scatter", Xm),
+             rU = (0, KU.d)("recharts-scatter", cU),
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7760` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7929) · [Before (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7760)

```diff
-           return gm.createElement(Dm.b, {
+           return HU.createElement(VU.e, {
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7766-L7770` → after: `L7935-L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7935-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7935-L7939) · [Before (L7766-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7766-L7770)

```diff
-             x: Jm ? Ym : Ym - ym / 2,
-             y: Am ? cm : cm - em / 2,
-             width: Jm ? ym : 2 * ym,
-             height: Am ? em : 2 * em
-           }))) : null, am && this.renderLine(), this.renderErrorBar(), gm.createElement(Dm.b, {
+             x: TU ? sU : sU - vU / 2,
+             y: fU ? hU : hU - AU / 2,
+             width: TU ? vU : 2 * vU,
+             height: fU ? AU : 2 * AU
+           }))) : null, EU && this.renderLine(), this.renderErrorBar(), HU.createElement(VU.e, {
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7772` → after: `L7941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7941) · [Before (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7772)

```diff
-           }, this.renderSymbols()), (!bm || Pm) && um.e.renderCallByParent(this.props, Qm))
+           }, this.renderSymbols()), (!MU || CU) && bU.b.renderCallByParent(this.props, aU))
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7800` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7969) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7800)

```diff
-       isAnimationActive: !tm.c.isSsr,
+       isAnimationActive: !rU.b.isSsr,
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7814` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7983) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7814)

```diff
-         ym = (0, Pm.h)(Xm.props.children, fm.e),
+         vU = (0, CU.g)(cU.props.children, NU.c),
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7823-L7825` → after: `L7992-L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R7992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L7992-L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L7992-L7994) · [Before (L7823-L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7823-L7825)

```diff
-           var Ym = (0, Um._)(mm, em),
-             Vm = (0, Um._)(mm, Fm),
-             Pm = !Km()(bm) && (0, Um._)(mm, bm) || "-",
+           var sU = (0, GU.jb)(UU, AU),
+             KU = (0, GU.jb)(UU, nU),
+             CU = !DU()(MU) && (0, GU.jb)(UU, MU) || "-",
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7849` → after: `L8018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8018) · [Before (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7849)

```diff
-           var Am = (0, Um.B)({
+           var fU = (0, GU.E)({
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7857` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8026) · [Before (L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7857)

```diff
-             Zm = (0, Um.B)({
+             WU = (0, GU.E)({
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7895-L7898` → after: `L8064-L8067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8064-L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8064-L8067) · [Before (L7895-L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7895-L7898)

```diff
-     var Qx = Qm(10098),
-       ax = Qm(10111),
-       Xx = Qm(9970),
-       Ox = (0, am.e)({
+     var Dp = aU(10284),
+       vp = aU(10298),
+       Ap = aU(10160),
+       np = (0, EU.d)({
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7903` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8072) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7903)

```diff
-           AxisComp: Qx.b
+           AxisComp: Dp.c
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7906` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8075) · [Before (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7906)

```diff
-           AxisComp: ax.d
+           AxisComp: vp.b
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7911` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8080) · [Before (L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7911)

```diff
-         formatAxisMap: Xx.f
+         formatAxisMap: Ap.d
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7914` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8083) · [Before (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7914)

```diff
-   9207: (mm, xm, Qm) => {
+   9344: (UU, pU, aU) => {
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7916` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8085) · [Before (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7916)

```diff
-       e: () => BQ
+       d: () => LE
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7918-L7919` → after: `L8087-L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8087-L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8087-L8088) · [Before (L7918-L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7918-L7919)

```diff
-     var am = Qm(54),
-       Xm = Qm(9162),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7921` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8090) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7921)

```diff
-       nm = Qm(8999),
+       dU = aU(9141),
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7923` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8092) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7923)

```diff
-       Ym = Qm(9211),
+       sU = aU(9348),
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7925` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8094) · [Before (L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7925)

```diff
-       Km = Qm(8928),
+       DU = aU(9075),
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7927` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8096) · [Before (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7927)

```diff
-       em = Qm(9252),
+       AU = aU(9388),
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7929` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8098) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7929)

```diff
-       bm = Qm(8828),
+       MU = aU(8969),
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7931-L7943` → after: `L8100-L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8100-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8100-L8112) · [Before (L7931-L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7931-L7943)

```diff
-       Dm = Qm(8824),
-       um = Qm(9674),
-       Pm = Qm(9682),
-       tm = Qm(9686),
-       Jm = Qm(9688),
-       Am = Qm(9757),
-       Zm = Qm(9836),
-       km = Qm(9845),
-       om = Qm(9174),
-       Sm = Qm(9872),
-       Tm = Qm(9853),
-       rm = Qm(9863),
-       dm = Qm(8902);
+       VU = aU(8964),
+       bU = aU(9860),
+       CU = aU(9862),
+       rU = aU(9868),
+       TU = aU(9877),
+       fU = aU(9950),
+       WU = aU(10016),
+       qU = aU(10024),
+       lU = aU(9306),
+       RU = aU(10052),
+       FU = aU(10036),
+       PU = aU(10046),
+       IU = aU(9051);
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7977-L7989` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8146) · [Before (L7977-L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7977-L7989)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm, xm) {
-           if ("object" != sm(mm) || !mm) return mm;
-           var Qm = mm[Symbol.toPrimitive];
-           if (void 0 !== Qm) {
-             var am = Qm.call(mm, xm || "default");
-             if ("object" != sm(am)) return am;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === xm ? String : Number)(mm)
-         }(mm, "string");
-         return "symbol" == sm(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+       return (pU = uU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7996` → after: `L8153-L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8153-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8153-L8179) · [Before (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L7996)

```diff
-     var Um = ["Webkit", "Moz", "O", "ms"];
+ 
+     function uU(UU) {
+       var pU = YU(UU, "string");
+       return "symbol" == ZU(pU) ? pU : pU + ""
+     }
+ 
+     function YU(UU, pU) {
+       if ("object" != ZU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != ZU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8046-L8055` → after: `L8233-L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8233-L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8233-L8241) · [Before (L8046-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8046-L8055)

```diff
-     function pm(mm, xm, Qm) {
-       return xm = Mm(xm),
-         function(mm, xm) {
-           if (xm && ("object" === Nm(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, lm() ? Reflect.construct(xm, Qm || [], Mm(mm).constructor) : xm.apply(mm, Qm))
+     function tU(UU, pU) {
+       if (pU && ("object" === GU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return JU(UU)
+     }
+ 
+     function JU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8089-L8099` → after: `L8288-L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8288-L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8288-L8300) · [Before (L8089-L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8089-L8099)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != Nm(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != Nm(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == Nm(xm) ? xm : xm + ""
+       var pU = OU(UU, "string");
+       return "symbol" == GU(pU) ? pU : pU + ""
+     }
+ 
+     function OU(UU, pU) {
+       if ("object" != GU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != GU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8106-L8109` → after: `L8331-L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8331-L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8331-L8332) · [Before (L8106-L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8106-L8109)

```diff
-           var Qm;
-           return function(mm, xm) {
-             if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-           }(this, xm), Wm(Qm = pm(this, xm, [mm]), "handleDrag", (function(mm) {
+           var aU, EU, cU, XU;
+           return eU(this, pU), EU = this, XU = [UU], cU = kU(cU = pU), mU(aU = tU(EU, yU() ? Reflect.construct(cU, XU || [], kU(EU).constructor) : cU.apply(EU, XU)), "handleDrag", (function(UU) {
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8149-L8160` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8372) · [Before (L8149-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8149-L8160)

```diff
-         return function(mm, xm) {
-           if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-           mm.prototype = Object.create(xm && xm.prototype, {
-             constructor: {
-               value: mm,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(mm, "prototype", {
-             writable: !1
-           }), xm && im(mm, xm)
-         }(xm, mm), Qm = xm, Xm = [{
+         return oU(pU, UU), aU = pU, cU = [{
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8180` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8392) · [Before (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8180)

```diff
-               endIndex: ym === gm ? gm : ym - ym % nm
+               endIndex: vU === HU ? HU : vU - vU % dU
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8190` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8402) · [Before (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8190)

```diff
-               Om = (0, rm._)(Qm[mm], Xm, mm);
+               XU = (0, PU.jb)(aU[UU], cU, UU);
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8264-L8266` → after: `L8476-L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8476-L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8476-L8477) · [Before (L8264-L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8264-L8266)

```diff
-               Pm = Dm.endIndex;
-             this.setState(Wm(Wm({}, am, nm + Vm), "brushMoveStartX", mm.pageX), (function() {
-               ym && function() {
+               CU = VU.endIndex,
+               rU = function() {
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8269` → after: `L8480-L8482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8480-L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8480-L8482) · [Before (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8269)

```diff
-               }() && ym(Dm)
+               };
+             this.setState(mU(mU({}, EU, dU + KU), "brushMoveStartX", UU.pageX), (function() {
+               vU && rU() && vU(VU)
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8350` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8563) · [Before (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8350)

```diff
-               um = Em(Em({}, (0, om.d)(this.props, !1)), {}, {
+               bU = jU(jU({}, (0, lU.c)(this.props, !1)), {}, {
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8357` → after: `L8570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8570) · [Before (L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8357)

```diff
-             return am.createElement(tm.b, {
+             return EU.createElement(rU.e, {
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8430` → after: `L8643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8643) · [Before (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8430)

```diff
-             return am.createElement(tm.b, {
+             return EU.createElement(rU.e, {
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8432` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8645) · [Before (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8432)

```diff
-             }, am.createElement(Tm.c, wm({
+             }, EU.createElement(FU.e, SU({
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8437` → after: `L8650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8650) · [Before (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8437)

```diff
-             }, ym), this.getTextOfTick(xm)), am.createElement(Tm.c, wm({
+             }, vU), this.getTextOfTick(pU)), EU.createElement(FU.e, SU({
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8463-L8464` → after: `L8676-L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8676-L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8676-L8677) · [Before (L8463-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8463-L8464)

```diff
-             if (!xm || !xm.length || !(0, dm.C)(Om) || !(0, dm.C)(nm) || !(0, dm.C)(gm) || !(0, dm.C)(Ym) || gm <= 0 || Ym <= 0) return null;
-             var Pm = (0, Dm.e)("recharts-brush", Qm),
+             if (!pU || !pU.length || !(0, IU.y)(XU) || !(0, IU.y)(dU) || !(0, IU.y)(HU) || !(0, IU.y)(sU) || HU <= 0 || sU <= 0) return null;
+             var CU = (0, VU.d)("recharts-brush", aU),
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8466-L8476` → after: `L8679-L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8679-L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8679-L8680) · [Before (L8466-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8466-L8476)

```diff
-               Am = function(mm, xm) {
-                 if (!mm) return null;
-                 var Qm = mm.replace(/(\w)/, (function(mm) {
-                     return mm.toUpperCase()
-                   })),
-                   am = Um.reduce((function(mm, am) {
-                     return fm(fm({}, mm), {}, hm({}, am + Qm, xm))
-                   }), {});
-                 return am[mm] = xm, am
-               }("userSelect", "none");
-             return am.createElement(tm.b, {
+               fU = LU("userSelect", "none");
+             return EU.createElement(rU.e, {
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8536-L8559` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8740) · [Before (L8536-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8536-L8559)

```diff
-             }, Qm && Qm.length ? function(mm) {
-               var xm = mm.data,
-                 Qm = mm.startIndex,
-                 am = mm.endIndex,
-                 Xm = mm.x,
-                 Om = mm.width,
-                 nm = mm.travellerWidth;
-               if (!xm || !xm.length) return {};
-               var gm = xm.length,
-                 Ym = (0, Sm.f)().domain(cm()(0, gm)).range([Xm, Xm + Om - nm]),
-                 Km = Ym.domain().map((function(mm) {
-                   return Ym(mm)
-                 }));
-               return {
-                 isTextActive: !1,
-                 isSlideMoving: !1,
- ... (8 more removed lines; see GitHub link above)
+             }, aU && aU.length ? Up({
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8593` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8774) · [Before (L8593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8593)

```diff
-               mm[Xm] > xm ? am = Xm : Qm = Xm
+               UU[cU] > pU ? EU = cU : aU = cU
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8595` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8776) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8595)

```diff
-             return xm >= mm[am] ? am : Qm
+             return pU >= UU[EU] ? EU : aU
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8617-L8622` → after: `L8798-L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8798-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8798-L8803) · [Before (L8617-L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8617-L8622)

```diff
-     var Lm = Qm(9861),
-       Cm = Qm(9951),
-       Rm = Qm(9960),
-       Hm = Qm(9967),
-       mx = Qm(9970),
-       xx = Qm(9165);
+     var Ep = aU(10038),
+       cp = aU(10124),
+       Xp = aU(10141),
+       dp = aU(10158),
+       Hp = aU(10160),
+       sp = aU(9297);
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8672-L8681` → after: `L8857-L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8857-L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8857-L8865) · [Before (L8672-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8672-L8681)

```diff
-     function gx(mm, xm, Qm) {
-       return xm = vx(xm),
-         function(mm, xm) {
-           if (xm && ("object" === ax(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, Yx() ? Reflect.construct(xm, Qm || [], vx(mm).constructor) : xm.apply(mm, Qm))
+     function Kp(UU, pU) {
+       if (pU && ("object" === Dp(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return Vp(UU)
+     }
+ 
+     function Vp(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8715-L8725` → after: `L8912-L8913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8912-L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8912-L8913) · [Before (L8715-L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8715-L8725)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != ax(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != ax(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == ax(xm) ? xm : xm + ""
+       var pU = qp(UU, "string");
+       return "symbol" == Dp(pU) ? pU : pU + ""
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8727-L8731` → after: `L8915-L8922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8915-L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8915-L8922) · [Before (L8727-L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8727-L8731)

```diff
-     var ex = function(mm) {
-       function xm() {
-         return function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm), gx(this, xm, arguments)
+ 
+     function qp(UU, pU) {
+       if ("object" != Dp(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != Dp(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8733-L8756` → after: `L8924-L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8924-L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8924-L8961) · [Before (L8733-L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8733-L8756)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && cx(mm, xm)
-       }(xm, mm), Qm = xm, (Xm = [{
-         key: "render",
-         value: function() {
-           var mm = this.props,
-             Qm = mm.x,
- ... (8 more removed lines; see GitHub link above)
+       return ("string" === pU ? String : Number)(UU)
+     }
+     var lp = function(UU) {
+         var pU = UU.x,
+           aU = UU.y,
+           EU = UU.xAxis,
+           cU = UU.yAxis,
+           XU = (0, Hp.c)({
+             x: EU.scale,
+             y: cU.scale
+           }),
+           dU = XU.apply({
+             x: pU,
+             y: aU
+           }, {
+             bandAware: !0
+ ... (22 more added lines; see GitHub link above)
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8759-L8769` → after: `L8964-L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8964-L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8964-L8971) · [Before (L8759-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8759-L8769)

```diff
-               am = mm.xAxis,
-               Xm = mm.yAxis,
-               Om = (0, mx.e)({
-                 x: am.scale,
-                 y: Xm.scale
-               }),
-               nm = Om.apply({
-                 x: xm,
-                 y: Qm
-               }, {
-                 bandAware: !0
+               nU = this.props,
+               MU = nU.shape,
+               KU = nU.className,
+               bU = Ap(Ap({
+                 clipPath: (0, dp.d)(this.props, "hidden") ? "url(#".concat(HU, ")") : void 0
+               }, (0, lU.c)(this.props, !0)), {}, {
+                 cx: vU,
+                 cy: AU
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8771-L8798` → after: `L8973-L8986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8973-L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8973-L8986) · [Before (L8771-L8798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8771-L8798)

```diff
-             return (0, Hm.d)(mm, "discard") && !Om.isInRange(nm) ? null : nm
-           }(this.props);
-           if (!Km) return null;
-           var ym = Km.x,
-             em = Km.y,
-             Fm = this.props,
-             bm = Fm.shape,
-             Vm = Fm.className,
-             um = Ox(Ox({
-               clipPath: (0, Hm.d)(this.props, "hidden") ? "url(#".concat(gm, ")") : void 0
-             }, (0, om.d)(this.props, !0)), {}, {
-               cx: ym,
-               cy: em
-             });
-           return am.createElement(tm.b, {
-             className: (0, Dm.e)("recharts-reference-dot", Vm)
- ... (12 more removed lines; see GitHub link above)
+             return EU.createElement(rU.e, {
+               className: (0, VU.d)("recharts-reference-dot", KU)
+             }, pU.renderDot(MU, bU), Xp.d.renderCallByParent(this.props, {
+               x: vU - XU,
+               y: AU - XU,
+               width: 2 * XU,
+               height: 2 * XU
+             }))
+           }
+         }]) && Mp(aU.prototype, cU), XU && Mp(aU, XU), Object.defineProperty(aU, "prototype", {
+           writable: !1
+         }), aU;
+         var aU, cU, XU
+       }(EU.Component);
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8810` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L8998) · [Before (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8810)

```diff
-       return am.isValidElement(mm) ? am.cloneElement(mm, xm) : gm()(mm) ? mm(xm) : am.createElement(Zm.d, Qx({}, xm, {
+       return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, hp({}, pU, {
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8816` → after: `L9004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9004) · [Before (L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8816)

```diff
-     var Fx = Qm(10036);
+     var Fp = aU(10239);
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8866-L8875` → after: `L9058-L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9058-L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9058-L9066) · [Before (L8866-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8866-L8875)

```diff
-     function tx(mm, xm, Qm) {
-       return xm = Ax(xm),
-         function(mm, xm) {
-           if (xm && ("object" === Vx(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, Jx() ? Reflect.construct(xm, Qm || [], Ax(mm).constructor) : xm.apply(mm, Qm))
+     function Yp(UU, pU) {
+       if (pU && ("object" === Ip(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return Np(UU)
+     }
+ 
+     function Np(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8909-L8919` → after: `L9113-L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9113-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9113-L9114) · [Before (L8909-L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8909-L8919)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != Vx(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != Vx(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == Vx(xm) ? xm : xm + ""
+       var pU = Qp(UU, "string");
+       return "symbol" == Ip(pU) ? pU : pU + ""
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8921-L8925` → after: `L9116-L9123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9116-L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9116-L9123) · [Before (L8921-L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8921-L8925)

```diff
-     var Sx = function(mm) {
-       function xm() {
-         return function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm), tx(this, xm, arguments)
+ 
+     function Qp(UU, pU) {
+       if ("object" != Ip(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != Ip(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8927-L8957` → after: `L9125-L9166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9125-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9125-L9166) · [Before (L8927-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8927-L8957)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && Zx(mm, xm)
-       }(xm, mm), Qm = xm, (Xm = [{
-         key: "render",
-         value: function() {
-           var mm = this.props,
-             Qm = mm.x1,
- ... (15 more removed lines; see GitHub link above)
+       return ("string" === pU ? String : Number)(UU)
+     }
+     var tp = function(UU, pU, aU, EU, cU) {
+         var XU = cU.x1,
+           dU = cU.x2,
+           HU = cU.y1,
+           sU = cU.y2,
+           hU = cU.xAxis,
+           DU = cU.yAxis;
+         if (!hU || !DU) return null;
+         var vU = (0, Hp.c)({
+             x: hU.scale,
+             y: DU.scale
+           }),
+           AU = {
+             x: UU ? vU.x.apply(XU, {
+ ... (26 more added lines; see GitHub link above)
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8961-L8998` → after: `L9170-L9193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9170-L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9170-L9193) · [Before (L8961-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L8961-L8998)

```diff
-               cm = Xm.xAxis,
-               Km = Xm.yAxis;
-             if (!cm || !Km) return null;
-             var ym = (0, mx.e)({
-                 x: cm.scale,
-                 y: Km.scale
-               }),
-               em = {
-                 x: mm ? ym.x.apply(Om, {
-                   position: "start"
-                 }) : ym.x.rangeMin,
-                 y: Qm ? ym.y.apply(gm, {
-                   position: "start"
-                 }) : ym.y.rangeMin
-               },
-               Fm = {
- ... (22 more removed lines; see GitHub link above)
+               HU = UU.className,
+               sU = UU.alwaysShow,
+               hU = UU.clipPathId;
+             (0, sp.e)(void 0 === sU, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
+             var DU = (0, IU.w)(aU),
+               vU = (0, IU.w)(cU),
+               AU = (0, IU.w)(XU),
+               nU = (0, IU.w)(dU),
+               MU = this.props.shape;
+             if (!DU && !vU && !AU && !nU && !MU) return null;
+             var KU = tp(DU, vU, AU, nU, this.props);
+             if (!KU && !MU) return null;
+             var bU = (0, dp.d)(this.props, "hidden") ? "url(#".concat(hU, ")") : void 0;
+             return EU.createElement(rU.e, {
+               className: (0, VU.d)("recharts-reference-area", HU)
+             }, pU.renderRect(MU, xp(xp({
+ ... (8 more added lines; see GitHub link above)
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9001-L9006` → after: `L9196-L9204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9196-L9204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9196-L9204) · [Before (L9001-L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9001-L9006)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return rx(mm)
-       }(mm) || function(mm) {
-         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
-       }(mm) || function(mm, xm) {
-         if (!mm) return;
+       return mp(UU) || gp(UU) || op(UU) || kp()
+     }
+ 
+     function kp() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function op(UU, pU) {
+       if (UU) {
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9009-L9014` → after: `L9207-L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9207-L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9207-L9216) · [Before (L9009-L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9009-L9014)

```diff
-         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
-         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
-         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return rx(mm, xm)
-       }(mm) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? wp(UU, pU) : void 0
+       }
+     }
+ 
+     function gp(UU) {
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+     }
+ 
+     function mp(UU) {
+       if (Array.isArray(UU)) return wp(UU)
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9033` → after: `L9235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9235) · [Before (L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9033)

```diff
-       return am.isValidElement(mm) ? am.cloneElement(mm, xm) : gm()(mm) ? mm(xm) : am.createElement(km.d, bx({}, xm, {
+       return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(qU.c, Pp({}, pU, {
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9038-L9039` → after: `L9240-L9241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9240-L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9240-L9241) · [Before (L9038-L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9038-L9039)

```diff
-         var Om = (0, om.h)(mm, Fx.c),
-           nm = (0, om.h)(mm, ex),
+         var XU = (0, lU.g)(UU, Fp.c),
+           dU = (0, lU.g)(UU, Rp),
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9041` → after: `L9243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9243) · [Before (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9041)

```diff
-           Ym = (0, om.h)(mm, Sx),
+           sU = (0, lU.g)(UU, Jp),
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9046` → after: `L9248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9248) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9046)

```diff
-             if (xm.props[cm] === Qm && (0, Hm.d)(xm.props, "extendDomain") && (0, dm.C)(xm.props[Km])) {
+             if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[DU])) {
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9055` → after: `L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9257) · [Before (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9055)

```diff
-             if (xm.props[cm] === Qm && (0, Hm.d)(xm.props, "extendDomain") && (0, dm.C)(xm.props[em]) && (0, dm.C)(xm.props[Fm])) {
+             if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[AU]) && (0, IU.y)(pU.props[nU])) {
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9064` → after: `L9266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9266) · [Before (L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9064)

```diff
-           return (0, dm.C)(xm) ? [Math.min(mm[0], xm), Math.max(mm[1], xm)] : mm
+           return (0, IU.y)(pU) ? [Math.min(UU[0], pU), Math.max(UU[1], pU)] : UU
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9067-L9069` → after: `L9269-L9271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9269-L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9269-L9271) · [Before (L9067-L9069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9067-L9069)

```diff
-       sx = Qm(9963),
-       Gx = Qm(9190),
-       fx = Qm(28),
+       Ua = aU(10150),
+       pa = aU(9327),
+       aa = aU(37),
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9072` → after: `L9274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9274) · [Before (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9072)

```diff
-       Nx = Qm(9195);
+       Xa = aU(9336);
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9099-L9109` → after: `L9305-L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9305-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9305-L9317) · [Before (L9099-L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9099-L9109)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != wx(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != wx(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == wx(xm) ? xm : xm + ""
+       var pU = va(UU, "string");
+       return "symbol" == da(pU) ? pU : pU + ""
+     }
+ 
+     function va(UU, pU) {
+       if ("object" != da(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != da(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9113-L9115` → after: `L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9321) · [Before (L9113-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9113-L9115)

```diff
-         ! function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, mm), Ex(this, "activeIndex", 0), Ex(this, "coordinateList", []), Ex(this, "layout", "horizontal")
+         Ha(this, UU), ha(this, "activeIndex", 0), ha(this, "coordinateList", []), ha(this, "layout", "horizontal")
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9129` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9335) · [Before (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9129)

```diff
-           this.coordinateList = null !== (xm = null !== am && void 0 !== am ? am : this.coordinateList) && void 0 !== xm ? xm : [], this.container = null !== Om && void 0 !== Om ? Om : this.container, this.layout = null !== gm && void 0 !== gm ? gm : this.layout, this.offset = nu … [truncated]
+           this.coordinateList = null !== (pU = null !== EU && void 0 !== EU ? EU : this.coordinateList) && void 0 !== pU ? pU : [], this.container = null !== XU && void 0 !== XU ? XU : this.container, this.layout = null !== HU && void 0 !== HU ? HU : this.layout, this.offset = nu … [truncated]
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9179-L9180` → after: `L9385-L9395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9385-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9385-L9395) · [Before (L9179-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9179-L9180)

```diff
-     var lx = Qm(10013),
-       Mx = Qm(10077);
+ 
+     function na(UU, pU, aU) {
+       if ("number" === aU && !0 === pU && Array.isArray(UU)) {
+         var EU = null === UU || void 0 === UU ? void 0 : UU[0],
+           cU = null === UU || void 0 === UU ? void 0 : UU[1];
+         if (EU && cU && (0, IU.y)(EU) && (0, IU.y)(cU)) return !0
+       }
+       return !1
+     }
+     var Ma = aU(10207),
+       Ka = aU(10273);
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9213-L9225` → after: `L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9440) · [Before (L9213-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9213-L9225)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm, xm) {
-           if ("object" != ix(mm) || !mm) return mm;
-           var Qm = mm[Symbol.toPrimitive];
-           if (void 0 !== Qm) {
-             var am = Qm.call(mm, xm || "default");
-             if ("object" != ix(am)) return am;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === xm ? String : Number)(mm)
-         }(mm, "string");
-         return "symbol" == ix(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+       return (pU = Wa(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9235-L9243` → after: `L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9466) · [Before (L9235-L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9235-L9243)

```diff
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if (Object.prototype.hasOwnProperty.call(mm, am)) {
-             if (xm.indexOf(am) >= 0) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
+       var aU, EU, cU = Ra(UU, pU);
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9267-L9277` → after: `L9500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9500) · [Before (L9267-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9267-L9277)

```diff
-           Vm = function(mm) {
-             for (var xm = 1; xm < arguments.length; xm++) {
-               var Qm = null != arguments[xm] ? arguments[xm] : {};
-               xm % 2 ? qx(Object(Qm), !0).forEach((function(xm) {
-                 zx(mm, xm, Qm[xm])
-               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : qx(Object(Qm)).forEach((function(xm) {
-                 Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
-               }))
-             }
-             return mm
-           }({
+           KU = Ta({
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9285-L9286` → after: `L9508-L9509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9508-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9508-L9509) · [Before (L9285-L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9285-L9286)

```diff
-         return (0, dm.C)(Qm) && (0, dm.C)(Om) && (0, dm.C)(ym) && (0, dm.C)(Fm) && (0, dm.C)(gm) && (0, dm.C)(cm) ? am.createElement("path", jx({}, (0, om.d)(Vm, !0), {
-           className: (0, Dm.e)("recharts-cross", bm),
+         return (0, IU.y)(aU) && (0, IU.y)(XU) && (0, IU.y)(vU) && (0, IU.y)(nU) && (0, IU.y)(HU) && (0, IU.y)(hU) ? EU.createElement("path", Ca({}, (0, lU.c)(KU, !0), {
+           className: (0, VU.d)("recharts-cross", MU),
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9306` → after: `L9541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9541) · [Before (L9306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9306)

```diff
-     var mQ = Qm(10031);
+     var xa = aU(10230);
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9364-L9376` → after: `L9599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9599) · [Before (L9364-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9364-L9376)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm, xm) {
-           if ("object" != QQ(mm) || !mm) return mm;
-           var Qm = mm[Symbol.toPrimitive];
-           if (void 0 !== Qm) {
-             var am = Qm.call(mm, xm || "default");
-             if ("object" != QQ(am)) return am;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === xm ? String : Number)(mm)
-         }(mm, "string");
-         return "symbol" == QQ(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+       return (pU = La(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9395` → after: `L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9634) · [Before (L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9395)

```diff
-         Vm = null !== (xm = Om.props.cursor) && void 0 !== xm ? xm : null === (Qm = Om.type.defaultProps) || void 0 === Qm ? void 0 : Qm.cursor;
+         KU = null !== (pU = XU.props.cursor) && void 0 !== pU ? pU : null === (aU = XU.type.defaultProps) || void 0 === aU ? void 0 : aU.cursor;
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9399-L9409` → after: `L9638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9638) · [Before (L9399-L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9399-L9409)

```diff
-       else if ("BarChart" === bm) Xm = function(mm, xm, Qm, am) {
-         var Xm = am / 2;
-         return {
-           stroke: "none",
-           fill: "#ccc",
-           x: "horizontal" === mm ? xm.x - Xm : Qm.left + .5,
-           y: "horizontal" === mm ? Qm.top + .5 : xm.y - Xm,
-           width: "horizontal" === mm ? am : Qm.width - 1,
-           height: "horizontal" === mm ? Qm.height - 1 : am
-         }
-       }(Fm, Ym, Km, em), um = km.d;
+       else if ("BarChart" === MU) cU = Ia(nU, sU, DU, AU), bU = qU.c;
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9422` → after: `L9651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9651) · [Before (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9422)

```diff
-         }, um = mQ.e
+         }, bU = xa.c
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9429` → after: `L9658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9658) · [Before (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9429)

```diff
-       }, Km), Xm), (0, om.d)(Vm, !1)), {}, {
+       }, DU), cU), (0, lU.c)(KU, !1)), {}, {
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9432` → after: `L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9661) · [Before (L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9432)

```diff
-         className: (0, Dm.e)("recharts-tooltip-cursor", Vm.className)
+         className: (0, VU.d)("recharts-tooltip-cursor", KU.className)
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9436` → after: `L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9665) · [Before (L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9436)

```diff
-     var gQ = Qm(10046),
+     var ia = aU(10254),
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9459-L9466` → after: `L9688-L9709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9688-L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9688-L9709) · [Before (L9459-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9459-L9466)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return mm
-       }(mm) || function(mm, xm) {
-         var Qm = null == mm ? null : "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
-         if (null != Qm) {
-           var am, Xm, Om, nm, gm = [],
-             Ym = !0,
-             cm = !1;
+       return oa(UU) || ka(UU, pU) || sE(UU, pU) || ya()
+     }
+ 
+     function ya() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function ka(UU, pU) {
+       var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+       if (null != aU) {
+         var EU, cU, XU, dU, HU = [],
+           sU = !0,
+           hU = !1;
+         try {
+           if (XU = (aU = aU.call(UU)).next, 0 === pU) {
+             if (Object(aU) !== aU) return;
+ ... (6 more added lines; see GitHub link above)
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9468-L9474` → after: `L9711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9711) · [Before (L9468-L9474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9468-L9474)

```diff
-             if (Om = (Qm = Qm.call(mm)).next, 0 === xm) {
-               if (Object(Qm) !== Qm) return;
-               Ym = !1
-             } else
-               for (; !(Ym = (am = Om.call(Qm)).done) && (gm.push(am.value), gm.length !== xm); Ym = !0);
-           } catch (mm) {
-             cm = !0, Xm = mm
+             if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9476-L9480` → after: `L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9713) · [Before (L9476-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9476-L9480)

```diff
-             try {
-               if (!Ym && null != Qm.return && (nm = Qm.return(), Object(nm) !== nm)) return
-             } finally {
-               if (cm) throw Xm
-             }
+             if (hU) throw cU
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9484-L9486` → after: `L9716-L9721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9716-L9721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9716-L9721) · [Before (L9484-L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9484-L9486)

```diff
-       }(mm, xm) || tQ(mm, xm) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return HU
+       }
+     }
+ 
+     function oa(UU) {
+       if (Array.isArray(UU)) return UU
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9491-L9499` → after: `L9726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9726) · [Before (L9491-L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9491-L9499)

```diff
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if (Object.prototype.hasOwnProperty.call(mm, am)) {
-             if (xm.indexOf(am) >= 0) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
+       var aU, EU, cU = ma(UU, pU);
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9514-L9523` → after: `L9755-L9763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9755-L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9755-L9763) · [Before (L9514-L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9514-L9523)

```diff
-     function bQ(mm, xm, Qm) {
-       return xm = DQ(xm),
-         function(mm, xm) {
-           if (xm && ("object" === cQ(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, VQ() ? Reflect.construct(xm, Qm || [], DQ(mm).constructor) : xm.apply(mm, Qm))
+     function UE(UU, pU) {
+       if (pU && ("object" === Qa(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return pE(UU)
+     }
+ 
+     function pE(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9548-L9554` → after: `L9801-L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9801-L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9801-L9805) · [Before (L9548-L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9548-L9554)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return JQ(mm)
-       }(mm) || function(mm) {
-         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
-       }(mm) || tQ(mm) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return DE(UU) || hE(UU) || sE(UU) || HE()
+     }
+ 
+     function HE() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9604-L9614` → after: `L9863-L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9863-L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9863-L9875) · [Before (L9604-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9604-L9614)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != cQ(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != cQ(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == cQ(xm) ? xm : xm + ""
+       var pU = VE(UU, "string");
+       return "symbol" == Qa(pU) ? pU : pU + ""
+     }
+ 
+     function VE(UU, pU) {
+       if ("object" != Qa(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != Qa(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9633-L9641` → after: `L9894-L9935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9894-L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9894-L9935) · [Before (L9633-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9633-L9641)

```diff
-       var Qm = xm.graphicalItems,
-         am = xm.dataStartIndex,
-         Xm = xm.dataEndIndex,
-         Om = (null !== Qm && void 0 !== Qm ? Qm : []).reduce((function(mm, xm) {
-           var Qm = xm.props.data;
-           return Qm && Qm.length ? [].concat(PQ(mm), PQ(Qm)) : mm
-         }), []);
-       return Om.length > 0 ? Om : mm && mm.length && (0, dm.C)(am) && (0, dm.C)(Xm) ? mm.slice(am, Xm + 1) : []
-     };
+         return "horizontal" === pU ? UU.x : "vertical" === pU ? UU.y : "centric" === pU ? UU.angle : UU.radius
+       },
+       WE = function(UU, pU, aU, EU) {
+         var cU = pU.find((function(UU) {
+           return UU && UU.index === aU
+         }));
+         if (cU) {
+           if ("horizontal" === UU) return {
+             x: cU.coordinate,
+             y: EU.y
+           };
+           if ("vertical" === UU) return {
+             x: EU.x,
+             y: cU.coordinate
+           };
+           if ("centric" === UU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9651` → after: `L9945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9945) · [Before (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9651)

```diff
-           var Ym, cm, Km = null !== (Ym = gm.props.data) && void 0 !== Ym ? Ym : xm;
+           var sU, hU, DU = null !== (sU = HU.props.data) && void 0 !== sU ? sU : pU;
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9653-L9654` → after: `L9947-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9947-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9947-L9948) · [Before (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9653-L9654)

```diff
-             var ym = void 0 === Km ? nm : Km;
-             cm = (0, dm.g)(ym, Om.dataKey, am)
+             var vU = void 0 === DU ? dU : DU;
+             hU = (0, IU.h)(vU, XU.dataKey, EU)
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9656` → after: `L9950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9950) · [Before (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9656)

```diff
-           return cm ? [].concat(PQ(Xm), [(0, rm.X)(gm, cm)]) : Xm
+           return hU ? [].concat(dE(cU), [(0, PU.gb)(HU, hU)]) : cU
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9664-L9666` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9958) · [Before (L9664-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9664-L9666)

```diff
-           Om = function(mm, xm) {
-             return "horizontal" === xm ? mm.x : "vertical" === xm ? mm.y : "centric" === xm ? mm.angle : mm.radius
-           }(Xm, Qm),
+           XU = fE(cU, aU),
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9670` → after: `L9962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9962) · [Before (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9670)

```diff
-           cm = (0, rm.e)(Om, nm, Ym, gm);
+           hU = (0, PU.g)(XU, dU, sU, HU);
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9672-L9703` → after: `L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9964) · [Before (L9672-L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9672-L9703)

```diff
-           var Km = Ym[cm] && Ym[cm].value,
-             ym = fQ(mm, xm, cm, Km),
-             em = function(mm, xm, Qm, am) {
-               var Xm = xm.find((function(mm) {
-                 return mm && mm.index === Qm
-               }));
-               if (Xm) {
-                 if ("horizontal" === mm) return {
-                   x: Xm.coordinate,
-                   y: am.y
-                 };
-                 if ("vertical" === mm) return {
-                   x: am.x,
-                   y: Xm.coordinate
-                 };
-                 if ("centric" === mm) {
- ... (16 more removed lines; see GitHub link above)
+           var DU = sU[hU] && sU[hU].value;
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9707-L9708` → after: `L9968-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9968-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9968-L9969) · [Before (L9707-L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9707-L9708)

```diff
-             activePayload: ym,
-             activeCoordinate: em
+             activePayload: RE(UU, pU, hU, DU),
+             activeCoordinate: WE(aU, dU, hU, cU)
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9724` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L9985) · [Before (L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9724)

```diff
-           bm = (0, rm.cb)(ym, Xm);
+           MU = (0, PU.kb)(vU, cU);
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9745-L9752` → after: `L10006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10006) · [Before (L9745-L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9745-L9752)

```diff
-           (function(mm, xm, Qm) {
-             if ("number" === Qm && !0 === xm && Array.isArray(mm)) {
-               var am = null === mm || void 0 === mm ? void 0 : mm[0],
-                 Xm = null === mm || void 0 === mm ? void 0 : mm[1];
-               if (am && Xm && (0, dm.C)(am) && (0, dm.C)(Xm)) return !0
-             }
-             return !1
-           })(Dm.domain, tm, um) && (Sm = (0, rm.pb)(Dm.domain, null, tm), !bm || "number" !== um && "auto" === Am || (sm = (0, rm.G)(Gm, Pm, "category")));
+           na(VU.domain, rU, bU) && (RU = (0, PU.vb)(VU.domain, null, rU), !MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category")));
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9755` → after: `L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10009) · [Before (L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9755)

```diff
-             var Um, Nm = null !== (Um = Dm.domain) && void 0 !== Um ? Um : hm;
+             var uU, YU = null !== (uU = VU.domain) && void 0 !== uU ? uU : BU;
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9757-L9760` → after: `L10011-L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10011-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10011-L10014) · [Before (L9757-L9760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9757-L9760)

```diff
-               if (Sm = (0, rm.G)(Gm, Pm, um), "category" === um && bm) {
-                 var wm = (0, dm.q)(Sm);
-                 Jm && wm ? (Tm = Sm, Sm = cm()(0, fm)) : Jm || (Sm = (0, rm.fb)(Nm, Sm, Qm).reduce((function(mm, xm) {
-                   return mm.indexOf(xm) >= 0 ? mm : [].concat(PQ(mm), [xm])
+               if (RU = (0, PU.M)(xU, CU, bU), "category" === bU && MU) {
+                 var NU = (0, IU.o)(RU);
+                 TU && NU ? (FU = RU, RU = hU()(0, zU)) : TU || (RU = (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
+                   return UU.indexOf(pU) >= 0 ? UU : [].concat(dE(UU), [pU])
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9764-L9765` → after: `L10018-L10019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10018-L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10018-L10019) · [Before (L9764-L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9764-L9765)

```diff
-               })) : (0, rm.fb)(Nm, Sm, Qm).reduce((function(mm, xm) {
-                 return mm.indexOf(xm) >= 0 || "" === xm || Om()(xm) ? mm : [].concat(PQ(mm), [xm])
+               })) : (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
+                 return UU.indexOf(pU) >= 0 || "" === pU || XU()(pU) ? UU : [].concat(dE(UU), [pU])
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9768` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10022) · [Before (L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9768)

```diff
-                 var Im = (0, rm.hb)(Gm, am.filter((function(mm) {
+                 var LU = (0, PU.rb)(xU, EU.filter((function(UU) {
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9774-L9775` → after: `L10028-L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10028-L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10028-L10029) · [Before (L9774-L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9774-L9775)

```diff
-               }!bm || "number" !== um && "auto" === Am || (sm = (0, rm.G)(Gm, Pm, "category"))
-             } else Sm = bm ? cm()(0, fm) : gm && gm[om] && gm[om].hasStack && "number" === um ? "expand" === Fm ? [0, 1] : (0, rm.L)(gm[om].stackGroups, Ym, Km) : (0, rm.K)(Gm, am.filter((function(mm) {
+               }!MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category"))
+             } else RU = MU ? hU()(0, zU) : HU && HU[lU] && HU[lU].hasStack && "number" === bU ? "expand" === nU ? [0, 1] : (0, PU.S)(HU[lU].stackGroups, sU, DU) : (0, PU.P)(xU, EU.filter((function(UU) {
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9780` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10034) · [Before (L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9780)

```diff
-             if ("number" === um) Sm = dx(em, Sm, om, Xm, Zm), Nm && (Sm = (0, rm.pb)(Nm, Sm, tm));
+             if ("number" === bU) RU = Op(AU, RU, lU, cU, WU), YU && (RU = (0, PU.vb)(YU, RU, rU));
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9793` → after: `L10047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10047) · [Before (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9793)

```diff
-             originalDomain: null !== (Vm = Dm.domain) && void 0 !== Vm ? Vm : hm,
+             originalDomain: null !== (KU = VU.domain) && void 0 !== KU ? KU : BU,
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9809` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10100) · [Before (L9809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9809)

```diff
-           Fm = (0, om.h)(Km, Xm),
+           vU = (0, lU.g)(hU, cU),
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9819-L9855` → after: `L10110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10110) · [Before (L9819-L9855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9819-L9855)

```diff
-         }) : Om && Om.length && (bm = function(mm, xm) {
-           var Qm = xm.graphicalItems,
-             am = xm.Axis,
-             Xm = xm.axisType,
-             Om = xm.axisIdKey,
-             nm = xm.stackGroups,
-             gm = xm.dataStartIndex,
-             Ym = xm.dataEndIndex,
-             Km = mm.layout,
-             em = mm.children,
-             Fm = sQ(mm.data, {
-               graphicalItems: Qm,
-               dataStartIndex: gm,
-               dataEndIndex: Ym
-             }),
-             bm = Fm.length,
- ... (21 more removed lines; see GitHub link above)
+         }) : XU && XU.length && (AU = IE(UU, {
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9924-L9929` → after: `L10238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10238) · [Before (L9924-L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9924-L9929)

```diff
-               tm = function(mm) {
-                 return !(!mm || !mm.length) && mm.some((function(mm) {
-                   var xm = (0, om.k)(mm && mm.type);
-                   return xm && xm.indexOf("Bar") >= 0
-                 }))
-               }(Qm),
+               rU = BE(aU),
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9945` → after: `L10254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10254) · [Before (L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9945)

```diff
-                   am && am[Xm] || "zAxis" === Qm.axisType || (0, um.c)(!1);
+                   EU && EU[cU] || "zAxis" === aU.axisType || (0, bU.d)(!1);
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9947` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10256) · [Before (L9947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9947)

```diff
-                   return ZQ(ZQ({}, mm), {}, kQ(kQ({}, Qm.axisType, Om), "".concat(Qm.axisType, "Ticks"), (0, rm.U)(Om)))
+                   return nE(nE({}, UU), {}, ME(ME({}, aU.axisType, XU), "".concat(aU.axisType, "Ticks"), (0, PU.cb)(XU)))
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9951-L9953` → after: `L10260-L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10260-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10260-L10262) · [Before (L9951-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9951-L9953)

```diff
-                 hm = am && am[Tm] && am[Tm].hasStack && (0, rm.Q)(Qm, am[Tm].stackGroups),
-                 Um = (0, om.k)(Qm.type).indexOf("Bar") >= 0,
-                 Nm = (0, rm.o)(Gm, fm),
+                 BU = EU && EU[FU] && EU[FU].hasStack && (0, PU.bb)(aU, EU[FU].stackGroups),
+                 uU = (0, lU.l)(aU.type).indexOf("Bar") >= 0,
+                 YU = (0, PU.r)(xU, zU),
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9955` → after: `L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10264) · [Before (L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9955)

```diff
-                 Im = tm && (0, rm.s)({
+                 LU = rU && (0, PU.v)({
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9961-L9963` → after: `L10270-L10272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10270-L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10270-L10272) · [Before (L9961-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9961-L9963)

```diff
-                 var Em, Bm, pm = Om()(Sm) ? bm : Sm,
-                   lm = null !== (Em = null !== (Bm = (0, rm.o)(Gm, fm, !0)) && void 0 !== Bm ? Bm : pm) && void 0 !== Em ? Em : 0;
-                 wm = (0, rm.q)({
+                 var GU, SU, iU = XU()(RU) ? MU : RU,
+                   jU = null !== (GU = null !== (SU = (0, PU.r)(xU, zU, !0)) && void 0 !== SU ? SU : iU) && void 0 !== GU ? GU : 0;
+                 NU = (0, PU.t)({
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9966` → after: `L10275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10275) · [Before (L9966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9966)

```diff
-                   bandSize: lm !== Nm ? lm : Nm,
+                   bandSize: jU !== YU ? jU : YU,
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L9994` → after: `L10303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10303) · [Before (L9994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L9994)

```diff
-                 childIndex: (0, om.y)(Qm, mm.children),
+                 childIndex: (0, lU.x)(aU, UU.children),
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10004` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10313) · [Before (L10004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10004)

```diff
-             if (!(0, om.C)({
+             if (!(0, lU.B)({
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10015-L10016` → after: `L10324-L10325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10324-L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10324-L10325) · [Before (L10015-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10015-L10016)

```diff
-               Jm = (0, om.h)(Ym, Qm),
-               Zm = (0, rm.O)(Vm, Jm, "".concat(Pm, "Id"), "".concat(tm, "Id"), em, Dm),
+               CU = (0, lU.g)(sU, aU),
+               rU = (0, PU._)(AU, CU, "".concat(VU, "Id"), "".concat(bU, "Id"), vU, MU),
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10026-L10066` → after: `L10335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10335) · [Before (L10026-L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10026-L10066)

```diff
-               Sm = function(mm, xm) {
-                 var Qm = mm.props,
-                   am = mm.graphicalItems,
-                   Xm = mm.xAxisMap,
-                   Om = void 0 === Xm ? {} : Xm,
-                   nm = mm.yAxisMap,
-                   gm = void 0 === nm ? {} : nm,
-                   Ym = Qm.width,
-                   cm = Qm.height,
-                   Km = Qm.children,
-                   em = Qm.margin || {},
-                   Fm = (0, om.i)(Km, zm),
-                   bm = (0, om.i)(Km, Am.c),
-                   Vm = Object.keys(gm).reduce((function(mm, xm) {
-                     var Qm = gm[xm],
-                       am = Qm.orientation;
- ... (25 more removed lines; see GitHub link above)
+               WU = YE(nE(nE({}, TU), {}, {
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10073-L10084` → after: `L10342-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10342-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10342-L10343) · [Before (L10073-L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10073-L10084)

```diff
-             var sm = function(mm) {
-                 var xm = (0, dm.k)(mm),
-                   Qm = (0, rm.U)(xm, !1, !0);
-                 return {
-                   tooltipTicks: Qm,
-                   orderedTooltipTicks: Fm()(Qm, (function(mm) {
-                     return mm.coordinate
-                   })),
-                   tooltipAxis: xm,
-                   tooltipAxisBandSize: (0, rm.o)(xm, Qm)
-                 }
-               }(km["".concat(tm, "Map")]),
+             var qU = TU["".concat(bU, "Map")],
+               RU = xE(qU),
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10102-L10105` → after: `L10361-L10362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10361-L10362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10361-L10362) · [Before (L10102-L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10102-L10105)

```diff
-               var Xm, nm, Ym;
-               return function(mm, xm) {
-                 if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-               }(this, Qm), kQ(Ym = bQ(this, Qm, [mm]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), kQ(Ym, "accessibilityManager", new px), kQ(Ym, "handleLegendBBoxUpdate", (function(mm) {
+               var cU, dU, sU, hU, DU, nU;
+               return wa(this, aU), hU = this, nU = [UU], DU = EE(DU = aU), ME(sU = UE(hU, aE() ? Reflect.construct(DU, nU || [], EE(hU).constructor) : DU.apply(hU, nU)), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), ME(sU, "accessibilityManager", new Aa), ME(sU, "handleL … [truncated]
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10196` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10453) · [Before (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10196)

```diff
-                 var xm, Qm = (0, om.o)(mm),
+                 var pU, aU = (0, lU.m)(UU),
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10198` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10455) · [Before (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10198)

```diff
-                 Qm && gm()(am) && am(null !== (xm = /.*touch.*/i.test(Qm) ? Ym.getMouseInfo(mm.changedTouches[0]) : Ym.getMouseInfo(mm)) && void 0 !== xm ? xm : {}, mm)
+                 aU && HU()(EU) && EU(null !== (pU = /.*touch.*/i.test(aU) ? sU.getMouseInfo(UU.changedTouches[0]) : sU.getMouseInfo(UU)) && void 0 !== pU ? pU : {}, UU)
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10272` → after: `L10529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10529) · [Before (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10272)

```diff
-                       y: "horizontal" === Qm ? um : Fm[Km].coordinate
+                       y: "horizontal" === aU ? bU : nU[DU].coordinate
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10290` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10547) · [Before (L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10290)

```diff
-                   Fm = null !== (Qm = mm.props.active) && void 0 !== Qm ? Qm : Om,
+                   nU = null !== (aU = UU.props.active) && void 0 !== aU ? aU : XU,
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10313` → after: `L10570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10570) · [Before (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10313)

```diff
-                   className: (0, Dm.e)(Xm, cm.className),
+                   className: (0, VU.d)(cU, hU.className),
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10315` → after: `L10572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10572) · [Before (L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10315)

```diff
-                   ticks: (0, rm.U)(cm, !0)
+                   ticks: (0, PU.cb)(hU, !0)
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10325-L10326` → after: `L10582-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10582-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10582-L10583) · [Before (L10325-L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10325-L10326)

```diff
-                   Km = (0, dm.k)(gm),
-                   ym = (0, dm.k)(cm),
+                   DU = (0, IU.i)(HU),
+                   vU = (0, IU.i)(hU),
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10332` → after: `L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10589) · [Before (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10332)

```diff
-                   polarAngles: Array.isArray(Xm) ? Xm : (0, rm.U)(ym, !0).map((function(mm) {
+                   polarAngles: Array.isArray(cU) ? cU : (0, PU.cb)(vU, !0).map((function(UU) {
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10335` → after: `L10592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10592) · [Before (L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10335)

```diff
-                   polarRadius: Array.isArray(Om) ? Om : (0, rm.U)(Km, !0).map((function(mm) {
+                   polarRadius: Array.isArray(XU) ? XU : (0, PU.cb)(DU, !0).map((function(UU) {
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10372` → after: `L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10629) · [Before (L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10372)

```diff
-                   Om = (0, om.i)(Qm, Jm.e);
+                   XU = (0, lU.i)(aU, TU.c);
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10380` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10637) · [Before (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10380)

```diff
-                   Fm = null !== (mm = Om.props.active) && void 0 !== mm ? mm : gm;
+                   nU = null !== (UU = XU.props.active) && void 0 !== UU ? UU : HU;
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10388` → after: `L10645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10645) · [Before (L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10388)

```diff
-                   payload: Fm ? Km : [],
+                   payload: nU ? DU : [],
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10403` → after: `L10660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10660) · [Before (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10403)

```diff
-                   onChange: (0, rm.i)(Ym.handleBrushChange, mm.props.onChange),
+                   onChange: (0, PU.l)(sU.handleBrushChange, UU.props.onChange),
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10405-L10407` → after: `L10662-L10664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10662-L10664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10662-L10664) · [Before (L10405-L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10405-L10407)

```diff
-                   x: (0, dm.C)(mm.props.x) ? mm.props.x : nm.left,
-                   y: (0, dm.C)(mm.props.y) ? mm.props.y : nm.top + nm.height + nm.brushBottom - (Qm.bottom || 0),
-                   width: (0, dm.C)(mm.props.width) ? mm.props.width : nm.width,
+                   x: (0, IU.y)(UU.props.x) ? UU.props.x : dU.left,
+                   y: (0, IU.y)(UU.props.y) ? UU.props.y : dU.top + dU.height + dU.brushBottom - (aU.bottom || 0),
+                   width: (0, IU.y)(UU.props.width) ? UU.props.width : dU.width,
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10453` → after: `L10710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10710) · [Before (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10453)

```diff
-                     fill: (0, rm.N)(xm.item),
+                     fill: (0, PU.W)(pU.item),
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10458` → after: `L10715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10715) · [Before (L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10458)

```diff
-                   }, (0, om.d)(Km, !1)), (0, Nx.i)(Km));
+                   }, (0, lU.c)(DU, !1)), (0, Xa.o)(DU));
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10473` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10730) · [Before (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10473)

```diff
-                   bm = (0, om.i)(Fm, Jm.e),
+                   MU = (0, lU.i)(nU, TU.c),
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10486` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10743) · [Before (L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10486)

```diff
-                   onClick: (0, rm.i)(Ym.handleItemMouseEnter, mm.props.onClick)
+                   onClick: (0, PU.l)(sU.handleItemMouseEnter, UU.props.onClick)
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10488-L10489` → after: `L10745-L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10745-L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10745-L10746) · [Before (L10488-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10488-L10489)

```diff
-                   onMouseLeave: (0, rm.i)(Ym.handleItemMouseLeave, mm.props.onMouseLeave),
-                   onMouseEnter: (0, rm.i)(Ym.handleItemMouseEnter, mm.props.onMouseEnter)
+                   onMouseLeave: (0, PU.l)(sU.handleItemMouseLeave, UU.props.onMouseLeave),
+                   onMouseEnter: (0, PU.l)(sU.handleItemMouseEnter, UU.props.onMouseEnter)
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10494` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10751) · [Before (L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10494)

```diff
-                     var fm, hm = (null !== (fm = Ym.getItemByXY(Ym.state.activeCoordinate)) && void 0 !== fm ? fm : {
+                     var zU, BU = (null !== (zU = sU.getItemByXY(sU.state.activeCoordinate)) && void 0 !== zU ? zU : {
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10498` → after: `L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10755) · [Before (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10498)

```diff
-                       Nm = void 0 === Um ? mm : Um,
+                       YU = void 0 === uU ? UU : uU,
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10510` → after: `L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10767) · [Before (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10510)

```diff
-                     Em = (0, dm.g)(Dm, pm, em), Bm = um && Pm && (0, dm.g)(Pm, pm, em)
+                     GU = (0, IU.h)(VU, iU, AU), SU = bU && CU && (0, IU.h)(CU, iU, AU)
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10596` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10853) · [Before (L10596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10596)

```diff
-               }), Ym.clipPathId = "".concat(null !== (Xm = mm.id) && void 0 !== Xm ? Xm : (0, dm.L)("recharts"), "-clip"), Ym.throttleTriggeredAfterMouseMove = Vm()(Ym.triggeredAfterMouseMove, null !== (nm = mm.throttleDelay) && void 0 !== nm ? nm : 1e3 / 60), Ym.state = {}, Ym
+               }), sU.clipPathId = "".concat(null !== (cU = UU.id) && void 0 !== cU ? cU : (0, IU.G)("recharts"), "-clip"), sU.throttleTriggeredAfterMouseMove = KU()(sU.triggeredAfterMouseMove, null !== (dU = UU.throttleDelay) && void 0 !== dU ? dU : 1e3 / 60), sU.state = {}, sU
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10598-L10609` → after: `L10855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10855) · [Before (L10598-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10598-L10609)

```diff
-             return function(mm, xm) {
-               if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-               mm.prototype = Object.create(xm && xm.prototype, {
-                 constructor: {
-                   value: mm,
-                   writable: !0,
-                   configurable: !0
-                 }
-               }), Object.defineProperty(mm, "prototype", {
-                 writable: !1
-               }), xm && uQ(mm, xm)
-             }(Qm, mm), Xm = Qm, Ym = [{
+             return cE(aU, UU), cU = aU, sU = [{
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10616-L10617` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10862-L10863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10862-L10863) · [Before (L10616-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10616-L10617)

```diff
-                     left: null !== (mm = this.props.margin.left) && void 0 !== mm ? mm : 0,
-                     top: null !== (xm = this.props.margin.top) && void 0 !== xm ? xm : 0
+                     left: null !== (UU = this.props.margin.left) && void 0 !== UU ? UU : 0,
+                     top: null !== (pU = this.props.margin.top) && void 0 !== pU ? pU : 0
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10632` → after: `L10878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10878) · [Before (L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10632)

```diff
-                   Om = (0, om.i)(xm, Jm.e);
+                   XU = (0, lU.i)(pU, TU.c);
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10671-L10672` → after: `L10917-L10918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10917-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10917-L10918) · [Before (L10671-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10671-L10672)

```diff
-                     left: null !== (Qm = this.props.margin.left) && void 0 !== Qm ? Qm : 0,
-                     top: null !== (am = this.props.margin.top) && void 0 !== am ? am : 0
+                     left: null !== (aU = this.props.margin.left) && void 0 !== aU ? aU : 0,
+                     top: null !== (EU = this.props.margin.top) && void 0 !== EU ? EU : 0
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10680` → after: `L10926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10926) · [Before (L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10680)

```diff
-                 (0, om.u)([(0, om.i)(mm.children, Jm.e)], [(0, om.i)(this.props.children, Jm.e)]) || this.displayDefaultTooltip()
+                 (0, lU.u)([(0, lU.i)(UU.children, TU.c)], [(0, lU.i)(this.props.children, TU.c)]) || this.displayDefaultTooltip()
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10690` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10936) · [Before (L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10690)

```diff
-                 var mm = (0, om.i)(this.props.children, Jm.e);
+                 var UU = (0, lU.i)(this.props.children, TU.c);
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10693` → after: `L10939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10939) · [Before (L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10693)

```diff
-                   return cm.indexOf(xm) >= 0 ? xm : nm
+                   return hU.indexOf(pU) >= 0 ? pU : dU
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10703` → after: `L10949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10949) · [Before (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10703)

```diff
-                   am = (0, Lm.d)(Qm),
+                   EU = (0, Ep.e)(aU),
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10717-L10718` → after: `L10963-L10964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10963-L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10963-L10964) · [Before (L10717-L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10717-L10718)

```diff
-                   var em = (0, dm.k)(Ym).scale,
-                     Fm = (0, dm.k)(cm).scale,
+                   var AU = (0, IU.i)(sU).scale,
+                     nU = (0, IU.i)(hU).scale,
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10746` → after: `L10992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L10992) · [Before (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10746)

```diff
-                   var Km = (0, dm.k)(Ym);
+                   var DU = (0, IU.i)(sU);
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10759` → after: `L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11005) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10759)

```diff
-                   Qm = (0, om.i)(mm, Jm.e),
+                   aU = (0, lU.i)(UU, TU.c),
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10772` → after: `L11018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11018) · [Before (L10772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10772)

```diff
-                 }), ZQ(ZQ({}, (0, Nx.i)(this.props, this.handleOuterEvent)), am)
+                 }), nE(nE({}, (0, Xa.o)(this.props, this.handleOuterEvent)), EU)
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10789` → after: `L11035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11035) · [Before (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10789)

```diff
-                   if (nm.item === mm || nm.props.key === mm.key || xm === (0, om.k)(nm.item.type) && Qm === nm.childIndex) return nm
+                   if (dU.item === UU || dU.props.key === UU.key || pU === (0, lU.l)(dU.item.type) && aU === dU.childIndex) return dU
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10857` → after: `L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11103) · [Before (L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10857)

```diff
-                       Km = (0, om.k)(Ym.type);
+                       DU = (0, lU.l)(sU.type);
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10860` → after: `L11106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11106) · [Before (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10860)

```diff
-                         return (0, km.g)(mm, xm)
+                         return (0, qU.f)(UU, pU)
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10874-L10875` → after: `L11120-L11121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11120-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11120-L11121) · [Before (L10874-L10875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10874-L10875)

```diff
-                     } else if ((0, lx.h)(nm, am) || (0, lx.k)(nm, am) || (0, lx.o)(nm, am)) {
-                       var Fm = (0, lx.e)({
+                     } else if ((0, Ma.k)(dU, EU) || (0, Ma.n)(dU, EU) || (0, Ma.p)(dU, EU)) {
+                       var nU = (0, Ma.h)({
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10880` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11126) · [Before (L10880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10880)

```diff
-                         bm = void 0 === cm.activeIndex ? Fm : cm.activeIndex;
+                         MU = void 0 === hU.activeIndex ? nU : hU.activeIndex;
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10885` → after: `L11131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11131) · [Before (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10885)

```diff
-                         payload: (0, lx.o)(nm, am) ? cm.data[Fm] : nm.props.data[Fm]
+                         payload: (0, Ma.p)(dU, EU) ? hU.data[nU] : dU.props.data[nU]
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10895` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11141) · [Before (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10895)

```diff
-                 if (!(0, om.C)(this)) return null;
+                 if (!(0, lU.B)(this)) return null;
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10906-L10907` → after: `L11152-L11153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11152-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11152-L11153) · [Before (L10906-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10906-L10907)

```diff
-                   bm = (0, om.d)(Fm, !1);
-                 if (Km) return am.createElement(gQ.c, {
+                   MU = (0, lU.c)(nU, !1);
+                 if (DU) return EU.createElement(ia.b, {
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10912` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11158) · [Before (L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10912)

```diff
-                 }, am.createElement(Pm.b, KQ({}, bm, {
+                 }, EU.createElement(CU.d, ta({}, MU, {
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10917-L10918` → after: `L11163-L11164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11163-L11164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11163-L11164) · [Before (L10917-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10917-L10918)

```diff
-                 }), this.renderClipPath(), (0, om.z)(Om, this.renderMap)));
-                 this.props.accessibilityLayer && (bm.tabIndex = null !== (xm = this.props.tabIndex) && void 0 !== xm ? xm : 0, bm.role = null !== (Qm = this.props.role) && void 0 !== Qm ? Qm : "application", bm.onKeyDown = function(xm) {
+                 }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)));
+                 this.props.accessibilityLayer && (MU.tabIndex = null !== (pU = this.props.tabIndex) && void 0 !== pU ? pU : 0, MU.role = null !== (aU = this.props.role) && void 0 !== aU ? aU : "application", MU.onKeyDown = function(pU) {
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10924` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11170) · [Before (L10924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10924)

```diff
-                 return am.createElement(gQ.c, {
+                 return EU.createElement(ia.b, {
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10930` → after: `L11176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11176) · [Before (L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10930)

```diff
-                   className: (0, Dm.e)("recharts-wrapper", nm),
+                   className: (0, VU.d)("recharts-wrapper", dU),
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10941` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11187) · [Before (L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10941)

```diff
-                 }), am.createElement(Pm.b, KQ({}, bm, {
+                 }), EU.createElement(CU.d, ta({}, MU, {
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10947` → after: `L11193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11193) · [Before (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L10947)

```diff
-                 }), this.renderClipPath(), (0, om.z)(Om, this.renderMap)), this.renderLegend(), this.renderTooltip()))
+                 }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)), this.renderLegend(), this.renderTooltip()))
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11023-L11024` → after: `L11269-L11270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11269-L11270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11269-L11270) · [Before (L11023-L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11023-L11024)

```diff
-               km = Zm && null !== (Pm = null === (tm = Zm.props) || void 0 === tm ? void 0 : tm.startIndex) && void 0 !== Pm ? Pm : ym,
-               Sm = Zm && null !== (Jm = null === (Am = Zm.props) || void 0 === Am ? void 0 : Am.endIndex) && void 0 !== Jm ? Jm : em,
+               qU = WU && null !== (CU = null === (rU = WU.props) || void 0 === rU ? void 0 : rU.startIndex) && void 0 !== CU ? CU : vU,
+               FU = WU && null !== (TU = null === (fU = WU.props) || void 0 === fU ? void 0 : fU.endIndex) && void 0 !== TU ? TU : AU,
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11044` → after: `L11290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11290) · [Before (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11044)

```diff
-           return Xm = (0, am.isValidElement)(mm) ? (0, am.cloneElement)(mm, xm) : gm()(mm) ? mm(xm) : am.createElement(Zm.d, xm), am.createElement(tm.b, {
+           return cU = (0, EU.isValidElement)(UU) ? (0, EU.cloneElement)(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, pU), EU.createElement(rU.e, {
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11057` → after: `L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11303) · [Before (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11057)

```diff
-   10002: (mm, xm, Qm) => {
+   10188: (UU, pU, aU) => {
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11059` → after: `L11305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11305) · [Before (L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11059)

```diff
-       e: () => am
+       c: () => EU
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11066` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11312) · [Before (L11066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11066)

```diff
-   9960: (mm, xm, Qm) => {
+   10141: (UU, pU, aU) => {
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11068` → after: `L11314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11314) · [Before (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11068)

```diff
-       c: () => sm
+       d: () => LU
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11070-L11071` → after: `L11316-L11317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11316-L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11316-L11317) · [Before (L11070-L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11070-L11071)

```diff
-     var am = Qm(54),
-       Xm = Qm(9162),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11073` → after: `L11319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11319) · [Before (L11073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11073)

```diff
-       nm = Qm(8999),
+       dU = aU(9141),
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11075` → after: `L11321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11321) · [Before (L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11075)

```diff
-       Ym = Qm(8841),
+       sU = aU(8981),
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11077-L11081` → after: `L11323-L11327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11323-L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11323-L11327) · [Before (L11077-L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11077-L11081)

```diff
-       Km = Qm(8824),
-       ym = Qm(9853),
-       em = Qm(9174),
-       Fm = Qm(8902),
-       bm = Qm(9963);
+       DU = aU(8964),
+       vU = aU(10036),
+       AU = aU(9306),
+       nU = aU(9051),
+       MU = aU(10150);
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11092-L11098` → after: `L11338-L11343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11338-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11338-L11343) · [Before (L11092-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11092-L11098)

```diff
-     function um(mm) {
-       return function(mm) {
-         if (Array.isArray(mm)) return Pm(mm)
-       }(mm) || function(mm) {
-         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
-       }(mm) || function(mm, xm) {
-         if (!mm) return;
+     function bU() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function CU(UU, pU) {
+       if (UU) {
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11101-L11106` → after: `L11346-L11355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11346-L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11346-L11355) · [Before (L11101-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11101-L11106)

```diff
-         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
-         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
-         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return Pm(mm, xm)
-       }(mm) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? fU(UU, pU) : void 0
+       }
+     }
+ 
+     function rU(UU) {
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+     }
+ 
+     function TU(UU) {
+       if (Array.isArray(UU)) return fU(UU)
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11117-L11125` → after: `L11366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11366) · [Before (L11117-L11125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11117-L11125)

```diff
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if (Object.prototype.hasOwnProperty.call(mm, am)) {
-             if (xm.indexOf(am) >= 0) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
+       var aU, EU, cU = qU(UU, pU);
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11157-L11169` → after: `L11408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11408) · [Before (L11157-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11157-L11169)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm, xm) {
-           if ("object" != Vm(mm) || !mm) return mm;
-           var Qm = mm[Symbol.toPrimitive];
-           if (void 0 !== Qm) {
-             var am = Qm.call(mm, xm || "default");
-             if ("object" != Vm(am)) return am;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === xm ? String : Number)(mm)
-         }(mm, "string");
-         return "symbol" == Vm(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+       return (pU = PU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11189` → after: `L11444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11444) · [Before (L11189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11189)

```diff
-           am = Om()(mm.children) ? xm : mm.children;
+           EU = XU()(UU.children) ? pU : UU.children;
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11206-L11208` → after: `L11464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11464) · [Before (L11206-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11206-L11208)

```diff
-           om = function(mm, xm) {
-             return (0, Fm.J)(xm - mm) * Math.min(Math.abs(xm - mm), 360)
-           }(tm, Jm),
+           qU = zU(rU, TU),
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11210` → after: `L11466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11466) · [Before (L11210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11210)

```diff
-         "insideStart" === gm ? (Xm = tm + Sm * cm, nm = Am) : "insideEnd" === gm ? (Xm = Jm - Sm * cm, nm = !Am) : "end" === gm && (Xm = Jm + Sm * cm, nm = Am), nm = om <= 0 ? nm : !nm;
+         "insideStart" === HU ? (cU = rU + lU * hU, dU = fU) : "insideEnd" === HU ? (cU = TU - lU * hU, dU = !fU) : "end" === HU && (cU = TU + lU * hU, dU = fU), dU = qU <= 0 ? dU : !dU;
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11214` → after: `L11470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11470) · [Before (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11214)

```diff
-           sm = Om()(mm.id) ? (0, Fm.L)("recharts-radial-line-") : mm.id;
+           IU = XU()(UU.id) ? (0, nU.G)("recharts-radial-line-") : UU.id;
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11217` → after: `L11473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11473) · [Before (L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11217)

```diff
-           className: (0, Km.e)("recharts-radial-bar-label", ym)
+           className: (0, DU.d)("recharts-radial-bar-label", vU)
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11376-L11378` → after: `L11632-L11634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11632-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11632-L11634) · [Before (L11376-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11376-L11378)

```diff
-         }, km) : cm()(Xm) && ((0, Fm.C)(Xm.x) || (0, Fm.F)(Xm.x)) && ((0, Fm.C)(Xm.y) || (0, Fm.F)(Xm.y)) ? Am({
-           x: nm + (0, Fm.o)(Xm.x, Ym),
-           y: gm + (0, Fm.o)(Xm.y, Km),
+         }, WU) : hU()(cU) && ((0, nU.y)(cU.x) || (0, nU.B)(cU.x)) && ((0, nU.y)(cU.y) || (0, nU.B)(cU.y)) ? RU({
+           x: dU + (0, nU.n)(cU.x, sU),
+           y: HU + (0, nU.n)(cU.y, DU),
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11389` → after: `L11645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11645) · [Before (L11389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11389)

```diff
-         return "cx" in mm && (0, Fm.C)(mm.cx)
+         return "cx" in UU && (0, nU.y)(UU.cx)
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11411` → after: `L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11667) · [Before (L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11411)

```diff
-         Zm = (0, em.d)(Xm, !0);
+         TU = (0, AU.c)(cU, !0);
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11414-L11415` → after: `L11670-L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11670-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11670-L11671) · [Before (L11414-L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11414-L11415)

```diff
-       return am.createElement(ym.c, km({
-         className: (0, Km.e)("recharts-label", um)
+       return EU.createElement(vU.e, ZU({
+         className: (0, DU.d)("recharts-label", bU)
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11422-L11447` → after: `L11678-L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11678-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11678-L11710) · [Before (L11422-L11447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11422-L11447)

```diff
-       var xm = mm.cx,
-         Qm = mm.cy,
-         am = mm.angle,
-         Xm = mm.startAngle,
-         Om = mm.endAngle,
-         nm = mm.r,
-         gm = mm.radius,
-         Ym = mm.innerRadius,
-         cm = mm.outerRadius,
-         Km = mm.x,
-         ym = mm.y,
-         em = mm.top,
-         bm = mm.left,
-         Vm = mm.width,
-         Dm = mm.height,
-         um = mm.clockWise,
- ... (10 more removed lines; see GitHub link above)
+         var pU = UU.cx,
+           aU = UU.cy,
+           EU = UU.angle,
+           cU = UU.startAngle,
+           XU = UU.endAngle,
+           dU = UU.r,
+           HU = UU.radius,
+           sU = UU.innerRadius,
+           hU = UU.outerRadius,
+           DU = UU.x,
+           vU = UU.y,
+           AU = UU.top,
+           MU = UU.left,
+           KU = UU.width,
+           VU = UU.height,
+           bU = UU.clockWise,
+ ... (17 more added lines; see GitHub link above)
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11450-L11481` → after: `L11713-L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11713-L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11713-L11725) · [Before (L11450-L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11450-L11481)

```diff
-           width: Vm,
-           height: Dm
-         }
-       }
-       return (0, Fm.C)(Km) && (0, Fm.C)(ym) ? {
-         x: Km,
-         y: ym,
-         width: 0,
-         height: 0
-       } : (0, Fm.C)(xm) && (0, Fm.C)(Qm) ? {
-         cx: xm,
-         cy: Qm,
-         startAngle: Xm || am || 0,
-         endAngle: Om || am || 0,
-         innerRadius: Ym || 0,
-         outerRadius: cm || gm || nm || 0,
- ... (16 more removed lines; see GitHub link above)
+           width: 0,
+           height: 0
+         } : (0, nU.y)(pU) && (0, nU.y)(aU) ? {
+           cx: pU,
+           cy: aU,
+           startAngle: cU || EU || 0,
+           endAngle: XU || EU || 0,
+           innerRadius: sU || 0,
+           outerRadius: hU || HU || dU || 0,
+           clockWise: bU
+         } : UU.viewBox ? UU.viewBox : {}
+       },
+       SU = function(UU, pU) {
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11485` → after: `L11729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11729) · [Before (L11485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11485)

```diff
-         }) : (0, Fm.A)(mm) ? am.createElement(sm, {
+         }) : (0, nU.w)(UU) ? EU.createElement(LU, {
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11505-L11506` → after: `L11749-L11761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11749-L11761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11749-L11761) · [Before (L11505-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11505-L11506)

```diff
-       }(mm.label, xm || Om);
-       return [Ym].concat(um(nm))
+       };
+     LU.parseViewBox = GU, LU.renderCallByParent = function(UU, pU) {
+       var aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       if (!UU || !UU.children && aU && !UU.label) return null;
+       var cU, XU = UU.children,
+         dU = GU(UU),
+         HU = (0, AU.g)(XU, LU).map((function(UU, aU) {
+           return (0, EU.cloneElement)(UU, {
+             viewBox: pU || dU,
+             key: "label-".concat(aU)
+           })
+         }));
+       return aU ? [SU(UU.label, pU || dU)].concat(TU(cU = HU) || rU(cU) || CU(cU) || bU()) : HU
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11509` → after: `L11764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11764) · [Before (L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11509)

```diff
-   10004: (mm, xm, Qm) => {
+   10193: (UU, pU, aU) => {
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11511` → after: `L11766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11766) · [Before (L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11511)

```diff
-       e: () => rm
+       b: () => uU
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11513-L11514` → after: `L11768-L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11768-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11768-L11769) · [Before (L11513-L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11513-L11514)

```diff
-     var am = Qm(54),
-       Xm = Qm(9162),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11516` → after: `L11771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11771) · [Before (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11516)

```diff
-       nm = Qm(8841),
+       dU = aU(8981),
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11518` → after: `L11773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11773) · [Before (L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11518)

```diff
-       Ym = Qm(8999),
+       sU = aU(9141),
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11520` → after: `L11775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11775) · [Before (L11520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11520)

```diff
-       Km = Qm(10011),
+       DU = aU(10200),
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11522-L11525` → after: `L11777-L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11777-L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11777-L11780) · [Before (L11522-L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11522-L11525)

```diff
-       em = Qm(9960),
-       Fm = Qm(9686),
-       bm = Qm(9174),
-       Vm = Qm(9863);
+       AU = aU(10141),
+       nU = aU(9868),
+       MU = aU(9306),
+       KU = aU(10046);
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11537-L11543` → after: `L11792-L11797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11792-L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11792-L11797) · [Before (L11537-L11543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11537-L11543)

```diff
-     function tm(mm) {
-       return function(mm) {
-         if (Array.isArray(mm)) return Jm(mm)
-       }(mm) || function(mm) {
-         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
-       }(mm) || function(mm, xm) {
-         if (!mm) return;
+     function rU() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function TU(UU, pU) {
+       if (UU) {
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11546-L11551` → after: `L11800-L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11800-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11800-L11809) · [Before (L11546-L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11546-L11551)

```diff
-         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
-         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
-         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return Jm(mm, xm)
-       }(mm) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? qU(UU, pU) : void 0
+       }
+     }
+ 
+     function fU(UU) {
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+     }
+ 
+     function WU(UU) {
+       if (Array.isArray(UU)) return qU(UU)
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11594-L11606` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11852) · [Before (L11594-L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11594-L11606)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm, xm) {
-           if ("object" != Dm(mm) || !mm) return mm;
-           var Qm = mm[Symbol.toPrimitive];
-           if (void 0 !== Qm) {
-             var am = Qm.call(mm, xm || "default");
-             if ("object" != Dm(am)) return am;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === xm ? String : Number)(mm)
-         }(mm, "string");
-         return "symbol" == Dm(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+       return (pU = IU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11616-L11624` → after: `L11878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11878) · [Before (L11616-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11616-L11624)

```diff
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if (Object.prototype.hasOwnProperty.call(mm, am)) {
-             if (xm.indexOf(am) >= 0) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
+       var aU, EU, cU = zU(UU, pU);
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11637` → after: `L11901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11901) · [Before (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11637)

```diff
-         Qm = void 0 === xm ? Tm : xm,
+         aU = void 0 === pU ? BU : pU,
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11645` → after: `L11909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11909) · [Before (L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11645)

```diff
-       return nm && nm.length ? am.createElement(Fm.b, {
+       return dU && dU.length ? EU.createElement(nU.e, {
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11648` → after: `L11912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11912) · [Before (L11648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11648)

```diff
-         var Xm = Om()(gm) ? Qm(mm, xm) : (0, Vm._)(mm && mm.payload, gm),
+         var cU = XU()(HU) ? aU(UU, pU) : (0, KU.jb)(UU && UU.payload, HU),
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11652` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11916) · [Before (L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11652)

```diff
-         return am.createElement(em.c, Am({}, (0, bm.d)(mm, !0), ym, nm, {
+         return EU.createElement(AU.d, lU({}, (0, MU.c)(UU, !0), vU, dU, {
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11656` → after: `L11920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11920) · [Before (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11656)

```diff
-           viewBox: em.c.parseViewBox(Om()(Ym) ? mm : km(km({}, mm), {}, {
+           viewBox: AU.d.parseViewBox(XU()(sU) ? UU : FU(FU({}, UU), {}, {
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11667-L11668` → after: `L11946-L11947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11946-L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11946-L11947) · [Before (L11667-L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11667-L11668)

```diff
-       var Xm = mm.children,
-         Om = (0, bm.h)(Xm, rm).map((function(mm, Qm) {
+       var cU, XU = UU.children,
+         dU = (0, MU.g)(XU, uU).map((function(UU, aU) {
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11674-L11687` → after: `L11953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11953) · [Before (L11674-L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11674-L11687)

```diff
-       return Qm ? [function(mm, xm) {
-         return mm ? !0 === mm ? am.createElement(rm, {
-           key: "labelList-implicit",
-           data: xm
-         }) : am.isValidElement(mm) || cm()(mm) ? am.createElement(rm, {
-           key: "labelList-implicit",
-           data: xm,
-           content: mm
-         }) : gm()(mm) ? am.createElement(rm, Am({
-           data: xm
-         }, mm, {
-           key: "labelList-implicit"
-         })) : null : null
-       }(mm.label, xm)].concat(tm(Om)) : Om
+       return aU ? [YU(UU.label, pU)].concat(WU(cU = dU) || fU(cU) || TU(cU) || rU()) : dU
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11690` → after: `L11956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11956) · [Before (L11690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11690)

```diff
-   9757: (mm, xm, Qm) => {
+   9950: (UU, pU, aU) => {
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11692` → after: `L11958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11958) · [Before (L11692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11692)

```diff
-       c: () => Bm
+       b: () => mU
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11694-L11695` → after: `L11960-L11961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11960-L11961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11960-L11961) · [Before (L11694-L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11694-L11695)

```diff
-     var am = Qm(54),
-       Xm = Qm(8999),
+     var EU = aU(76),
+       cU = aU(9141),
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11697-L11701` → after: `L11963-L11967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11963-L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L11963-L11967) · [Before (L11697-L11701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11697-L11701)

```diff
-       nm = Qm(8824),
-       gm = Qm(9165),
-       Ym = Qm(9682),
-       cm = Qm(9764),
-       Km = Qm(9195);
+       dU = aU(8964),
+       HU = aU(9297),
+       sU = aU(9862),
+       hU = aU(9958),
+       DU = aU(9336);
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11739-L11748` → after: `L12021-L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12021-L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12021-L12029) · [Before (L11739-L11748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11739-L11748)

```diff
-     function Vm(mm, xm, Qm) {
-       return xm = um(xm),
-         function(mm, xm) {
-           if (xm && ("object" === ym(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, Dm() ? Reflect.construct(xm, Qm || [], um(mm).constructor) : xm.apply(mm, Qm))
+     function bU(UU, pU) {
+       if (pU && ("object" === vU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return CU(UU)
+     }
+ 
+     function CU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11782-L11792` → after: `L12076-L12088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12076-L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12076-L12088) · [Before (L11782-L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11782-L11792)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != ym(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != ym(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == ym(xm) ? xm : xm + ""
+       var pU = RU(UU, "string");
+       return "symbol" == vU(pU) ? pU : pU + ""
+     }
+ 
+     function RU(UU, pU) {
+       if ("object" != vU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != vU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11797-L11799` → after: `L12093-L12094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12093-L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12093-L12094) · [Before (L11797-L11799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11797-L11799)

```diff
-           return function(mm, xm) {
-             if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-           }(this, xm), Vm(this, xm, arguments)
+           return KU(this, pU), UU = this, EU = arguments, aU = TU(aU = pU), bU(UU, rU() ? Reflect.construct(aU, EU || [], TU(UU).constructor) : aU.apply(UU, EU));
+           var UU, aU, EU
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11801-L11812` → after: `L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12096) · [Before (L11801-L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11801-L11812)

```diff
-         return function(mm, xm) {
-           if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-           mm.prototype = Object.create(xm && xm.prototype, {
-             constructor: {
-               value: mm,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(mm, "prototype", {
-             writable: !1
-           }), xm && Pm(mm, xm)
-         }(xm, mm), Qm = xm, Xm = [{
+         return fU(pU, UU), aU = pU, (cU = [{
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11819` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12103) · [Before (L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11819)

```diff
-               nm = mm.inactive ? xm : mm.color;
+               dU = UU.inactive ? pU : UU.color;
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11845-L11855` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12129) · [Before (L11845-L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11845-L11855)

```diff
-               var gm = function(mm) {
-                 for (var xm = 1; xm < arguments.length; xm++) {
-                   var Qm = null != arguments[xm] ? arguments[xm] : {};
-                   xm % 2 ? Fm(Object(Qm), !0).forEach((function(xm) {
-                     tm(mm, xm, Qm[xm])
-                   })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : Fm(Object(Qm)).forEach((function(xm) {
-                     Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
-                   }))
-                 }
-                 return mm
-               }({}, mm);
+               var HU = MU({}, UU);
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11858` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12132) · [Before (L11858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11858)

```diff
-             return am.createElement(cm.b, {
+             return EU.createElement(hU.c, {
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11894` → after: `L12168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12168) · [Before (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11894)

```diff
-                 um = (0, nm.e)(tm(tm({
+                 bU = (0, dU.d)(qU(qU({
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11899-L11900` → after: `L12173-L12174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12173-L12174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12173-L12174) · [Before (L11899-L11900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11899-L11900)

```diff
-               (0, gm.c)(!Om()(xm.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
-               var Jm = xm.inactive ? Fm : xm.color;
+               (0, HU.e)(!XU()(pU.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
+               var rU = pU.inactive ? nU : pU.color;
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11905` → after: `L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12179) · [Before (L11905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11905)

```diff
-               }, (0, Km.k)(mm.props, xm, Qm)), am.createElement(Ym.b, {
+               }, (0, DU.r)(UU.props, pU, aU)), EU.createElement(sU.d, {
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11929` → after: `L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12203) · [Before (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11929)

```diff
-               textAlign: "horizontal" === Qm ? Xm : "left"
+               textAlign: "horizontal" === aU ? cU : "left"
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11936` → after: `L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12210) · [Before (L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11936)

```diff
-         }], Xm && bm(Qm.prototype, Xm), ym && bm(Qm, ym), Object.defineProperty(Qm, "prototype", {
+         }]) && VU(aU.prototype, cU), vU && VU(aU, vU), Object.defineProperty(aU, "prototype", {
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11948-L11949` → after: `L12222-L12223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12222-L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12222-L12223) · [Before (L11948-L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11948-L11949)

```diff
-     var km = Qm(8902),
-       om = Qm(9696);
+     var IU = aU(9051),
+       ZU = aU(9884);
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L11990-L11999` → after: `L12268-L12276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12268-L12276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12268-L12276) · [Before (L11990-L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L11990-L11999)

```diff
-     function Gm(mm, xm, Qm) {
-       return xm = hm(xm),
-         function(mm, xm) {
-           if (xm && ("object" === Sm(xm) || "function" === typeof xm)) return xm;
-           if (void 0 !== xm) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(mm) {
-             if (void 0 === mm) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return mm
-           }(mm)
-         }(mm, fm() ? Reflect.construct(xm, Qm || [], hm(mm).constructor) : xm.apply(mm, Qm))
+     function LU(UU, pU) {
+       if (pU && ("object" === xU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return GU(UU)
+     }
+ 
+     function GU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12033-L12043` → after: `L12323-L12335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12323-L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12323-L12335) · [Before (L12033-L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12033-L12043)

```diff
-       var xm = function(mm, xm) {
-         if ("object" != Sm(mm) || !mm) return mm;
-         var Qm = mm[Symbol.toPrimitive];
-         if (void 0 !== Qm) {
-           var am = Qm.call(mm, xm || "default");
-           if ("object" != Sm(am)) return am;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === xm ? String : Number)(mm)
-       }(mm, "string");
-       return "symbol" == Sm(xm) ? xm : xm + ""
+       var pU = JU(UU, "string");
+       return "symbol" == xU(pU) ? pU : pU + ""
+     }
+ 
+     function JU(UU, pU) {
+       if ("object" != xU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != xU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12048-L12056` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12340) · [Before (L12048-L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12048-L12056)

```diff
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if (Object.prototype.hasOwnProperty.call(mm, am)) {
-             if (xm.indexOf(am) >= 0) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
+       var aU, EU, cU = kU(UU, pU);
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12069-L12072` → after: `L12371-L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12371-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12371-L12372) · [Before (L12069-L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12069-L12072)

```diff
-         var mm;
-         ! function(mm, xm) {
-           if (!(mm instanceof xm)) throw new TypeError("Cannot call a class as a function")
-         }(this, xm);
+         var UU, aU, EU, cU;
+         YU(this, pU);
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12074` → after: `L12374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12374) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12074)

```diff
-         return Nm(mm = Gm(this, xm, [].concat(am)), "lastBoundingBox", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = iU(EU), QU(UU = LU(aU, SU() ? Reflect.construct(EU, cU || [], iU(aU).constructor) : EU.apply(aU, cU)), "lastBoundingBox", {
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12079-L12090` → after: `L12379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12379) · [Before (L12079-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12079-L12090)

```diff
-       return function(mm, xm) {
-         if ("function" !== typeof xm && null !== xm) throw new TypeError("Super expression must either be null or a function");
-         mm.prototype = Object.create(xm && xm.prototype, {
-           constructor: {
-             value: mm,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(mm, "prototype", {
-           writable: !1
-         }), xm && Um(mm, xm)
-       }(xm, mm), Qm = xm, Om = [{
+       return jU(pU, UU), aU = pU, XU = [{
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12094` → after: `L12383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12383) · [Before (L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12094)

```diff
-           return "vertical" === Qm && (0, km.C)(mm.props.height) ? {
+           return "vertical" === aU && (0, IU.y)(UU.props.height) ? {
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12180-L12187` → after: `L12469-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12469-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12469-L12470) · [Before (L12180-L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12180-L12187)

```diff
-           }, function(mm, xm) {
-             if (am.isValidElement(mm)) return am.cloneElement(mm, xm);
-             if ("function" === typeof mm) return am.createElement(mm, xm);
-             xm.ref;
-             var Qm = Im(xm, Tm);
-             return am.createElement(Zm, Qm)
-           }(Qm, dm(dm({}, this.props), {}, {
-             payload: (0, om.e)(Ym, gm, Em)
+           }, gU(aU, uU(uU({}, this.props), {}, {
+             payload: (0, ZU.c)(sU, HU, oU)
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12202` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12485) · [Before (L12202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12202)

```diff
-   8816: (mm, xm, Qm) => {
+   8955: (UU, pU, aU) => {
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12204` → after: `L12487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12487) · [Before (L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12204)

```diff
-       e: () => Dm
+       d: () => fU
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12206-L12208` → after: `L12489-L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12489-L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12489-L12491) · [Before (L12206-L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12206-L12208)

```diff
-     var am = Qm(8824),
-       Xm = Qm(54),
-       Om = Qm(8828),
+     var EU = aU(8964),
+       cU = aU(76),
+       XU = aU(8969),
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12210-L12212` → after: `L12493-L12495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12493-L12495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12493-L12495) · [Before (L12210-L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12210-L12212)

```diff
-       gm = Qm(8902),
-       Ym = Qm(9165),
-       cm = Qm(9174);
+       HU = aU(9051),
+       sU = aU(9297),
+       hU = aU(9306);
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12246-L12258` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12529) · [Before (L12246-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12246-L12258)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm, xm) {
-           if ("object" != Km(mm) || !mm) return mm;
-           var Qm = mm[Symbol.toPrimitive];
-           if (void 0 !== Qm) {
-             var am = Qm.call(mm, xm || "default");
-             if ("object" != Km(am)) return am;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === xm ? String : Number)(mm)
-         }(mm, "string");
-         return "symbol" == Km(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+       return (pU = MU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12267-L12293` → after: `L12543-L12558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12543-L12558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12543-L12558) · [Before (L12267-L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12267-L12293)

```diff
-       return function(mm) {
-         if (Array.isArray(mm)) return mm
-       }(mm) || function(mm, xm) {
-         var Qm = null == mm ? null : "undefined" != typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
-         if (null != Qm) {
-           var am, Xm, Om, nm, gm = [],
-             Ym = !0,
-             cm = !1;
-           try {
-             if (Om = (Qm = Qm.call(mm)).next, 0 === xm) {
-               if (Object(Qm) !== Qm) return;
-               Ym = !1
-             } else
-               for (; !(Ym = (am = Om.call(Qm)).done) && (gm.push(am.value), gm.length !== xm); Ym = !0);
-           } catch (mm) {
-             cm = !0, Xm = mm
- ... (11 more removed lines; see GitHub link above)
+       if ("object" != DU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != DU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ 
+     function VU() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function bU(UU, pU) {
+       if (UU) {
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12296-L12301` → after: `L12561-L12562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12561-L12562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12561-L12562) · [Before (L12296-L12301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12296-L12301)

```diff
-         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
-         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
-         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return Vm(mm, xm)
-       }(mm, xm) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? CU(UU, pU) : void 0
+       }
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12329` → after: `L12619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12619) · [Before (L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12329)

```diff
-         Tm = mm.lD,
+         ZU = UU.mV,
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12342` → after: `L12632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12632) · [Before (L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12342)

```diff
-       var fm = bm((0, Xm.useState)({
+       var YU, NU, LU = (0, cU.useState)({
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12345` → after: `L12635-L12636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12635-L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12635-L12636) · [Before (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12345)

```diff
-         }), 2),
+         }),
+         GU = (NU = 2, TU(YU = LU) || rU(YU, NU) || bU(YU, NU) || VU()),
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L12352` → after: `L12643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R12643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/157.js#L12643) · [Before (L12352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/157.js#L12352)

```diff
-             return Qm.containerWidth === am && Qm.containerHeight === Xm ? Qm : {
+             return aU.containerWidth === EU && aU.containerHeight === cU ? aU : {
```
